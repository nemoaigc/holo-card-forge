"""Spine-style skinned meshes for rig parts (experiment: Blue-Eyes wings).

Reads the `skeleton` section of cards/rigs/<slug>.json and the part layers made by pipeline/parts.py, and writes
cards/jobs/<slug>/layers/parts/skeleton.json for viewer/skeleton.js:

  - mesh per part: contour samples (on the part alpha dilated by a few pixels, so the triangles cover the whole
    silhouette) + interior Poisson samples + samples along the bones, Delaunay-triangulated (Bowyer–Watson) and
    trimmed to the silhouette;
  - bones (art UV in the rig, art pixels in the output) chained root → arm → fingers;
  - linear-blend-skinning weights: geodesic distance (inside the silhouette) from each bone segment → inverse
    square falloff → Laplacian smoothing on the mesh → two strongest bones, renormalised;
  - stray specks (tiny components of monster − body) are not meshed; part pixels that end up outside every
    triangle go to skeleton_static.png, which the viewer composites onto the body (rest pose stays exact);
  - per-axis pins: vertices near a window edge that cuts the part keep that coordinate (they slide along the
    edge), so the cut line never travels into the window.

    python3 -m pipeline.skeleton blue-eyes-white-dragon [--debug]
"""

import argparse
import heapq
import math
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

from pipeline.common import CARDS, read_json, save_json

ALPHA = .03          # part alpha that must be covered by the mesh
GROW = 8             # mesh silhouette = part alpha dilated by this many pixels
EDGE_STEP = 18       # contour sample spacing (px)
FILL_STEP = 40       # interior sample spacing (px)
BONE_STEP = 34       # sample spacing along bones (px)
GRID = 4             # working scale for masks / geodesics
FALLOFF = 40         # px added to geodesic distances before the inverse-square falloff
SMOOTH = (6, .5)     # Laplacian smoothing iterations, step
SPECK = 40           # part components up to this many pixels are not meshed (they stay on the body, static)
EASES = ("linear", "in", "out", "inout")


# ---------- geometry helpers ----------
def shift_or(mask):
    out = mask.copy()
    out[1:] |= mask[:-1]; out[:-1] |= mask[1:]; out[:, 1:] |= mask[:, :-1]; out[:, :-1] |= mask[:, 1:]
    return out


def grow(mask, r):
    for _ in range(r):
        mask = shift_or(mask)
    return mask


def shrink(mask, r):
    return ~grow(~mask, r)


def seg_dist(p, a, b):
    p, a, b = np.asarray(p, float), np.asarray(a, float), np.asarray(b, float)
    ab = b - a
    t = np.clip(((p - a) @ ab) / max(ab @ ab, 1e-9), 0, 1)
    return np.linalg.norm(p - (a + np.outer(t, ab) if p.ndim == 2 else a + t * ab), axis=-1)


