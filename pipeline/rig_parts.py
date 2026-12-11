"""Riggable part images for the PixiJS 3D dragon: rigid segments with overlap caps, hidden parts painted by NB3.

The window-cropped painting only shows each body part where nothing covers it. To bend a joint, a segment needs
pixels where it was hidden: under the body at its root (the cap that slides out when it rotates) and behind
whatever crossed in front of it (the tail behind the hind leg). Here:

1. ownership: every body pixel belongs to exactly one layer (polygons, front-most wins; the torso takes the rest).
   Layers are drawn back to front in ORDER; a movable segment sits *behind* its parent, so a joint only ever
   uncovers the child's own continuation, never a hole in the parent.
2. generate (NB3, one call per group): the group's visible pixels alone on a transparent canvas, with a prompt to
   paint the hidden continuation in place. Results are cached by request; `--dry` skips the calls.
3. fit: align the result to the visible pixels (translation + scale search), match colour histograms on the
   visible overlap, then re-screen: the generated area loses its own fine texture and gets the print's halftone
   (the screen's frequencies and phases fitted on nearby original pixels, amplitude following tone).
4. layers: a segment = its visible pixels (exact) + fill only where a layer in front covers it at rest (so the
   rest composite equals the source pixel for pixel). Fill comes from the same-group original pixels where the
   cap runs into its own parent segment, otherwise from the fitted generation.

Outputs (cards/jobs/<slug>/layers/rig/, never committed): <group>_input.png, <group>_raw.png, <group>_fit.png,
<layer>.png (full-space RGBA), rig.json (layers, pivots, checks).
"""
import argparse
import json
from pathlib import Path
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

if not __package__:
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from pipeline.common import CARDS
from pipeline import rig_config

JOBS = CARDS / "jobs"

# Per card: cards/pixi3d/<slug>.json → "rig" (pipeline/rig_config.py). Polygons in art-window px (may run outside
# the window into the outpainted canvas). "order" is back → front; "own" lists ownership priority (front-most first);
# the "base" layer (default "torso") owns whatever is left. SPECS here overrides the file (tests).
SPECS = {}


def spec_for(slug):
    spec = SPECS.get(slug) or rig_config.section(slug, "rig")
    if not spec:
        raise ValueError(f"{slug}: no rig in {rig_config.path(slug)}")
    return spec


PROMPT = (
    "This image shows only {what} Keep every existing pixel exactly as it is, in the exact same position and scale: "
    "same proportions, colours, lighting, line art and fine halftone print texture as the existing pixels. Add only "
    "the missing parts of this one body part. Do not add any other body part, no wings, no background, no shadow, "
    "no frame. Transparent background."
)


# ---------------------------------------------------------------- geometry helpers
def poly_mask(size, poly, offset):
    m = Image.new("L", size, 0)
    ImageDraw.Draw(m).polygon([(x + offset[0], y + offset[1]) for x, y in poly], fill=255)
    return np.asarray(m) > 127


def _box(a, k, axis):
    """Running mean of width 2k+1 along axis, edges clamped."""
    pad = [(0, 0)] * a.ndim
    pad[axis] = (k + 1, k)
    c = np.cumsum(np.pad(a, pad, mode="edge"), axis=axis, dtype=np.float64)
    n = a.shape[axis]
    hi = np.take(c, np.arange(2 * k + 1, 2 * k + 1 + n), axis=axis)
    lo = np.take(c, np.arange(0, n), axis=axis)
    return ((hi - lo) / (2 * k + 1)).astype(np.float32)


def blur(a, r):
    """Gaussian-like blur (three box passes per axis, sigma ≈ r) on float arrays of any channel count."""
    a = a.astype(np.float32)
    if r <= 0:
        return a
    k = max(1, round((np.sqrt(4 * r * r + 1) - 1) / 2))
    for axis in (0, 1):
        for _ in range(3):
            a = _box(a, k, axis)
    return a


def dilate(mask, px):
    """Grow a boolean mask by ~px (blur + threshold)."""
    return blur(mask.astype(np.float32), px / 2.5) > .02


def dist_grow(mask, px):
    """Boolean rings: mask grown by up to px, in steps (cheap distance approximation)."""
    return dilate(mask, px) & ~mask


