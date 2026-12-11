"""Climb-out frames: the monster climbs out of the card's art window as a short hand-drawn frame sequence, each frame
with a depth map, for the PixiJS 3D viewer (viewer/pixi3d, ?mode=climb).

Why frames: a cut-out figure that leaves the card keeps the printed body in the window (two bodies). Here every
frame is one picture of the whole scene in front of a stand-in card: what is still inside the window and what has
come out over the frame are the same drawing, and the background shows wherever the body has left.

Stages (all outputs under cards/jobs/<slug>/layers/climb/, never committed):
  prep     canvas.json, proxy.png (stand-in card: flat orange slab, window and surroundings flat magenta),
           f00.png (the printed monster in the window, original pixels), fNN.png for the last frame (the unified
           full figure, layers/summon/full_summon.png, placed standing in front of the card), refs.
  gen K    NB3: image 1 = proxy + frame K-1, image 2 = the card, image 3 = the last frame on the proxy → raw_K.png.
  matte K  register raw_K to the proxy (card edges: removes whole-image jitter), key out magenta and orange with
           unmixing of edge colours, drop specks → fK.png (RGBA, canvas at art scale). Then one post-process for
           every generated frame: per-frame tone curves onto the print, descreen, the print's own texture.
  depth K  NB3 depth of the cut-out (existing DEPTH prompt) → dK.png; f00 reuses layers/depth.png.
  export   depth normalised per frame and smoothed in time, then the frame's z field (world units) from the config's
           schedule and two rules: everything outside the window is in front of the card face (z ≥ +eps, more with
           distance from the window), and body still behind the card is pinned to the card plane at the window edge
           (no gap opens there when the card turns) → frame_KK.png (crop), frame_KK_z.png (z, 16 bit in R/G),
           climb.json. Sheet of all frames → review/climb_frames.jpg.

Config: cards/pixi3d/<slug>.json → "climb".
"""
import argparse
import json
from pathlib import Path
import sys

import numpy as np
from PIL import Image, ImageDraw

if not __package__:
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from pipeline import rig_config
from pipeline.common import CARDS
from pipeline.rig_parts import blur

JOBS = CARDS / "jobs"
MAGENTA = np.array([255, 0, 255], np.float32)
ORANGE = np.array([226, 122, 44], np.float32)


# ---------------------------------------------------------------- canvas
class Canvas:
    """Art-px box of the frame canvas (window at 0,0..aw,ah) and the card rect in the same px."""

    def __init__(self, cfg, card):
        self.x0, self.y0, self.x1, self.y1 = cfg["canvas"]
        self.W, self.H = self.x1 - self.x0, self.y1 - self.y0
        ax, ay, self.aw, self.ah = card["art_rect"]
        self.card = (-ax, -ay, card["width"] - ax, card["height"] - ay)
        self.work = cfg.get("work_scale", 1)

    def px(self, x, y):
        return x - self.x0, y - self.y0

    def window_mask(self):
        m = np.zeros((self.H, self.W), bool)
        ox, oy = self.px(0, 0)
        m[oy:oy + self.ah, ox:ox + self.aw] = True
        return m

    def card_mask(self):
        m = np.zeros((self.H, self.W), bool)
        cx0, cy0 = self.px(*self.card[:2])
        cx1, cy1 = self.px(*self.card[2:])
        m[cy0:cy1, cx0:cx1] = True
        return m

    def proxy(self):
        img = np.zeros((self.H, self.W, 3), np.float32) + MAGENTA
        img[self.card_mask()] = ORANGE
        img[self.window_mask()] = MAGENTA
        return img


def over(base, fig):
    a = fig[..., 3:4] / 255
    return base * (1 - a) + fig[..., :3] * a


def save_rgba(a, path):
    Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), "RGBA").save(path)


def save_rgb(a, path, **kw):
    Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), "RGB").save(path, **kw)


def load(path):
    return np.asarray(Image.open(path).convert("RGBA"), np.float32)


def paths(slug):
    L = JOBS / slug / "layers"
    out = L / "climb"
    out.mkdir(parents=True, exist_ok=True)
    return L, out


def setup(slug):
    cfg = rig_config.section(slug, "climb")
    if not cfg:
        raise ValueError(f"{slug}: no climb section in {rig_config.path(slug)}")
    card = json.loads((JOBS / slug / "card.json").read_text(encoding="utf-8"))
    return cfg, Canvas(cfg, card)