def poisson(cands, step, rng, taken=()):
    """Greedy Poisson-disc subset of candidate points (N×2) with minimum spacing `step`."""
    cell = step / math.sqrt(2)
    grid = {}
    out = []

    def ok(p):
        gx, gy = int(p[0] // cell), int(p[1] // cell)
        for i in range(gx - 2, gx + 3):
            for j in range(gy - 2, gy + 3):
                for q in grid.get((i, j), ()):
                    if (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 < step * step:
                        return False
        return True

    def add(p):
        grid.setdefault((int(p[0] // cell), int(p[1] // cell)), []).append(p)

    for p in taken:
        add(tuple(p))
    for k in rng.permutation(len(cands)):
        p = tuple(cands[k])
        if ok(p):
            add(p); out.append(p)
    return out


def delaunay(points):
    """Bowyer–Watson triangulation; returns triangles as index triples (counter-clockwise in y-down space)."""
    pts = [tuple(map(float, p)) for p in points]
    xs, ys = [p[0] for p in pts], [p[1] for p in pts]
    cx, cy, span = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2, max(max(xs) - min(xs), max(ys) - min(ys)) * 20 + 10
    n = len(pts)
    pts += [(cx - span, cy - span), (cx + span, cy - span), (cx, cy + span)]

    def circ(t):
        (ax, ay), (bx, by), (qx, qy) = pts[t[0]], pts[t[1]], pts[t[2]]
        d = 2 * (ax * (by - qy) + bx * (qy - ay) + qx * (ay - by))
        ux = ((ax * ax + ay * ay) * (by - qy) + (bx * bx + by * by) * (qy - ay) + (qx * qx + qy * qy) * (ay - by)) / d
        uy = ((ax * ax + ay * ay) * (qx - bx) + (bx * bx + by * by) * (ax - qx) + (qx * qx + qy * qy) * (bx - ax)) / d
        return ux, uy, (ax - ux) ** 2 + (ay - uy) ** 2

    tris = {(n, n + 1, n + 2): circ((n, n + 1, n + 2))}
    for i in range(n):
        px, py = pts[i]
        bad = [t for t, (ux, uy, r2) in tris.items() if (px - ux) ** 2 + (py - uy) ** 2 < r2 * (1 + 1e-9)]
        edges = {}
        for t in bad:
            for e in ((t[0], t[1]), (t[1], t[2]), (t[2], t[0])):
                k = tuple(sorted(e))
                edges[k] = None if k in edges else e
            del tris[t]
        for e in edges.values():
            if e is not None:
                t = (e[0], e[1], i)
                tris[t] = circ(t)
    return [t for t in tris if max(t) < n]


def geodesic(mask, seeds):
    """8-connected Dijkstra distance (in grid cells) inside `mask` from seed cells."""
    h, w = mask.shape
    dist = np.full((h, w), np.inf)
    heap = []
    for y, x in seeds:
        if 0 <= y < h and 0 <= x < w and mask[y, x] and dist[y, x] > 0:
            dist[y, x] = 0; heap.append((0., y, x))
    heapq.heapify(heap)
    steps = [(-1, 0, 1), (1, 0, 1), (0, -1, 1), (0, 1, 1), (-1, -1, 1.4142), (-1, 1, 1.4142), (1, -1, 1.4142), (1, 1, 1.4142)]
    while heap:
        d, y, x = heapq.heappop(heap)
        if d > dist[y, x]:
            continue
        for dy, dx, c in steps:
            ny, nx = y + dy, x + dx
            if 0 <= ny < h and 0 <= nx < w and mask[ny, nx] and d + c < dist[ny, nx]:
                dist[ny, nx] = d + c
                heapq.heappush(heap, (d + c, ny, nx))
    return dist


def drop_specks(mask, min_px):
    """Remove 8-connected components smaller than min_px (stray pixels left over from monster − body)."""
    mask = mask.copy()
    seen = np.zeros_like(mask)
    h, w = mask.shape
    for y0, x0 in np.argwhere(mask):
        if seen[y0, x0]:
            continue
        stack, comp = [(y0, x0)], []
        seen[y0, x0] = True
        while stack and len(comp) <= min_px:
            y, x = stack.pop(); comp.append((y, x))
            for dy in (-1, 0, 1):
                for dx in (-1, 0, 1):
                    ny, nx = y + dy, x + dx
                    if 0 <= ny < h and 0 <= nx < w and mask[ny, nx] and not seen[ny, nx]:
                        seen[ny, nx] = True; stack.append((ny, nx))
        if len(comp) <= min_px and not stack:
            for y, x in comp:
                mask[y, x] = False
    return mask


def smoothstep(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0, 1)
    return t * t * (3 - 2 * t)


# ---------- rig validation ----------
def check_skeleton(sk, part_ids):
    curves = sk.get("curves") or {}
    for name, keys in curves.items():
        if len(keys) < 2 or any(len(k) != 3 or k[2] not in EASES for k in keys):
            raise ValueError(f"curve '{name}': keys are [t, value, ease] with ease in {EASES}")
        ts = [k[0] for k in keys]
        if ts[0] != 0 or ts[-1] != 1 or ts != sorted(ts):
            raise ValueError(f"curve '{name}': key times must rise from 0 to 1")
        if abs(keys[0][1] - keys[-1][1]) > 1e-6:
            raise ValueError(f"curve '{name}': must loop (first value == last value)")
    if not 0.5 <= float(sk.get("cycle", 0)) <= 4:
        raise ValueError("skeleton cycle must be 0.5–4 s")
    if sk.get("root", {}).get("curve", "flap") not in curves:
        raise ValueError("root curve is not defined")
    ids = set()
    for pid, part in sk["parts"].items():
        if pid not in part_ids:
            raise ValueError(f"skeleton part '{pid}' is not a rig part")
        for b in part["bones"]:
            if b["id"] in ids:
                raise ValueError(f"duplicate bone '{b['id']}'")
            if b.get("parent") and b["parent"] not in ids:
                raise ValueError(f"bone '{b['id']}': parent must be declared before it")
            if b.get("curve", "flap") not in curves:
                raise ValueError(f"bone '{b['id']}': unknown curve")
            ids.add(b["id"])
    if len(ids) > 12:
        raise ValueError("the renderer supports at most 12 bones")


# ---------- mesh + weights ----------
def build_part(alpha, bones, pin_w, rng):
    """alpha: H×W float part alpha; bones: list of dicts with head/tail in art px. Returns mesh dict + stats."""
    h, w = alpha.shape
    need = drop_specks(alpha > ALPHA, SPECK)
    specks = int((alpha > ALPHA).sum() - need.sum())
    hs, ws = (h + GRID - 1) // GRID, (w + GRID - 1) // GRID
    small = np.zeros((hs * GRID, ws * GRID), bool)
    small[:h, :w] = need
    small = small.reshape(hs, GRID, ws, GRID).any(axis=(1, 3))
    sil = grow(small, max(1, round(GROW / GRID)))
    edge = sil & ~shrink(np.pad(sil, 1), 1)[1:-1, 1:-1]          # cells on the image border count as contour
    cell = lambda ij: (np.asarray(ij, float)[:, ::-1] + .5) * GRID
    edge_pts = cell(np.argwhere(edge))
    snap = GRID * 1.01                                  # contour samples touching the image border sit on it
    edge_pts[:, 0] = np.where(edge_pts[:, 0] < snap, 0, np.where(edge_pts[:, 0] > w - snap, w, edge_pts[:, 0]))
    edge_pts[:, 1] = np.where(edge_pts[:, 1] < snap, 0, np.where(edge_pts[:, 1] > h - snap, h, edge_pts[:, 1]))
    corners = [(x, y) for x in (0, w) for y in (0, h)
               if sil[min(int(y // GRID), hs - 1), min(int(x // GRID), ws - 1)]]
    for line, fixed, n, along_x in ((sil[0], 0, ws, True), (sil[-1], h, ws, True), (sil[:, 0], 0, hs, False), (sil[:, -1], w, hs, False)):
        run = np.flatnonzero(np.diff(np.r_[0, line.astype(int), 0]))   # ends of the silhouette runs on each border
        for k in run:
            v = min(k * GRID, w if along_x else h)
            corners.append((v, fixed) if along_x else (fixed, v))
    corners = list(dict.fromkeys(corners))
    verts = list(corners) + poisson(edge_pts, EDGE_STEP, rng, corners)
    for b in bones:                                     # samples along the bones keep joints well resolved
        a, c = np.asarray(b["head"], float), np.asarray(b["tail"], float)
        n = max(2, int(np.linalg.norm(c - a) // BONE_STEP) + 1)
        line = [a + (c - a) * k / (n - 1) for k in range(n)]
        line = [p for p in line if 0 <= p[0] <= w and 0 <= p[1] <= h
                and sil[min(int(p[1] // GRID), hs - 1), min(int(p[0] // GRID), ws - 1)]]
        verts += poisson(np.array(line).reshape(-1, 2), BONE_STEP * .8, rng, verts)
    inner = cell(np.argwhere(shrink(sil, max(1, round(FILL_STEP * .35 / GRID)))))
    verts += poisson(inner, FILL_STEP, rng, verts)
    verts = np.array(verts, float)
    loose = grow(sil, 1)

    def inside(p):
        x, y = min(max(int(p[0] // GRID), 0), ws - 1), min(max(int(p[1] // GRID), 0), hs - 1)
        return loose[y, x]

    def raster(V, ts):
        img = Image.new("L", (w, h))
        dr = ImageDraw.Draw(img)
        for t in ts:
            dr.polygon([tuple(V[i]) for i in t], fill=255, outline=255)
        return np.asarray(img) > 0

    def triangulate(V):
        keep, rest = [], []
        for t in delaunay(V):
            P = V[list(t)]
            probes = [P.mean(0), (P[0] + P[1]) / 2, (P[1] + P[2]) / 2, (P[2] + P[0]) / 2]
            (keep if all(inside(q) for q in probes) else rest).append(t)
        # concave notches: add back rejected triangles that cover part pixels the trimmed mesh misses
        missed = need & ~raster(V, keep)
        for t in rest:
            P = V[list(t)]
            longest = max(np.linalg.norm(P[0] - P[1]), np.linalg.norm(P[1] - P[2]), np.linalg.norm(P[2] - P[0]))
            if longest < 2.5 * FILL_STEP and missed.any() and (raster(V, [t]) & missed).any():
                keep.append(t)
                missed &= ~raster(V, [t])
        return keep, missed

    for _ in range(3):              # stray specks outside the triangulation get vertices of their own
        keep, missed = triangulate(verts)
        if not missed.any():
            break
        extra = poisson(np.argwhere(missed)[:, ::-1] + .5, 4, rng, verts)
        if not extra:
            break
        verts = np.vstack([verts, extra])
    used = sorted({i for t in keep for i in t})
    remap = {o: n for n, o in enumerate(used)}
    verts = verts[used]
    tris = np.array([[remap[i] for i in t] for t in keep], int)
    static = (alpha > ALPHA) & ~raster(verts, tris)      # specks + pixels outside the mesh: they stay on the body
    missed = int((need & ~raster(verts, tris)).sum())

    # geodesic distance from every bone segment, at grid scale
    D = []
    for b in bones:
        a, c = np.asarray(b["head"], float) / GRID, np.asarray(b["tail"], float) / GRID
        n = int(np.linalg.norm(c - a) * 2) + 2
        seeds = {(int(round(a[1] + (c[1] - a[1]) * k / (n - 1) - .5)), int(round(a[0] + (c[0] - a[0]) * k / (n - 1) - .5)))
                 for k in range(n)}
        g = geodesic(sil, seeds) * GRID
        d = []
        for v in verts:
            x, y = min(max(int(v[0] // GRID), 0), ws - 1), min(max(int(v[1] // GRID), 0), hs - 1)
            e = seg_dist(v, b["head"], b["tail"])
            d.append(g[y, x] if np.isfinite(g[y, x]) else e * 1.5 + 200)
        D.append(d)
    D = np.array(D).T                                   # V×B
    W = 1 / (D + FALLOFF) ** 2
    W /= W.sum(1, keepdims=True)
    nbr = [set() for _ in verts]
    for t in tris:
        for i in range(3):
            nbr[t[i]].update((t[(i + 1) % 3], t[(i + 2) % 3]))
    for _ in range(SMOOTH[0]):
        avg = np.array([W[list(s)].mean(0) if s else W[i] for i, s in enumerate(nbr)])
        W = W + SMOOTH[1] * (avg - W)
    order = np.argsort(-W, axis=1)[:, :2]
    w2 = np.take_along_axis(W, order, 1)
    w2 /= w2.sum(1, keepdims=True)

    # per-axis pins along the window edges that cut the part
    cut = [need[:, 0].sum() > 10, need[0, :].sum() > 10, need[:, -1].sum() > 10, need[-1, :].sum() > 10]
    span = pin_w * w
    px = np.zeros(len(verts)); py = np.zeros(len(verts))
    if cut[0]: px = np.maximum(px, 1 - smoothstep(0, span, verts[:, 0]))
    if cut[2]: px = np.maximum(px, 1 - smoothstep(0, span, w - verts[:, 0]))
    if cut[1]: py = np.maximum(py, 1 - smoothstep(0, span, verts[:, 1]))
    if cut[3]: py = np.maximum(py, 1 - smoothstep(0, span, h - verts[:, 1]))

    return {
        "verts": verts, "tris": tris, "bones": order, "weights": w2, "pin": np.stack([px, py], 1), "static": static,
        "stats": {"vertices": len(verts), "triangles": len(tris), "alpha_px": int(need.sum()), "uncovered_px": missed, "speck_px": specks,
                  "cut_edges": [int(c) for c in cut]},
    }


# ---------- debug sheet ----------
BONE_COLORS = [(235, 70, 60), (250, 200, 40), (60, 200, 110), (60, 140, 250),
               (190, 90, 240), (40, 220, 230), (250, 130, 30), (240, 110, 190)]


def gouraud(size, verts, tris, colors, scale):
    """Rasterise triangles with per-vertex colours (numpy barycentrics)."""
    w, h = size
    img = np.zeros((h, w, 4), np.float32)
    V = verts * scale
    for t in tris:
        (x0, y0), (x1, y1), (x2, y2) = V[t]
        lo_x, hi_x = int(max(0, math.floor(min(x0, x1, x2)))), int(min(w - 1, math.ceil(max(x0, x1, x2))))
        lo_y, hi_y = int(max(0, math.floor(min(y0, y1, y2)))), int(min(h - 1, math.ceil(max(y0, y1, y2))))
        if hi_x < lo_x or hi_y < lo_y:
            continue
        gx, gy = np.meshgrid(np.arange(lo_x, hi_x + 1) + .5, np.arange(lo_y, hi_y + 1) + .5)
        den = (y1 - y2) * (x0 - x2) + (x2 - x1) * (y0 - y2)
        if abs(den) < 1e-9:
            continue
        a = ((y1 - y2) * (gx - x2) + (x2 - x1) * (gy - y2)) / den
        b = ((y2 - y0) * (gx - x2) + (x0 - x2) * (gy - y2)) / den
        c = 1 - a - b
        m = (a >= -1e-6) & (b >= -1e-6) & (c >= -1e-6)
        col = a[..., None] * colors[t[0]] + b[..., None] * colors[t[1]] + c[..., None] * colors[t[2]]
        reg = img[lo_y:hi_y + 1, lo_x:hi_x + 1]
        reg[m, :3] = col[m]; reg[m, 3] = 1
    return img


def debug_sheet(monster, body, part_imgs, meshes, bones, path, scale=.5):
    w, h = monster.size
    sw, sh = int(w * scale), int(h * scale)
    base = Image.new("RGBA", (sw, sh), (22, 24, 30, 255))
    dim = body.resize((sw, sh)).copy()
    dim.putalpha(dim.getchannel("A").point(lambda v: v * .35))
    base.alpha_composite(dim)

    left = base.copy()
    for img in part_imgs:
        left.alpha_composite(img.resize((sw, sh)))
    right = base.copy()
    heat = np.zeros((sh, sw, 4), np.float32)
    for m in meshes:
        cols = np.zeros((len(m["verts"]), 3))
        for k in range(2):
            cols += m["weights"][:, k:k + 1] * np.array([BONE_COLORS[i % len(BONE_COLORS)] for i in m["bone_ids"][m["bones"][:, k]]])
        g = gouraud((sw, sh), m["verts"], m["tris"], cols, scale)
        heat = np.where(g[..., 3:] > 0, g, heat)
    hm = Image.fromarray(np.clip(heat, 0, 255).astype(np.uint8), "RGBA")
    hm.putalpha(hm.getchannel("A").point(lambda v: 210 if v else 0))
    right.alpha_composite(hm)

    for panel, wire in ((left, (255, 255, 255, 150)), (right, (20, 20, 20, 170))):
        d = ImageDraw.Draw(panel)
        for m in meshes:
            V = m["verts"] * scale
            for t in m["tris"]:
                d.line([tuple(V[t[0]]), tuple(V[t[1]]), tuple(V[t[2]]), tuple(V[t[0]])], fill=wire, width=1)
            for v, (px, py) in zip(V, m["pin"]):
                p = max(px, py)
                if p > .05:
                    r = 1 + 2.5 * p
                    d.ellipse([v[0] - r, v[1] - r, v[0] + r, v[1] + r], fill=(255, 60, 60, 230))
        for i, b in enumerate(bones):
            a, c = np.asarray(b["head"]) * scale, np.asarray(b["tail"]) * scale
            v = c - a; L = np.linalg.norm(v); n = np.array([-v[1], v[0]]) / max(L, 1e-6)
            col = BONE_COLORS[i % len(BONE_COLORS)]
            poly = [tuple(a), tuple(a + v * .15 + n * 7), tuple(c), tuple(a + v * .15 - n * 7)]
            d.polygon(poly, fill=col + (235,), outline=(0, 0, 0, 255))
            d.ellipse([a[0] - 5, a[1] - 5, a[0] + 5, a[1] + 5], fill=(255, 255, 255, 255), outline=(0, 0, 0, 255))
            d.text((c[0] + 4, c[1] - 6), b["id"], fill=(255, 255, 255, 255))
    sheet = Image.new("RGB", (sw * 2 + 12, sh), (10, 10, 12))
    sheet.paste(left.convert("RGB"), (0, 0)); sheet.paste(right.convert("RGB"), (sw + 12, 0))
    path.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(path)


# ---------- entry point ----------
def build(slug, cards=CARDS, debug=True, seed=7):
    rig = read_json(cards / "rigs" / f"{slug}.json")
    sk = rig.get("skeleton")
    if not sk:
        raise SystemExit(f"{slug}: rig has no skeleton section")
    job = cards / "jobs" / slug
    card = read_json(job / "card.json")
    items = {it["id"]: it for it in card["parts"]["items"]}
    check_skeleton(sk, set(items))
    aw, ah = card["art_rect"][2], card["art_rect"][3]
    rng = np.random.default_rng(seed)

    bones, meshes, part_imgs = [], [], []
    for pid, spec in sk["parts"].items():
        img = Image.open(job / items[pid]["image"]).convert("RGBA")
        if img.size != (aw, ah):
            raise ValueError(f"{pid}: part layer {img.size} does not match the art window {(aw, ah)}")
        part_imgs.append(img)
        alpha = np.asarray(img.getchannel("A"), np.float32) / 255
        local = []
        for b in spec["bones"]:
            local.append({**b, "head": [b["head"][0] * aw, b["head"][1] * ah], "tail": [b["tail"][0] * aw, b["tail"][1] * ah]})
        first = len(bones)
        bones += [{**b, "part": pid} for b in local]
        m = build_part(alpha, local, spec.get("pin", .12), rng)
        m["id"] = pid
        m["bone_ids"] = np.arange(first, first + len(local))
        meshes.append(m)

    index = {b["id"]: i + 1 for i, b in enumerate(bones)}       # 0 is the root bone
    out = {
        "version": 1, "art": [aw, ah], "cycle": sk["cycle"], "curves": sk["curves"],
        "root": {"bob": sk.get("root", {}).get("bob", [0, 0]), "curve": sk.get("root", {}).get("curve", "flap"),
                 "lag": sk.get("root", {}).get("lag", 0)},
        "bones": [{"id": b["id"], "part": b["part"], "parent": index.get(b.get("parent"), 0),
                   "head": [round(v, 2) for v in b["head"]], "tail": [round(v, 2) for v in b["tail"]],
                   "rot": b.get("rot", 0), "rot0": b.get("rot0", 0), "lag": b.get("lag", 0),
                   "scale": b.get("scale", 0), "curve": b.get("curve", "flap")} for b in bones],
        "parts": [],
    }
    for m in meshes:
        out["parts"].append({
            "id": m["id"],
            "verts": [round(float(v), 2) for v in m["verts"].ravel()],
            "tris": [int(i) for i in m["tris"].ravel()],
            "bones": [int(m["bone_ids"][i]) + 1 for i in m["bones"].ravel()],
            "weights": [round(float(v), 4) for v in m["weights"].ravel()],
            "pin": [round(float(v), 4) for v in m["pin"].ravel()],
            "stats": m["stats"],
        })
    # part pixels the meshes do not carry are composited onto the body by the viewer, so the rest pose stays exact
    still = np.zeros((ah, aw, 4), np.uint8)
    for m, img in zip(meshes, part_imgs):
        px = np.asarray(img)
        still[m["static"]] = px[m["static"]]
    Image.fromarray(still, "RGBA").save(job / "layers" / "parts" / "skeleton_static.png", optimize=True)
    out["static"] = "layers/parts/skeleton_static.png"
    save_json(job / "layers" / "parts" / "skeleton.json", out)
    if debug:
        monster = Image.open(job / card["layers"]["monster"]).convert("RGBA")
        body = Image.open(job / card["parts"]["body"]).convert("RGBA")
        debug_sheet(monster, body, part_imgs, meshes, bones, job / "review" / "skeleton_debug.png")
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("slug")
    ap.add_argument("--no-debug", action="store_true")
    args = ap.parse_args()
    out = build(args.slug, debug=not args.no_debug)
    for p in out["parts"]:
        print(p["id"], p["stats"])


if __name__ == "__main__":
    main()