# ---------------------------------------------------------------- sources
def load(slug):
    L = JOBS / slug / "layers"
    fmeta = json.loads((L / "full" / "full.json").read_text(encoding="utf-8"))
    size, (ox, oy) = tuple(fmeta["canvas"]), fmeta["window_offset"]
    full = np.asarray(Image.open(L / "full" / "full.png").convert("RGBA"), np.float32)
    spec = spec_for(slug)
    aw, ah = fmeta["art"]
    win = np.zeros(full.shape[:2], bool)
    win[oy:oy + ah, ox:ox + aw] = True
    if spec.get("body") == "full":
        # no parts were removed beforehand (pipeline/parts.py): the whole outpainted figure is the body, and the
        # wings, if any, are rig segments like the limbs
        body = full.copy()
        outside_body = ~win
    else:
        # wings were removed and the body inpainted (parts/body.png); outside the window only the outpaint inside
        # body_outside belongs to the body, the rest is wing (separate planes)
        body = np.zeros_like(full)
        b = np.asarray(Image.open(L / "parts" / "body.png").convert("RGBA"), np.float32)
        body[oy:oy + b.shape[0], ox:ox + b.shape[1]] = b
        outside_body = poly_mask(size, spec["body_outside"], (ox, oy)) & ~win
        body[outside_body] = full[outside_body]
    # same cleanup as pipeline/pixi3d_layers.py: drop faint sketch remnants of the removed wings and stray strokes
    a = body[..., 3] / 255
    a = np.clip((a - .35) / .3, 0, 1)
    m = Image.fromarray(((a > .5) * 255).astype(np.uint8))
    m = m.filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.GaussianBlur(1))
    body[..., 3] = np.minimum(a, np.asarray(m, np.float32) / 255) * 255
    body[body[..., 3] == 0] = 0
    return {"L": L, "size": size, "offset": (ox, oy), "full": full, "body": body, "win": win,
            "outside_body": outside_body, "spec": spec}


def ownership(src):
    """layer id → boolean mask of the body pixels it owns (alpha > 0)."""
    spec, size, off = src["spec"], src["size"], src["offset"]
    solid = src["body"][..., 3] > 0
    taken = np.zeros_like(solid)
    own = {}
    for lid in spec["own"]:
        m = poly_mask(size, spec["layers"][lid]["poly"], off) & solid & ~taken
        own[lid] = m
        taken |= m
    own["torso"] = solid & ~taken
    # torso bits cut off from the torso by a segment's polygon (a spike tip, a claw edge) belong to that segment:
    # left on the torso they would hang in the air when the segment moves
    frag = own["torso"] & ~reconstruct(own["torso"], opened_core(own["torso"], 9))
    for r in range(2, 42, 4):
        for lid in spec["own"]:
            if not frag.any():
                break
            grab = frag & dilate(own[lid], r)
            own[lid] |= grab
            own["torso"] &= ~grab
            frag &= ~grab
    return own