def last_index(cfg):
    return len(cfg["steps"]) + 1


# ---------------------------------------------------------------- prep
def prep(slug):
    cfg, cv = setup(slug)
    L, out = paths(slug)
    # first frame: the printed monster, original pixels, clipped by the window
    f0 = np.zeros((cv.H, cv.W, 4), np.float32)
    mon = load(L / "monster.png")
    ox, oy = cv.px(0, 0)
    f0[oy:oy + cv.ah, ox:ox + cv.aw] = mon
    save_rgba(f0, out / "f00.png")
    # last frame: the unified full figure standing in front of the card
    meta = json.loads((L / "full" / "full.json").read_text(encoding="utf-8"))
    fox, foy = meta["window_offset"]
    full = Image.open(L / "summon" / "full_summon.png").convert("RGBA")
    s = cfg["final"].get("scale", 1)
    if s != 1:
        full = full.resize((round(full.width * s), round(full.height * s)), Image.Resampling.LANCZOS)
    dx, dy = cfg["final"]["shift"]
    fin = Image.new("RGBA", (cv.W, cv.H), (0, 0, 0, 0))
    fin.paste(full, (round(-fox * s + dx - cv.x0), round(-foy * s + dy - cv.y0)), full)
    n = last_index(cfg)
    fin.save(out / f"f{n:02d}.png")
    proxy = cv.proxy()
    save_rgb(proxy, out / "proxy.png")
    save_rgb(over(proxy, np.asarray(fin, np.float32)), out / "ref_final.png")
    (out / "canvas.json").write_text(json.dumps({"canvas": [cv.x0, cv.y0, cv.x1, cv.y1], "card": cv.card,
                                                 "window": [0, 0, cv.aw, cv.ah], "frames": n + 1}, indent=1))
    print(f"prep: canvas {cv.W}×{cv.H} art px, {n + 1} frames")


# ---------------------------------------------------------------- gen
def work_size(cv):
    return round(cv.W * cv.work), round(cv.H * cv.work)


def gen(slug, k, client=None, dry=False):
    cfg, cv = setup(slug)
    L, out = paths(slug)
    prev = load(out / f"f{k - 1:02d}.png")
    inp = over(cv.proxy(), prev)
    size = work_size(cv)
    img = Image.fromarray(np.clip(inp, 0, 255).astype(np.uint8), "RGB").resize(size, Image.Resampling.LANCZOS)
    img.save(out / f"in_{k:02d}.png")
    card = Image.open(JOBS / slug / "source.png").convert("RGB")
    card.thumbnail((900, 1300))
    final = Image.open(out / "ref_final.png").convert("RGB")
    final.thumbnail((900, 1300))
    prompt = cfg["prompt"].format(step=cfg["steps"][k - 1], n=k, total=last_index(cfg))
    if dry:
        print(prompt)
        return
    from pipeline.nb3 import Client, settings
    client = client or Client(*settings(), cache=CARDS / "cache")
    raw = client.generate("climb", img, JOBS / slug, prompt=prompt, label=f"climb:{k}", refs=(card, final))
    raw.convert("RGB").save(out / f"raw_{k:02d}.png")
    print(f"gen {k}: raw_{k:02d}.png")


# ---------------------------------------------------------------- matte
def key_dist(img, key):
    return np.linalg.norm(img - key, axis=-1)


def card_edges(img):
    """Outer edges of the orange slab in a generated frame (px): left, top, right, bottom."""
    r, g, b = img[..., 0], img[..., 1], img[..., 2]
    slab = (r > g + 40) & (g > b + 25) & (r > 120)
    cols, rows = slab.mean(0), slab.mean(1)
    xs, ys = np.nonzero(cols > .06)[0], np.nonzero(rows > .06)[0]
    return float(xs[0]), float(ys[0]), float(xs[-1] + 1), float(ys[-1] + 1)