def opened_core(mask, px):
    m = Image.fromarray((mask * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(px))
    return np.asarray(m) > 127


def reconstruct(mask, seed):
    """Geodesic reconstruction: the parts of mask connected to seed (4-neighbour)."""
    ys, xs = np.nonzero(mask)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    m, r = mask[y0:y1, x0:x1], seed[y0:y1, x0:x1] & mask[y0:y1, x0:x1]
    while True:
        d = r.copy()
        d[1:] |= r[:-1]; d[:-1] |= r[1:]; d[:, 1:] |= r[:, :-1]; d[:, :-1] |= r[:, 1:]
        d &= m
        if (d == r).all():
            break
        r = d
    out = np.zeros_like(mask)
    out[y0:y1, x0:x1] = r
    return out


def group_box(src, gid, own, margin=160):
    ids = [k for k, v in src["spec"]["layers"].items() if v.get("group") == gid]
    m = np.zeros_like(next(iter(own.values())))
    for k in ids:
        m |= own[k]
    ys, xs = np.nonzero(m)
    H, W = m.shape
    box = [max(0, xs.min() - margin), max(0, ys.min() - margin), min(W, xs.max() + margin), min(H, ys.max() + margin)]
    return ids, m, box


# ---------------------------------------------------------------- fitting
def align(gen, ref, mask, search=(.96, .98, 1., 1.02, 1.04), shift=24):
    """Best scale (about the crop centre) + integer shift of gen onto ref over mask (NCC of luminance)."""
    lum = lambda a: a[..., 0] * .299 + a[..., 1] * .587 + a[..., 2] * .114
    r = lum(ref)
    best = (-2, 1., 0, 0)
    H, W = mask.shape
    ys, xs = np.nonzero(mask)
    sel = (ys[::7], xs[::7])
    rv = r[sel] - r[sel].mean()
    for s in search:
        g = scale_about(gen, s)
        gl = lum(g)
        for dy in range(-shift, shift + 1, 3):
            for dx in range(-shift, shift + 1, 3):
                yy, xx = np.clip(sel[0] - dy, 0, H - 1), np.clip(sel[1] - dx, 0, W - 1)
                gv = gl[yy, xx] - gl[yy, xx].mean()
                c = float((gv * rv).sum() / (np.sqrt((gv * gv).sum() * (rv * rv).sum()) + 1e-6))
                if c > best[0]:
                    best = (c, s, dx, dy)
    c, s, dx0, dy0 = best
    g = scale_about(gen, s)
    gl = lum(g)
    for dy in range(dy0 - 2, dy0 + 3):           # refine to 1 px
        for dx in range(dx0 - 2, dx0 + 3):
            yy, xx = np.clip(sel[0] - dy, 0, H - 1), np.clip(sel[1] - dx, 0, W - 1)
            gv = gl[yy, xx] - gl[yy, xx].mean()
            cc = float((gv * rv).sum() / (np.sqrt((gv * gv).sum() * (rv * rv).sum()) + 1e-6))
            if cc > c:
                c, best = cc, (cc, s, dx, dy)
    _, s, dx, dy = best
    out = np.roll(np.roll(scale_about(gen, s), dy, 0), dx, 1)
    return out, {"ncc": round(c, 4), "scale": s, "dx": dx, "dy": dy}


def scale_about(img, s):
    if s == 1:
        return img
    H, W = img.shape[:2]
    im = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8), "RGBA")
    big = im.resize((round(W * s), round(H * s)), Image.Resampling.LANCZOS)
    out = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    out.paste(big, ((W - big.width) // 2, (H - big.height) // 2))
    return np.asarray(out, np.float32)


def hist_match(gen, ref, gmask, rmask):
    """Per-channel CDF matching of gen (sampled on gmask) onto ref (rmask); applied to all of gen's RGB."""
    out = gen.copy()
    for c in range(3):
        gs, rs = np.sort(gen[..., c][gmask]), np.sort(ref[..., c][rmask])
        q = np.linspace(0, 1, 256)
        gq, rq = np.quantile(gs, q), np.quantile(rs, q)
        gq = np.maximum.accumulate(gq + np.arange(256) * 1e-4)
        out[..., c] = np.interp(gen[..., c], gq, rq)
    return out


SCREEN = [(77, -32), (51, -65), (65, 51), (32, 77)]    # halftone peaks, cycles per 256 px (fitted per region below)


def screen_peaks(hp, mask, base=SCREEN, n=256):
    """Refine the screen frequencies on the masked high-pass (cycles/px)."""
    ys, xs = np.nonzero(mask)
    k = np.random.default_rng(0).choice(len(ys), min(len(ys), 40000), replace=False)
    ys, xs, v = ys[k].astype(np.float64), xs[k].astype(np.float64), hp[ys[k], xs[k]].astype(np.float64)
    out = []
    for fx, fy in base:
        best = (0, fx / n, fy / n)
        for ux in np.linspace(-.6, .6, 13):
            for uy in np.linspace(-.6, .6, 13):
                f = ((fx + ux) / n, (fy + uy) / n)
                z = np.abs((v * np.exp(-2j * np.pi * (f[0] * xs + f[1] * ys))).sum())
                if z > best[0]:
                    best = (z, *f)
        out.append(best[1:])
    return out


def rescreen(img, fill, ref, refmask, r=1.6):
    """Replace the fine texture of img inside `fill` with the print screen fitted on ref over refmask."""
    out = img.copy()
    low = blur(img[..., :3], r)
    for c in range(3):
        hp = ref[..., c] - blur(ref[..., c], r)
        peaks = screen_peaks(hp, refmask)
        ys, xs = np.nonzero(refmask)
        k = np.random.default_rng(1).choice(len(ys), min(len(ys), 60000), replace=False)
        y, x = ys[k], xs[k]
        basis = lambda yy, xx: np.stack([f(2 * np.pi * (fx * xx + fy * yy)) for fx, fy in peaks for f in (np.cos, np.sin)], -1)
        A = basis(y, x)
        # amplitude follows tone: weight the basis by a per-pixel gain fitted against local brightness
        tone = blur(ref[..., c], 6)[y, x] / 255
        G = np.stack([np.ones_like(tone), tone, tone * tone], -1)
        design = (A[:, :, None] * G[:, None, :]).reshape(len(y), -1)
        coef, *_ = np.linalg.lstsq(design, hp[y, x], rcond=None)
        fy_, fx_ = np.nonzero(fill)
        Af = basis(fy_, fx_)
        tf = low[..., c][fy_, fx_] / 255
        Gf = np.stack([np.ones_like(tf), tf, tf * tf], -1)
        out[..., c][fy_, fx_] = np.clip(low[..., c][fy_, fx_] + ((Af[:, :, None] * Gf[:, None, :]).reshape(len(fy_), -1) @ coef), 0, 255)
    return out


# ---------------------------------------------------------------- checks
def to_lab(rgb):
    c = rgb / 255.
    c = np.where(c > .04045, ((c + .055) / 1.055) ** 2.4, c / 12.92)
    M = np.array([[.4124, .3576, .1805], [.2126, .7152, .0722], [.0193, .1192, .9505]])
    xyz = c @ M.T / np.array([.95047, 1., 1.08883])
    f = np.where(xyz > .008856, np.cbrt(xyz), 7.787 * xyz + 16 / 116)
    return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)


def delta_e(a, b):
    return np.linalg.norm(to_lab(a) - to_lab(b), axis=-1)


def screen_energy(img, mask, r=1.6, n=48):
    """Share of the high-pass energy at the print screen's frequencies (0..1) on the largest opaque square."""
    lum = img[..., 0] * .299 + img[..., 1] * .587 + img[..., 2] * .114
    hp = lum - blur(lum, r)
    ys, xs = np.nonzero(blur(mask.astype(np.float32), 3) > .99)
    if len(ys) < n * n // 4:
        return None
    vals = []
    rng = np.random.default_rng(2)
    for i in rng.choice(len(ys), min(30, len(ys)), replace=False):
        y0, x0 = ys[i] - n // 2, xs[i] - n // 2
        if y0 < 0 or x0 < 0 or y0 + n > mask.shape[0] or x0 + n > mask.shape[1]:
            continue
        if mask[y0:y0 + n, x0:x0 + n].mean() < .9:
            continue
        F = np.abs(np.fft.fft2(hp[y0:y0 + n, x0:x0 + n] * np.hanning(n)[:, None] * np.hanning(n)[None])) ** 2
        fy, fx = np.meshgrid(np.fft.fftfreq(n), np.fft.fftfreq(n), indexing="ij")
        near = np.zeros_like(F, bool)
        for px, py in SCREEN:
            for s in (1, -1):
                near |= np.hypot(fx - s * px / 256, fy - s * py / 256) < 2.5 / n
        vals.append(F[near].sum() / F.sum())
    return round(float(np.median(vals)), 3) if vals else None


# ---------------------------------------------------------------- build
def generate(src, gid, own, client=None, dry=False):
    out = src["L"] / "rig"
    out.mkdir(parents=True, exist_ok=True)
    ids, m, box = group_box(src, gid, own)
    (out / f"{gid}_box.json").write_text(json.dumps([int(v) for v in box]))   # the raw is fitted in this box later
    x0, y0, x1, y1 = box
    inp = np.zeros((y1 - y0, x1 - x0, 4), np.float32)
    sub = m[y0:y1, x0:x1]
    inp[sub] = src["body"][y0:y1, x0:x1][sub]
    Image.fromarray(inp.astype(np.uint8), "RGBA").save(out / f"{gid}_input.png")
    raw = out / f"{gid}_raw.png"
    if not dry:
        from pipeline.nb3 import Client, settings
        key, model = settings()
        if not key:                              # a worktree without its own .env: use the main checkout's
            key, model = settings((CARDS / "jobs").resolve().parents[1] / ".env")
        client = client or Client(key, model, cache=CARDS / "cache")
        prompt = PROMPT.format(what=src["spec"]["groups"][gid] + ".")
        img = client.generate("part", Image.fromarray(inp.astype(np.uint8), "RGBA"), JOBS / src["spec_slug"],
                              prompt=prompt, label=f"rig:{gid}")
        img.convert("RGBA").save(raw)
    return box


def fit(src, gid, own, box):
    out = src["L"] / "rig"
    raw = out / f"{gid}_raw.png"
    if not raw.exists():
        return None
    x0, y0, x1, y1 = box
    ref = src["body"][y0:y1, x0:x1]
    ids = [k for k, v in src["spec"]["layers"].items() if v.get("group") == gid]
    vis = np.zeros(ref.shape[:2], bool)
    for k in ids:
        vis |= own[k][y0:y1, x0:x1]
    core = vis & (blur(vis.astype(np.float32), 2) > .99) & (ref[..., 3] > 250)
    gen = np.asarray(Image.open(raw).convert("RGBA"), np.float32)
    gen, a = align(gen, ref, core)
    both = core & (gen[..., 3] > 250)
    gen = hist_match(gen, ref, both, both)
    # fine texture: everything NB3 painted outside the visible pixels gets the print's screen
    hidden = (gen[..., 3] > 0) & ~vis
    ring = core & dilate(hidden, 90)
    gen = rescreen(gen, hidden, ref, ring if ring.sum() > 3000 else core)
    fitted = gen.copy()
    fitted[vis] = ref[vis]                       # visible pixels are the original's, always
    Image.fromarray(np.clip(fitted, 0, 255).astype(np.uint8), "RGBA").save(out / f"{gid}_fit.png")
    de = delta_e(gen[..., :3][both], ref[..., :3][both])
    a.update({"delta_e_visible": round(float(np.median(de)), 2),
              "screen_energy_orig": screen_energy(ref, core), "screen_energy_fill": screen_energy(gen, hidden & (gen[..., 3] > 250)),
              "hidden_px": int(hidden.sum())})
    full = np.zeros_like(src["body"])
    full[y0:y1, x0:x1] = fitted
    return full, a


def build_layers(src, own, fits):
    """Full-space RGBA per body layer (see module doc)."""
    spec = src["spec"]
    order = spec["order"]
    opaque = src["body"][..., 3] > 250
    front_cover = {}
    acc = np.zeros_like(opaque)
    for lid in reversed(order):                  # layers in front of lid, fully opaque at rest
        front_cover[lid] = acc.copy()
        acc |= own[lid] & opaque
    layers = {}
    for lid in order:
        L = spec["layers"][lid]
        img = np.zeros_like(src["body"])
        img[own[lid]] = src["body"][own[lid]]
        cap = L.get("cap", spec["cap"])
        if cap and lid != "torso":
            reach = dilate(own[lid], cap) & front_cover[lid]
            gid = L.get("group")
            same = np.zeros_like(opaque)
            if gid:
                for k, v in spec["layers"].items():
                    if v.get("group") == gid and k != lid:
                        same |= own[k]
            take_same = reach & same
            img[take_same] = src["body"][take_same]
            if gid and fits.get(gid) is not None:
                g = fits[gid]
                take_gen = reach & ~same & (g[..., 3] > 200)
                img[take_gen] = g[take_gen]
                img[take_gen, 3] = 255
        elif spec.get("underlay") in own:
            # torso: under the named front layer (the neck) keep that layer's own pixels as an underlay
            reach = dilate(own[lid], spec["cap"]) & front_cover[lid] & own[spec["underlay"]]
            img[reach] = src["body"][reach]
        # a 2 px rim under every edge of the layers in front: texture filtering at a cut never shows through
        rim = dilate(own[lid], 2) & front_cover[lid] & (img[..., 3] == 0)
        img[rim] = src["body"][rim]
        layers[lid] = img
    return layers


def composite(layers, order):
    acc = np.zeros_like(next(iter(layers.values())))
    for lid in order:
        im = layers[lid]
        a = im[..., 3:4] / 255
        acc[..., :3] = im[..., :3] * a + acc[..., :3] * (1 - a)
        acc[..., 3:4] = im[..., 3:4] + acc[..., 3:4] * (1 - a)
    return acc


def closing(mask, r):
    return ~dilate(~dilate(mask, r), r)


def sweep(src, layers, angles=(-30, -15, 0, 15, 30), R=120):
    """Rotate each joint (with its chain) in 2D about its pivot and recomposite. holes: transparent pixels inside the
    composite's own silhouette (closing by 12 px) near the pivot that were not there at rest."""
    spec, (ox, oy) = src["spec"], src["offset"]
    order = spec["order"]
    res, tiles = {}, []
    for lid, L in spec["layers"].items():
        if "pivot" not in L:
            continue
        px, py = L["pivot"][0] + ox, L["pivot"][1] + oy
        x0, y0, x1, y1 = px - 2 * R, py - 2 * R, px + 2 * R, py + 2 * R
        moving = [lid] + spec["chain"].get(lid, [])
        roi = np.zeros((4 * R, 4 * R), bool)
        yy, xx = np.mgrid[0:4 * R, 0:4 * R]
        roi = np.hypot(xx - 2 * R, yy - 2 * R) < R
        row, base = {}, None
        for ang in sorted(angles, key=abs):           # rest first: the baseline for the hole count
            crop = {}
            for k in order:
                c = layers[k][y0:y1, x0:x1]
                if k in moving and ang:
                    im = Image.fromarray(np.clip(c, 0, 255).astype(np.uint8), "RGBA")
                    c = np.asarray(im.rotate(ang, Image.Resampling.BILINEAR, center=(2 * R, 2 * R)), np.float32)
                crop[k] = c
            comp = composite(crop, order)
            a = comp[..., 3] > 128
            holes = closing(a, 12) & ~a & roi
            if ang == 0:
                base = holes
            res.setdefault(lid, {})[str(ang)] = int((holes & ~base).sum())
            row[ang] = comp
        tiles.append((lid, [row[a] for a in angles]))
    return res, tiles


def sweep_sheet(tiles, path, bg=(24, 26, 34)):
    t = tiles[0][1][0].shape[0]
    s = 200
    W = Image.new("RGB", (s * len(tiles[0][1]), s * len(tiles)), bg)
    for r, (_, row) in enumerate(tiles):
        for c, comp in enumerate(row):
            im = Image.fromarray(np.clip(comp, 0, 255).astype(np.uint8), "RGBA").resize((s, s), Image.Resampling.LANCZOS)
            W.paste(im, (c * s, r * s), im)
    W.save(path, quality=90)


def build(slug, dry=False, groups=None):
    src = load(slug)
    src["spec_slug"] = slug
    own = ownership(src)
    out = src["L"] / "rig"
    out.mkdir(parents=True, exist_ok=True)
    report = {"slug": slug, "groups": {}}
    fits = {}
    for gid in src["spec"]["groups"]:
        if groups and gid not in groups or dry:
            saved = out / f"{gid}_box.json"   # the box the raw was generated in (layer polygons may change after)
            box = json.loads(saved.read_text()) if saved.exists() else group_box(src, gid, own)[2]
        else:
            box = generate(src, gid, own, dry=dry)
        r = fit(src, gid, own, box)
        if r is not None:
            fits[gid], report["groups"][gid] = r
            report["groups"][gid]["box"] = [int(v) for v in box]
    layers = build_layers(src, own, fits)
    comp = composite(layers, src["spec"]["order"])
    opaque = src["body"][..., 3] == 255
    diff = np.abs(comp[..., :3] - src["body"][..., :3])[opaque]
    report["rest_diff_max"] = float(diff.max())
    report["rest_alpha_min"] = float(comp[..., 3][opaque].min())
    report["sweep_holes"], tiles = sweep(src, layers)
    sweep_sheet(tiles, out / "sweep.jpg")
    report["sweep_rows"] = [t[0] for t in tiles]
    for lid, im in layers.items():
        Image.fromarray(np.clip(im, 0, 255).astype(np.uint8), "RGBA").save(out / f"{lid}.png")
    (out / "rig.json").write_text(json.dumps(report, indent=1), encoding="utf-8")
    return report


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("slug", nargs="?", default="blue-eyes-white-dragon")
    ap.add_argument("--dry", action="store_true", help="no NB3 calls; fit whatever *_raw.png exist")
    ap.add_argument("--groups", help="comma list of groups to (re)generate; others reuse their raw")
    args = ap.parse_args()
    print(json.dumps(build(args.slug, args.dry, args.groups.split(",") if args.groups else None), indent=1))


if __name__ == "__main__":
    main()