def register(raw, cv):
    """Scale + shift raw so its slab edges land on the proxy's (the whole-image jitter between generations)."""
    H, W = cv.H, cv.W
    big = np.asarray(Image.fromarray(raw.astype(np.uint8), "RGB").resize((W, H), Image.Resampling.LANCZOS), np.float32)
    l, t, r, b = card_edges(big)
    cl, ct = cv.px(*cv.card[:2])
    cr, cb = cv.px(*cv.card[2:])
    sx, sy = (cr - cl) / (r - l), (cb - ct) / (b - t)
    tx, ty = cl - l * sx, ct - t * sy
    im = Image.fromarray(big.astype(np.uint8), "RGB").transform(
        (W, H), Image.Transform.AFFINE, (1 / sx, 0, -tx / sx, 0, 1 / sy, -ty / sy), Image.Resampling.BICUBIC,
        fillcolor=tuple(int(v) for v in MAGENTA))
    return np.asarray(im, np.float32), {"sx": round(sx, 4), "sy": round(sy, 4), "tx": round(tx, 1), "ty": round(ty, 1)}


def components(mask, min_area):
    """Keep connected components (4-neighbour) of a boolean mask with at least min_area px."""
    H, W = mask.shape
    lab = np.zeros((H, W), np.int32)
    keep = np.zeros((H, W), bool)
    ys, xs = np.nonzero(mask)
    n = 0
    for y, x in zip(ys, xs):
        if lab[y, x]:
            continue
        n += 1
        stack, pts = [(y, x)], []
        lab[y, x] = n
        while stack:
            cy, cx = stack.pop()
            pts.append((cy, cx))
            for ny, nx in ((cy + 1, cx), (cy - 1, cx), (cy, cx + 1), (cy, cx - 1)):
                if 0 <= ny < H and 0 <= nx < W and mask[ny, nx] and not lab[ny, nx]:
                    lab[ny, nx] = n
                    stack.append((ny, nx))
        if len(pts) >= min_area:
            p = np.array(pts)
            keep[p[:, 0], p[:, 1]] = True
    return keep


def matte(img, cv, min_area=900):
    """Alpha of the figure in a registered frame: not magenta (window, surroundings) and not the orange slab. Edge
    colours are unmixed against the key they were drawn over."""
    r, g, b = img[..., 0], img[..., 1], img[..., 2]
    dm, do = key_dist(img, MAGENTA), key_dist(img, ORANGE)
    soft = lambda d, t0, t1: np.clip((t1 - d) / (t1 - t0), 0, 1)
    # hue tests catch shaded keys (the model sometimes darkens the slab or the window a little)
    mag = (r > g + 70) & (b > g + 70)
    orn = (r > g + 30) & (g > b + 20) & (r > 110)
    bgm = np.maximum(soft(dm, 35, 120), mag.astype(np.float32))
    bgo = np.maximum(soft(do, 30, 95), orn.astype(np.float32))
    a = 1 - np.maximum(bgm, bgo)
    # specks and key noise: low-res components, then a light open
    s = 4
    small = np.asarray(Image.fromarray((a * 255).astype(np.uint8)).resize((cv.W // s, cv.H // s), Image.Resampling.BOX)) > 100
    keep = components(small, min_area // (s * s))
    keep = np.asarray(Image.fromarray(keep.astype(np.uint8) * 255).resize((cv.W, cv.H), Image.Resampling.BILINEAR), np.float32) / 255
    keep = blur(keep, 3) > .2
    a = a * keep
    key = np.where((bgo > bgm)[..., None], ORANGE, MAGENTA)
    am = np.maximum(a, 1e-3)[..., None]
    rgb = np.clip((img - (1 - am) * key) / am, 0, 255)
    rgb = np.where((a > .97)[..., None], img, rgb)
    # transparent texels carry the nearest figure colour (no key colour bleeds in through texture filtering)
    w = (a > .5).astype(np.float32)
    fill = blur(rgb * w[..., None], 4) / np.maximum(blur(w, 4), 1e-3)[..., None]
    rgb = np.where((a < .5)[..., None], fill, rgb)
    return np.dstack([rgb, a * 255])


def print_ref(slug, cv):
    """The print (monster pixels in the window, opaque core) on the canvas, for tone and texture."""
    _, out = paths(slug)
    f0 = load(out / "f00.png")
    body = f0[..., 3] > 128
    return f0, body & (blur(body.astype(np.float32), 3) > .99)


def unify_frame(fr, f0, ref, r=1.0, sharpen=.6):
    """Per-frame tone curves onto the print (every frame lands on the same colours), then an unsharp mask that
    gives back the crispness lost to the 0.875 → 1 resample. The model already draws a screen-like dot texture;
    re-synthesising the print's texture on top (pipeline/summon_look.py) read as embossed noise at 1:1."""
    from pipeline.summon_look import apply_tone, tone_curves
    body = fr[..., 3] > 128
    core = body & (blur(body.astype(np.float32), 3) > .99)
    curves = tone_curves(blur(fr[..., :3], r), core, blur(f0[..., :3], r), ref)
    rgb = apply_tone(fr[..., :3], curves)
    rgb = rgb + sharpen * (rgb - blur(rgb, 1.2))
    out = fr.copy()
    out[..., :3] = np.where(body[..., None], np.clip(rgb, 0, 255), fr[..., :3])
    return out


def lock_static(fr, prev, thresh=9., feather=6):
    """Where this frame did not move against the previous one (low-pass difference under thresh, both opaque),
    keep the previous frame's pixels: still parts stay the same drawing instead of boiling between generations."""
    lum = lambda a: a[..., 0] * .299 + a[..., 1] * .587 + a[..., 2] * .114
    both = (fr[..., 3] > 250) & (prev[..., 3] > 250)
    d = np.abs(blur(lum(fr), 4) - blur(lum(prev), 4))
    still = both & (blur(d, 3) < thresh)
    w = blur(still.astype(np.float32), feather)
    w = np.where(both, np.clip((w - .5) * 2.5 + .5, 0, 1), 0)[..., None]
    out = fr.copy()
    out[..., :3] = fr[..., :3] * (1 - w) + prev[..., :3] * w
    return out, float(still.mean() / max(both.mean(), 1e-6))


def do_matte(slug, k):
    cfg, cv = setup(slug)
    L, out = paths(slug)
    raw = np.asarray(Image.open(out / f"raw_{k:02d}.png").convert("RGB"), np.float32)
    reg, info = register(raw, cv)
    save_rgb(reg, out / f"reg_{k:02d}.png")
    fr = matte(reg, cv)
    f0, ref = print_ref(slug, cv)
    fr = unify_frame(fr, f0, ref, cfg.get("descreen", 1.0))
    fr, still = lock_static(fr, load(out / f"f{k - 1:02d}.png"))
    save_rgba(fr, out / f"f{k:02d}.png")
    info["coverage"] = round(float((fr[..., 3] > 128).mean()), 4)
    info["locked_share"] = round(still, 3)
    log = out / "matte.json"
    d = json.loads(log.read_text()) if log.exists() else {}
    d[str(k)] = info
    log.write_text(json.dumps(d, indent=1))
    print(f"matte {k}: {info}")


# ---------------------------------------------------------------- depth
def bbox(alpha, pad=8):
    ys, xs = np.nonzero(alpha > 8)
    H, W = alpha.shape
    return max(0, xs.min() - pad), max(0, ys.min() - pad), min(W, xs.max() + 1 + pad), min(H, ys.max() + 1 + pad)


def depth(slug, k, client=None, dry=False):
    _, cv = setup(slug)
    L, out = paths(slug)
    fr = load(out / f"f{k:02d}.png")
    x0, y0, x1, y1 = bbox(fr[..., 3])
    crop = Image.fromarray(fr[y0:y1, x0:x1].astype(np.uint8), "RGBA")
    if dry:
        print(f"depth {k}: crop {crop.size}")
        return
    from pipeline.nb3 import Client, settings
    client = client or Client(*settings(), cache=CARDS / "cache")
    d = client.generate("depth", crop, JOBS / slug, label=f"climb_depth:{k}").convert("L").resize(crop.size, Image.Resampling.BILINEAR)
    full = Image.new("L", (cv.W, cv.H), 0)
    full.paste(d, (x0, y0))
    full.save(out / f"d{k:02d}.png")
    print(f"depth {k}: d{k:02d}.png")


# ---------------------------------------------------------------- export
def norm_depth(d, a):
    """Per-frame robust normalisation inside the figure: 2nd..98th percentile → 0..1."""
    m = a > .5
    if m.sum() < 50:
        return np.zeros_like(d)
    lo, hi = np.percentile(d[m], 2), np.percentile(d[m], 98)
    return np.clip((d - lo) / max(hi - lo, 1e-3), 0, 1)


def edge_dist(cv):
    """Signed distance (art px, Chebyshev-free box metric) to the window edge: > 0 inside, < 0 outside."""
    ys, xs = np.mgrid[0:cv.H, 0:cv.W].astype(np.float32)
    X, Y = xs + cv.x0, ys + cv.y0
    inside = np.minimum.reduce([X, Y, cv.aw - X, cv.ah - Y])
    dx = np.maximum.reduce([-X, X - cv.aw, np.zeros_like(X)])
    dy = np.maximum.reduce([-Y, Y - cv.ah, np.zeros_like(Y)])
    return np.where(inside > 0, inside, -np.hypot(dx, dy)), Y


def z_field(dn, a, Y, sd, zc, cfg):
    """World z of every figure pixel for one frame.
    zc: {top, bottom, y: [ya, yb]} body plane sloping from `top` at art y ya to `bottom` at yb, plus relief."""
    ya, yb = zc.get("y", [0, 1600])
    t = np.clip((Y - ya) / (yb - ya), 0, 1)
    z = zc["top"] + (zc["bottom"] - zc["top"]) * t + cfg["relief"] * (dn - .5)
    eps, ramp = cfg.get("front_eps", .03), cfg.get("front_ramp", .0004)
    pin = cfg.get("pin_px", 95)
    out_w = sd < 0
    # outside the window: in front of the card face, further with distance from the window
    z = np.where(out_w, np.maximum(z, eps + ramp * -sd), z)
    # inside, near the edge: body still behind the card is tucked to just behind the face at the window edge, so
    # turning the card never opens a gap between the cut and the frame
    e = np.clip(sd / pin, 0, 1)
    e = e * e * (3 - 2 * e)
    tuck = cfg.get("edge_z", -.05)
    return np.where(~out_w, np.maximum(z, tuck + (z - tuck) * e), z)


def export(slug):
    cfg, cv = setup(slug)
    L, out = paths(slug)
    n = last_index(cfg) + 1
    frames = [load(out / f"f{k:02d}.png") for k in range(n)]
    # depth: frame 0 is the monster's own map
    d0 = np.zeros((cv.H, cv.W), np.float32)
    ox, oy = cv.px(0, 0)
    d0[oy:oy + cv.ah, ox:ox + cv.aw] = np.asarray(Image.open(L / "depth.png").convert("L"), np.float32)
    deps = []
    for k in range(n):
        a = frames[k][..., 3] / 255
        p = out / f"d{k:02d}.png"
        d = d0 if k == 0 else np.asarray(Image.open(p).convert("L"), np.float32) if p.exists() else np.full_like(a, 128)
        d = blur(d, 4)
        deps.append(norm_depth(d, a))
    # time smoothing: each frame's relief is matched to the running mean of its neighbours' distributions
    # (no correspondence between poses, so a [1 2 1] blend of the quantile curves, applied per frame)
    q = np.linspace(0, 1, 65)
    qs = [np.quantile(dd[f[..., 3] > 128], q) if (f[..., 3] > 128).sum() > 50 else q for dd, f in zip(deps, frames)]
    smooth = []
    for k in range(n):
        tgt = (qs[max(0, k - 1)] + 2 * qs[k] + qs[min(n - 1, k + 1)]) / 4
        src = np.maximum.accumulate(qs[k] + np.arange(65) * 1e-5)
        smooth.append(np.interp(deps[k], src, tgt))
    sd, Y = edge_dist(cv)
    meta = {"slug": slug, "fps": cfg.get("fps", 12), "canvas": [cv.x0, cv.y0, cv.x1, cv.y1], "frames": []}
    sheet_d, sheet_n = [], []
    for k in range(n):
        fr = frames[k]
        a = fr[..., 3]
        x0, y0, x1, y1 = bbox(a)
        z = z_field(smooth[k], a / 255, Y, sd, cfg["z"][k], cfg)
        # spread z beyond the silhouette (edge cells of the mesh sample outside it) and smooth it
        m = (a > 8).astype(np.float32)
        zb = blur(z * m, 6) / np.maximum(blur(m, 6), 1e-3)
        z = np.where(a > 8, blur(z * m, 2) / np.maximum(blur(m, 2), 1e-3), zb)
        z = np.where(sd < 0, np.maximum(z, cfg.get("front_eps", .03)), z)      # smoothing must not pull it behind
        zc = z[y0:y1, x0:x1]
        zmin, zmax = float(zc.min()), float(zc.max())
        v = np.round((zc - zmin) / max(zmax - zmin, 1e-6) * 65535).astype(np.uint32)
        enc = np.dstack([(v >> 8) & 255, v & 255, np.zeros_like(v)]).astype(np.uint8)
        Image.fromarray(enc, "RGB").save(out / f"frame_{k:02d}_z.png")
        Image.fromarray(fr[y0:y1, x0:x1].astype(np.uint8), "RGBA").save(out / f"frame_{k:02d}.png")
        hold = cfg.get("hold", [1] * n)[k]
        meta["frames"].append({"box": [int(x0 + cv.x0), int(y0 + cv.y0), int(x1 + cv.x0), int(y1 + cv.y0)], "z": [round(zmin, 5), round(zmax, 5)],
                               "hold": hold})
        dv = np.clip((z - -.4) / 1.2, 0, 1) * 255 * (a > 8)
        sheet_d.append(np.repeat(dv[..., None], 3, -1))
        sheet_n.append(np.repeat((smooth[k] * 255 * (a > 8))[..., None], 3, -1))
    meta["fx"] = cfg.get("fx", [])
    meta["idle"] = cfg.get("idle", {})
    (out / "climb.json").write_text(json.dumps(meta, indent=1))
    sheet(slug, cv, frames, sheet_n, sheet_d)
    print(f"export: {n} frames → {out}")


def sheet(slug, cv, frames, deps, zs, w=200):
    """Row 1: frames over the card (background in the window); row 2: depth after per-frame normalisation and
    time smoothing; row 3: the z field the viewer displaces by (black −0.4 … white +0.8 world units)."""
    proxy = np.asarray(_bg_canvas(slug, cv), np.float32)
    h = round(w * cv.H / cv.W)
    n = len(frames)
    S = Image.new("RGB", (n * w, 3 * h + 24), (18, 18, 22))
    D = ImageDraw.Draw(S)
    for k in range(n):
        t = Image.fromarray(np.clip(over(proxy, frames[k]), 0, 255).astype(np.uint8)).resize((w, h), Image.Resampling.LANCZOS)
        S.paste(t, (k * w, 0))
        S.paste(Image.fromarray(deps[k].astype(np.uint8)).resize((w, h), Image.Resampling.BILINEAR), (k * w, h))
        S.paste(Image.fromarray(zs[k].astype(np.uint8)).resize((w, h), Image.Resampling.BILINEAR), (k * w, 2 * h))
        D.text((k * w + 6, 3 * h + 6), f"{k:02d}", fill=(220, 220, 220))
    S.save(JOBS / slug / "review/climb_frames.jpg", quality=90)


def _bg_canvas(slug, cv):
    """The card (frame and text from source.png) with the background plate in the window, on dark."""
    c = Image.new("RGB", (cv.W, cv.H), (22, 22, 28))
    c.paste(Image.open(JOBS / slug / "source.png").convert("RGB"), cv.px(*cv.card[:2]))
    c.paste(Image.open(JOBS / slug / "layers/background.png").convert("RGB"), cv.px(0, 0))
    return c


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("stage", choices=("prep", "gen", "matte", "depth", "export"))
    ap.add_argument("slug")
    ap.add_argument("frames", nargs="?", help="frame numbers: 3 or 1-5 or 1,4,7")
    ap.add_argument("--dry", action="store_true", help="no NB3 call")
    args = ap.parse_args()
    ks = []
    for part in (args.frames or "").split(","):
        if "-" in part:
            a, b = part.split("-")
            ks += list(range(int(a), int(b) + 1))
        elif part:
            ks.append(int(part))
    if args.stage == "prep":
        prep(args.slug)
    elif args.stage == "export":
        export(args.slug)
    else:
        for k in ks:
            {"gen": lambda: gen(args.slug, k, dry=args.dry), "matte": lambda: do_matte(args.slug, k),
             "depth": lambda: depth(args.slug, k, dry=args.dry)}[args.stage]()


if __name__ == "__main__":
    main()
