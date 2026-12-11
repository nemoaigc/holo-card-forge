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
    return len(cfg["steps"])


# ---------------------------------------------------------------- prep
def prep(slug):
    cfg, cv = setup(slug)
    L, out = paths(slug)
    # the printed monster, original pixels, clipped by the window (the card at rest; the climb fades from it)
    f0 = np.zeros((cv.H, cv.W, 4), np.float32)
    ox, oy = cv.px(0, 0)
    f0[oy:oy + cv.ah, ox:ox + cv.aw] = load(L / "monster.png")
    save_rgba(f0, out / "f00o.png")
    save_rgb(cv.proxy(), out / "proxy.png")
    (out / "canvas.json").write_text(json.dumps({"canvas": [cv.x0, cv.y0, cv.x1, cv.y1], "card": cv.card,
                                                 "window": [0, 0, cv.aw, cv.ah], "frames": last_index(cfg) + 1}, indent=1))
    print(f"prep: canvas {cv.W}×{cv.H} art px, {last_index(cfg) + 1} frames")


def nb3_client(client=None):
    from pipeline.nb3 import Client, settings
    return client or Client(*settings(), cache=CARDS / "cache")


# ---------------------------------------------------------------- body reference sheet
SHEET = (2750, 2200)          # 5:4, two slots


def sheet_ref(slug, client=None, dry=False):
    """The fixed build: the summoned full figure (left slot) redrawn in the frames' style, and the same giant
    crouching (right slot). Every frame gets this sheet as its build reference."""
    cfg, _ = setup(slug)
    L, out = paths(slug)
    full = Image.open(L / "summon" / "full_summon.png").convert("RGBA")
    meta = json.loads((L / "full" / "full.json").read_text(encoding="utf-8"))
    fox, foy = meta["window_offset"]
    bx0, by0, bx1, by1 = cfg["sheet"]["box"]
    fig = full.crop((bx0 + fox, by0 + foy, bx1 + fox, by1 + foy))
    canvas = Image.new("RGB", SHEET, tuple(int(v) for v in MAGENTA))
    canvas.paste(fig, (SHEET[0] // 4 - fig.width // 2, SHEET[1] - fig.height - 12), fig)
    canvas.save(out / "sheet_in.png")
    prompt = cfg["sheet"]["prompt"].format(style=cfg["style"])
    if dry:
        print(prompt)
        return
    card = Image.open(JOBS / slug / "source.png").convert("RGB")
    card.thumbnail((900, 1300))
    raw = nb3_client(client).generate("climb", canvas, JOBS / slug, prompt=prompt, label="climb_r2:sheet", refs=(card,))
    raw.convert("RGB").resize(SHEET, Image.Resampling.LANCZOS).save(out / "sheet.png")
    print("sheet: sheet.png")


def refs_for(slug, out):
    sheet = Image.open(out / "sheet.png").convert("RGB")
    sheet.thumbnail((1400, 1120))
    card = Image.open(JOBS / slug / "source.png").convert("RGB")
    card.thumbnail((700, 1000))
    return sheet, card


# ---------------------------------------------------------------- base frame 0 and frames
def work_size(cv):
    return round(cv.W * cv.work), round(cv.H * cv.work)


def work_image(a, cv):
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), "RGB").resize(work_size(cv), Image.Resampling.LANCZOS)


def base(slug, client=None, dry=False):
    """Frame 0 redrawn: the printed monster in the window, redrawn in the one style every frame is drawn in."""
    cfg, cv = setup(slug)
    L, out = paths(slug)
    img = work_image(over(cv.proxy(), load(out / "f00o.png")), cv)
    img.save(out / "in_00.png")
    prompt = cfg["base_prompt"].format(style=cfg["style"])
    if dry:
        print(prompt)
        return
    sheet, card = refs_for(slug, out)
    raw = nb3_client(client).generate("climb", img, JOBS / slug, prompt=prompt, label="climb_r2:base", refs=(sheet, card))
    raw.convert("RGB").save(out / "raw_00.png")
    print("base: raw_00.png")


def bridge(slug, k, a, b, client=None, dry=False):
    """An in-between drawn from its neighbours (image 1 = frame a, image 3 = frame b): used where a from-base
    generation put the giant back inside the card (the base frame pulls the pose toward the window)."""
    cfg, cv = setup(slug)
    L, out = paths(slug)
    img = work_image(over(cv.proxy(), load(out / f"f{a:02d}.png")), cv)
    nxt = work_image(over(cv.proxy(), load(out / f"f{b:02d}.png")), cv)
    nxt.thumbnail((1000, 1250))
    prompt = cfg["bridge_prompt"].format(step=cfg["steps"][k - 1], style=cfg["style"])
    if dry:
        print(prompt)
        return
    sheet, _ = refs_for(slug, out)
    raw = nb3_client(client).generate("climb", img, JOBS / slug, prompt=prompt, label=f"climb_r2:bridge{k}", refs=(sheet, nxt))
    raw.convert("RGB").save(out / f"raw_{k:02d}.png")
    print(f"bridge {k}: raw_{k:02d}.png")


def gen_bulk(slug, k, bulk, prev, client=None, dry=False):
    """r3 generation for the rise and the final stand: image 1 = base frame 0 (canvas and style), image 2 = build
    sheet, image 3 = frame `bulk` (the body bulk to match: the crouch for the stand, the new stand for the rise),
    image 4 = frame `prev` (pose continuity only)."""
    cfg, cv = setup(slug)
    L, out = paths(slug)
    img = work_image(over(cv.proxy(), load(out / "f00.png")), cv)
    refimg = lambda j: work_image(over(cv.proxy(), load(out / f"f{j:02d}.png")), cv)
    bimg, pimg = refimg(bulk), refimg(prev)
    bimg.thumbnail((1000, 1250))
    pimg.thumbnail((1000, 1250))
    prompt = cfg["r3_prompt"].format(step=cfg["steps"][k - 1], style=cfg["style"], bulk=cfg["r3_bulk"][str(k)])
    if dry:
        print(prompt)
        return
    sheet, _ = refs_for(slug, out)
    raw = nb3_client(client).generate("climb", img, JOBS / slug, prompt=prompt, label=f"climb_r3:{k}", refs=(sheet, bimg, pimg))
    raw.convert("RGB").save(out / f"raw_{k:02d}.png")
    print(f"gen {k} (bulk {bulk}, prev {prev}): raw_{k:02d}.png")


def in_front(fr, cv, y0=1150, y1=1600, need=.04):
    """r2 failure check: a frame meant to stand in front of the card must have legs over the lower card (art y
    y0..y1), not end at the window's bottom edge."""
    a = fr[..., 3] > 128
    (_, ry0), (_, ry1) = cv.px(0, y0), cv.px(0, y1)
    share = float(a[ry0:ry1].mean())
    return share >= need, round(share, 4)


def gen(slug, k, client=None, dry=False):
    """Frame k always starts from the base frame 0 (image 1: canvas, card and style), with the build sheet
    (image 2) and the previous frame for pose continuity only (image 3). No frame is an edit of another frame,
    so the style cannot drift along the chain."""
    cfg, cv = setup(slug)
    L, out = paths(slug)
    img = work_image(over(cv.proxy(), load(out / "f00.png")), cv)
    prev = work_image(over(cv.proxy(), load(out / f"f{k - 1:02d}.png")), cv)
    prev.thumbnail((1000, 1250))
    prompt = cfg["prompt"].format(step=cfg["steps"][k - 1], style=cfg["style"])
    if dry:
        print(prompt)
        return
    sheet, card = refs_for(slug, out)
    raw = nb3_client(client).generate("climb", img, JOBS / slug, prompt=prompt, label=f"climb_r2:{k}", refs=(sheet, prev, card))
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


def fill_eyes(a, cfg_eye_area=700):
    """Opaque again: transparent islands of at most cfg_eye_area px fully enclosed by the figure."""
    fig = a > .5
    H, W = a.shape
    seen = np.zeros((H, W), bool)
    ys, xs = np.nonzero(~fig & (blur(fig.astype(np.float32), 8) > .6))      # holes lie deep inside the figure
    out = a.copy()
    for y, x in zip(ys, xs):
        if seen[y, x]:
            continue
        stack, pts, open_ = [(y, x)], [], False
        seen[y, x] = True
        while stack and len(pts) <= cfg_eye_area:
            cy, cx = stack.pop()
            pts.append((cy, cx))
            for ny, nx in ((cy + 1, cx), (cy - 1, cx), (cy, cx + 1), (cy, cx - 1)):
                if not (0 <= ny < H and 0 <= nx < W):
                    open_ = True
                elif not fig[ny, nx] and not seen[ny, nx]:
                    seen[ny, nx] = True
                    stack.append((ny, nx))
        if not stack and not open_ and len(pts) <= cfg_eye_area:
            p = np.array(pts)
            h, w = np.ptp(p[:, 0]) + 1, np.ptp(p[:, 1]) + 1
            if h >= 4 and w >= 4 and len(pts) / (h * w) > .35:      # compact blobs; edge slivers stay open
                out[p[:, 0], p[:, 1]] = 1
    return out


def matte(img, cv, min_area=900):
    """Alpha of the figure in a registered frame: not magenta (window, surroundings) and not the orange slab. Edge
    colours are unmixed against the key they were drawn over."""
    r, g, b = img[..., 0], img[..., 1], img[..., 2]
    dm, do = key_dist(img, MAGENTA), key_dist(img, ORANGE)
    soft = lambda d, t0, t1: np.clip((t1 - d) / (t1 - t0), 0, 1)
    # hue tests catch shaded keys (the model sometimes darkens the slab or the window a little)
    mag = (r > g + 70) & (b > g + 70) & (np.abs(r - b) < 45)      # pink/red eyes are not key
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
    # the model sometimes paints his glowing eyes in the key colour: small enclosed holes are eyes, not
    # see-through (the crest openings are larger and stay open)
    a0 = a
    a = fill_eyes(a, cfg_eye_area=150)
    eyes = (a > a0 + .5)[..., None]
    key = np.where((bgo > bgm)[..., None], ORANGE, MAGENTA)
    am = np.maximum(a, 1e-3)[..., None]
    rgb = np.clip((img - (1 - am) * key) / am, 0, 255)
    rgb = np.where((a > .97)[..., None], img, rgb)
    rgb = np.where(eyes, np.array([205, 45, 35], np.float32), rgb)       # the print's red eyes
    # magenta spill (purple halo along outlines): the figure is blue, so red above green with blue also above
    # green is key colour; the red eyes have no blue and are kept
    R, G, B = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    edge = blur((a > .97).astype(np.float32), 2) < .98               # outline band only (keeps the eyes)
    spill = (R > G + 12) & (B > G + 12) & edge
    rgb[..., 0] = np.where(spill, np.minimum(R, G * .85), R)
    rgb[..., 2] = np.where(spill, np.minimum(B, G * 1.25 + 10), B)
    a = np.where(spill & (a < .9), a * .6, a)
    # transparent texels carry the nearest figure colour (no key colour bleeds in through texture filtering)
    w = (a > .5).astype(np.float32)
    fill = blur(rgb * w[..., None], 4) / np.maximum(blur(w, 4), 1e-3)[..., None]
    rgb = np.where((a < .5)[..., None], fill, rgb)
    return np.dstack([rgb, a * 255])


def print_ref(slug, cv):
    """The print (monster pixels in the window, opaque core) on the canvas, for tone and texture."""
    _, out = paths(slug)
    f0 = load(out / "f00o.png")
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
    still = 0.
    if k > 0 and (out / f"f{k - 1:02d}.png").exists():
        fr, still = lock_static(fr, load(out / f"f{k - 1:02d}.png"))
    save_rgba(fr, out / f"f{k:02d}.png")
    info["coverage"] = round(float((fr[..., 3] > 128).mean()), 4)
    info["legs_over_lower_card"] = in_front(fr, cv)[1]
    info["locked_share"] = round(still, 3)
    log = out / "matte.json"
    d = json.loads(log.read_text()) if log.exists() else {}
    d[str(k)] = info
    log.write_text(json.dumps(d, indent=1))
    print(f"matte {k}: {info}")


# ---------------------------------------------------------------- build check
def _ncc_map(img, tpl):
    """Normalised cross-correlation of tpl over img (valid positions), via FFT."""
    H, W = img.shape
    h, w = tpl.shape
    t = tpl - tpl.mean()
    tn = np.sqrt((t * t).sum()) + 1e-6
    F = np.fft.rfft2(img, (H + h, W + w))
    num = np.fft.irfft2(F * np.conj(np.fft.rfft2(t, (H + h, W + w))), (H + h, W + w))[:H - h + 1, :W - w + 1]
    c1 = np.pad(np.cumsum(np.cumsum(img, 0), 1), ((1, 0), (1, 0)))
    c2 = np.pad(np.cumsum(np.cumsum(img * img, 0), 1), ((1, 0), (1, 0)))
    box = lambda c: c[h:, w:] - c[:-h, w:] - c[h:, :-w] + c[:-h, :-w]
    n = h * w
    s1, s2 = box(c1), box(c2)
    var = s2 - s1 * s1 / n
    den = np.sqrt(np.maximum(var, 1e-6)) * tn
    return np.where(var > n * 60, num / den, 0)        # flat windows (empty canvas) never match


def head_track(fr, tpl, scales, ds=4):
    """Best (score, scale, cx, cy) of the head template in a frame (canvas px)."""
    lum = lambda a: (a[..., 0] * .299 + a[..., 1] * .587 + a[..., 2] * .114) * (a[..., 3] / 255) + 128 * (1 - a[..., 3] / 255)
    img = np.asarray(Image.fromarray(lum(fr).astype(np.uint8)).resize((fr.shape[1] // ds, fr.shape[0] // ds), Image.Resampling.BOX), np.float32)
    best = (-1, 1, 0, 0)
    for s in scales:
        t = Image.fromarray(tpl.astype(np.uint8)).resize((max(4, round(tpl.shape[1] * s / ds)), max(4, round(tpl.shape[0] * s / ds))), Image.Resampling.BOX)
        t = np.asarray(t, np.float32)
        m = _ncc_map(img, t)
        i = np.unravel_index(np.argmax(m), m.shape)
        if m[i] > best[0]:
            best = (float(m[i]), s, (i[1] + t.shape[1] / 2) * ds, (i[0] + t.shape[0] / 2) * ds)
    return best


def shoulder_width(fr, cx, cy, s, cfg, cv):
    """Width (art px) of the silhouette run through the head's column, at shoulder-pad height below the head
    centre. occluded: the run ends on a window side edge while that row is inside the window (the frame hides
    the rest), so the width is a lower bound."""
    m = cfg["measure"]
    a = fr[..., 3] > 128
    widths = []
    for dy in m["shoulder_dy"]:
        y = int(round(cy + dy * s))
        if not 0 <= y < a.shape[0]:
            continue
        row = blur(a[max(0, y - 3):y + 4].any(0).astype(np.float32)[None], 3)[0] > .3
        x = int(round(cx))
        if not row[x]:
            continue
        l = x
        while l > 0 and row[l - 1]:
            l -= 1
        r = x
        while r < len(row) - 1 and row[r + 1]:
            r += 1
        widths.append((r - l + 1, l, r, y))
    if not widths:
        return None, False
    w, l, r, y = max(widths)
    X0, X1 = cv.px(0, 0)[0], cv.px(cv.aw, 0)[0]
    wy = y + cv.y0
    occ = 0 <= wy <= cv.ah and (abs(l - X0) < 6 or abs(r - X1) < 6)
    shoulder_width.span = (l, r, y)
    return w, occ


def eye_pair(fr):
    """Centres of the two red eyes (canvas px): the largest pair of red blobs at about the same height."""
    r, g, b, al = fr[..., 0], fr[..., 1], fr[..., 2], fr[..., 3]
    red = (r > 140) & (g < 95) & (b < 110) & (r > b + 60) & (al > 200)
    small = np.asarray(Image.fromarray(red.astype(np.uint8) * 255).resize((fr.shape[1] // 2, fr.shape[0] // 2), Image.Resampling.BOX)) > 40
    ys, xs = np.nonzero(small)
    if len(ys) < 4:
        return None
    blobs, seen = [], set()
    pts = set(zip(ys.tolist(), xs.tolist()))
    for p in pts:
        if p in seen:
            continue
        stack, comp = [p], []
        seen.add(p)
        while stack:
            y, x = stack.pop()
            comp.append((y, x))
            for q in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1), (y + 1, x + 1), (y - 1, x - 1), (y + 1, x - 1), (y - 1, x + 1)):
                if q in pts and q not in seen:
                    seen.add(q)
                    stack.append(q)
        c = np.array(comp)
        blobs.append((len(comp), c[:, 0].mean() * 2, c[:, 1].mean() * 2))
    best = None
    for i in range(len(blobs)):
        for j in range(i + 1, len(blobs)):
            (n1, y1, x1), (n2, y2, x2) = blobs[i], blobs[j]
            d = abs(x2 - x1)
            if 20 < d < 120 and abs(y2 - y1) < .35 * d:
                sc = min(n1, n2)
                if best is None or sc > best[0]:
                    best = (sc, (x1 + x2) / 2, (y1 + y2) / 2, float(np.hypot(x2 - x1, y2 - y1)))
    return best[1:] if best else None


def _lum(a):
    return (a[..., 0] * .299 + a[..., 1] * .587 + a[..., 2] * .114) * (a[..., 3] / 255) + 200 * (1 - a[..., 3] / 255)


def track(prev, cur, box, search=260, scales=np.arange(.84, 1.165, .01), ds=2):
    """Find the head of `prev` (box x0,y0,x1,y1 canvas px) in `cur`: best NCC over position and scale, on
    lightly blurred luminance at 1/ds. Returns (ncc, scale, new box)."""
    x0, y0, x1, y1 = box
    T = blur(_lum(prev)[y0:y1, x0:x1], 1)
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    H, W = cur.shape[:2]
    sx0, sy0 = int(max(0, x0 - search)), int(max(0, y0 - search))
    sx1, sy1 = int(min(W, x1 + search)), int(min(H, y1 + search))
    img = blur(_lum(cur)[sy0:sy1, sx0:sx1], 1)
    small = np.asarray(Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).resize((img.shape[1] // ds, img.shape[0] // ds), Image.Resampling.BOX), np.float32)
    best = (-1, 1, box)
    for s in scales:
        tw, th = max(6, round(T.shape[1] * s / ds)), max(6, round(T.shape[0] * s / ds))
        t = np.asarray(Image.fromarray(np.clip(T, 0, 255).astype(np.uint8)).resize((tw, th), Image.Resampling.BOX), np.float32)
        if t.shape[0] >= small.shape[0] or t.shape[1] >= small.shape[1]:
            continue
        m = _ncc_map(small, t)
        i = np.unravel_index(np.argmax(m), m.shape)
        if m[i] > best[0]:
            nx0, ny0 = sx0 + i[1] * ds, sy0 + i[0] * ds
            best = (float(m[i]), float(s), (nx0, ny0, nx0 + tw * ds, ny0 + th * ds))
    return best


def teeth_at(fr):
    """The bared teeth (the only near-white, unsaturated patch on the figure): a stable anchor on the face."""
    r, g, b, a = fr[..., 0], fr[..., 1], fr[..., 2], fr[..., 3]
    mx, mn = np.maximum(np.maximum(r, g), b), np.minimum(np.minimum(r, g), b)
    d = blur(((mn > 175) & (mx - mn < 45) & (a > 200)).astype(np.float32), 6)
    y, x = np.unravel_index(np.argmax(d), d.shape)
    return float(x), float(y)


def face_scale(f0, box0, t0, fr, t, scales=np.arange(.7, 1.41, .01), slack=24):
    """Scale of the base frame's face in this frame: NCC of the face template (box0, teeth at t0) scaled about
    the teeth and placed on this frame's teeth (± slack px)."""
    x0, y0, x1, y1 = box0
    T = blur(_lum(f0)[y0:y1, x0:x1], 1)
    I = blur(_lum(fr), 1)
    best = (-1, 1., None)
    for s in scales:
        tw, th = round(T.shape[1] * s), round(T.shape[0] * s)
        t_img = np.asarray(Image.fromarray(np.clip(T, 0, 255).astype(np.uint8)).resize((tw, th), Image.Resampling.BILINEAR), np.float32)
        ox, oy = t[0] - (t0[0] - x0) * s, t[1] - (t0[1] - y0) * s
        X0, Y0 = int(round(ox - slack)), int(round(oy - slack))
        X1, Y1 = X0 + tw + 2 * slack, Y0 + th + 2 * slack
        if X0 < 0 or Y0 < 0 or X1 > I.shape[1] or Y1 > I.shape[0]:
            continue
        m = _ncc_map(I[Y0:Y1, X0:X1], t_img)
        i = np.unravel_index(np.argmax(m), m.shape)
        if m[i] > best[0]:
            best = (float(m[i]), float(s), (X0 + i[1], Y0 + i[0], X0 + i[1] + tw, Y0 + i[0] + th))
    return best


def measure(slug):
    """Per-frame build check. Head: the base frame's face (eyes, teeth, third eye) matched on each frame at the
    frame's own teeth, over scale; head width = base face width × scale. Shoulders: silhouette span at
    shoulder-pad height below the face, in head units; a span ending on a window side edge while still inside
    is marked occluded (the frame hides the rest), and spans that run into the arms are not separable from the
    silhouette alone, so the head is the primary measure."""
    cfg, cv = setup(slug)
    L, out = paths(slug)
    n = last_index(cfg) + 1
    m = cfg["measure"]
    hx0, hy0, hx1, hy1 = m["head"]
    (bx0, by0), (bx1, by1) = cv.px(hx0, hy0), cv.px(hx1, hy1)
    frames = [load(out / f"f{k:02d}.png") for k in range(n)]
    t0 = teeth_at(frames[0])
    rows = []
    for k in range(n):
        t = teeth_at(frames[k])
        ncc, s, box = face_scale(frames[0], (bx0, by0, bx1, by1), t0, frames[k], t)
        x0, y0, x1, y1 = box
        shoulder_width.span = None
        w, occ = shoulder_width(frames[k], (x0 + x1) / 2, (y0 + y1) / 2, s, cfg, cv)
        rows.append({"frame": k, "head_width_px": round(m["head_w0"] * s, 1), "head_scale": round(s, 3), "face_ncc": round(ncc, 3),
                     "head_box": [int(x0 + cv.x0), int(y0 + cv.y0), int(x1 + cv.x0), int(y1 + cv.y0)],
                     "shoulder_px": w, "shoulder_occluded": occ,
                     "shoulder_span": shoulder_width.span and [int(v) for v in shoulder_width.span]})
    for i in range(1, n):
        r, p = rows[i], rows[i - 1]
        if r["face_ncc"] >= .3 and p["face_ncc"] >= .3:
            r["head_change"] = round(r["head_width_px"] / p["head_width_px"] - 1, 4)
        if r["shoulder_px"] and p["shoulder_px"] and not (r["shoulder_occluded"] or p["shoulder_occluded"]):
            r["shoulder_change"] = round(r["shoulder_px"] / p["shoulder_px"] - 1, 4)
    (out / "measure.json").write_text(json.dumps(rows, indent=1))
    plot(rows, JOBS / slug / "review" / "climb_r2_build.png")
    overlay(slug, cv, frames, rows)
    for r in rows:
        print({k: v for k, v in r.items() if k not in ("head_box", "shoulder_span")})
    return rows


def overlay(slug, cv, frames, rows, w=220):
    """Where the build check measured: the tracked face box (red) and the shoulder span (orange; white when
    the card frame hides part of it) on every frame."""
    h = round(w * cv.H / cv.W)
    S = Image.new("RGB", (w * len(frames), h), (20, 20, 24))
    bg = np.asarray(_bg_canvas(slug, cv), np.float32)
    for k, fr in enumerate(frames):
        im = Image.fromarray(np.clip(over(bg, fr), 0, 255).astype(np.uint8))
        d = ImageDraw.Draw(im)
        r = rows[k]
        x0, y0, x1, y1 = r["head_box"]
        d.rectangle([x0 - cv.x0, y0 - cv.y0, x1 - cv.x0, y1 - cv.y0], outline=(255, 40, 40), width=8)
        if r.get("shoulder_span"):
            l, rr, y = r["shoulder_span"]
            d.line([l, y, rr, y], fill=(255, 160, 0) if not r["shoulder_occluded"] else (255, 255, 255), width=8)
        S.paste(im.resize((w, h), Image.Resampling.LANCZOS), (k * w, 0))
    S.save(JOBS / slug / "review" / "climb_r2_build_where.jpg", quality=88)


def plot(rows, path, W=1100, H=520):
    """Head width and shoulder width per frame (art px), with the ±5 % band around the base frame."""
    img = Image.new("RGB", (W, H), (250, 250, 247))
    d = ImageDraw.Draw(img)
    L, R, T, B = 70, W - 30, 40, H - 60
    n = len(rows)
    xs = lambda k: L + (R - L) * k / max(1, n - 1)
    series = [("head width", [r["head_width_px"] if r.get("face_ncc", 1) >= .3 else 0 for r in rows], (40, 90, 170), [False] * n),
              ("shoulder width", [r["shoulder_px"] or 0 for r in rows], (200, 110, 30), [r["shoulder_occluded"] for r in rows])]
    for gi, (name, vals, col, occ) in enumerate(series):
        top, bot = T + gi * (B - T) / 2 + 10, T + (gi + 1) * (B - T) / 2 - 10
        base = next(v for v, o in zip(vals, occ) if v and not o)
        lo, hi = base * .75, base * 1.25
        ys = lambda v: bot - (bot - top) * (v - lo) / (hi - lo)
        d.rectangle([L, ys(base * 1.05), R, ys(base * .95)], fill=(232, 236, 226))
        d.line([L, ys(base), R, ys(base)], fill=(190, 190, 190))
        d.text((8, top), name, fill=col)
        d.text((8, top + 14), f"{base:.0f}px ±5%", fill=(120, 120, 120))
        pts = [(xs(k), ys(v)) for k, v in enumerate(vals) if v]
        d.line(pts, fill=col, width=2)
        for k, v in enumerate(vals):
            if v:
                x, y = xs(k), ys(v)
                if occ[k]:
                    d.ellipse([x - 4, y - 4, x + 4, y + 4], outline=col)
                else:
                    d.ellipse([x - 4, y - 4, x + 4, y + 4], fill=col)
    for k in range(n):
        d.text((xs(k) - 6, B + 12), f"{k}", fill=(80, 80, 80))
    d.text((L, H - 24), "frame · hollow: shoulders partly hidden by the card frame · missing head point: face match failed (NCC < 0.3) · band ±5 % of the first clean frame", fill=(110, 110, 110))
    img.save(path)


# ---------------------------------------------------------------- size fix
def radial_shrink(img, c, sc, R):
    """Liquify-style shrink: around centre c (canvas px) everything is scaled by sc, easing back to 1 at radius R,
    so a contact further out (hands on the frame edges, feet) stays where it is. Monotonic for sc ≥ 0.6."""
    a = np.asarray(img, np.float32)
    H, W = a.shape[:2]
    ys, xs = np.mgrid[0:H, 0:W].astype(np.float32)
    dx, dy = xs - c[0], ys - c[1]
    rho = np.hypot(dx, dy)
    u = np.clip(rho / R, 0, 1)
    g = sc + (1 - sc) * u * u * (3 - 2 * u)
    sx, sy = c[0] + dx / g, c[1] + dy / g
    x0, y0 = np.floor(sx).astype(int), np.floor(sy).astype(int)
    fx, fy = sx - x0, sy - y0
    def at(yy, xx):
        ok = (xx >= 0) & (yy >= 0) & (xx < W) & (yy < H)
        v = a[np.clip(yy, 0, H - 1), np.clip(xx, 0, W - 1)]
        return np.where(ok[..., None] if v.ndim == 3 else ok, v, 0)
    if a.ndim == 3:
        w = lambda q: q[..., None]
        out = at(y0, x0) * w((1 - fx) * (1 - fy)) + at(y0, x0 + 1) * w(fx * (1 - fy)) + at(y0 + 1, x0) * w((1 - fx) * fy) + at(y0 + 1, x0 + 1) * w(fx * fy)
    else:
        out = at(y0, x0) * (1 - fx) * (1 - fy) + at(y0, x0 + 1) * fx * (1 - fy) + at(y0 + 1, x0) * (1 - fx) * fy + at(y0 + 1, x0 + 1) * fx * fy
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8), img.mode)


def fix(slug):
    """Bring frames back to the fixed build where the model drew him larger or smaller than his neighbours
    (config climb.rescale: frame → {s, at: [x, y] art px, R: px or null}). With R: a radial shrink around `at`
    (the head) that eases out by R, so hands gripping the frame or planted on the card stay put. Without R:
    a uniform scale about `at` (the feet, for a free-standing pose). Frame and depth get the same warp; the
    originals stay as fKK_unscaled.png / dKK_unscaled.png."""
    cfg, cv = setup(slug)
    L, out = paths(slug)
    for k, spec in cfg.get("rescale", {}).items():
        k = int(k)
        sc, (ax, ay), R = spec["s"], spec["at"], spec.get("R")
        X, Y = cv.px(ax, ay)
        for stem in (f"f{k:02d}", f"d{k:02d}"):
            src = out / f"{stem}_unscaled.png"
            if not src.exists():
                (out / f"{stem}.png").rename(src)
            im = Image.open(src)
            if R:
                im2 = radial_shrink(im, (X, Y), sc, R)
            else:
                im2 = im.transform(im.size, Image.Transform.AFFINE, (1 / sc, 0, X - X / sc, 0, 1 / sc, Y - Y / sc),
                                   Image.Resampling.BICUBIC)
            im2.save(out / f"{stem}.png")
        print(f"fix {k}: ×{sc} at ({ax}, {ay})" + (f" easing out by {R} px" if R else ""))


# ---------------------------------------------------------------- bulk check (stand vs crouch)
def snap_edge(fr, y, x, r=22):
    """Nearest silhouette or ink-outline boundary to x on row y (within ±r px): the transparent edge if there
    is one, else the darkest pixel (the outline between two body parts)."""
    row = fr[y, max(0, x - r):x + r + 1]
    a = row[:, 3]
    x0 = max(0, x - r)
    t = np.nonzero(a < 128)[0]
    if len(t):
        return int(x0 + t[np.argmin(np.abs(t + x0 - x))])
    lum = row[:, 0] * .299 + row[:, 1] * .587 + row[:, 2] * .114
    lum = np.convolve(lum, np.ones(3) / 3, mode="same")
    return int(x0 + np.argmin(lum))


def bulk(slug):
    """Part widths (upper arm, forearm guard, thigh, shin, waist) on the stand vs the crouch, from measuring
    lines in the config (climb.bulk: frame → part → [y, x_left, x_right] canvas px, ends snapped to the
    silhouette or outline). Widths are compared after the head-scale normalisation of the two frames."""
    cfg, cv = setup(slug)
    L, out = paths(slug)
    spec = cfg["bulk"]
    rows = {r["frame"]: r for r in json.loads((out / "measure.json").read_text())}
    res = {}
    for k, parts in spec["lines"].items():
        fr = load(out / f"f{int(k):02d}.png")
        res[k] = {}
        for part, (y, xl, xr) in parts.items():
            l, r = snap_edge(fr, y, xl), snap_edge(fr, y, xr)
            res[k][part] = {"y": y, "l": l, "r": r, "px": r - l}
    a, b = spec["compare"]
    table = []
    ha, hb = rows[int(a)]["head_width_px"], rows[int(b)]["head_width_px"]
    for part in res[a]:
        wa, wb = res[a][part]["px"], res[b][part]["px"]
        table.append({"part": part, "crouch_px": wa, "stand_px": wb, "diff": round(wb / wa - 1, 3),
                      "diff_head_normalised": round((wb / hb) / (wa / ha) - 1, 3)})
    (out / "bulk.json").write_text(json.dumps({"lines": res, "table": table, "head": [ha, hb]}, indent=1))
    # picture: both frames with their measuring lines, and the table
    bg = np.full((cv.H, cv.W, 3), 245, np.float32)
    tiles = []
    for k in (a, b):
        im = Image.fromarray(np.clip(over(bg, load(out / f"f{int(k):02d}.png")), 0, 255).astype(np.uint8))
        d = ImageDraw.Draw(im)
        for part, m in res[k].items():
            d.line([m["l"], m["y"], m["r"], m["y"]], fill=(230, 40, 30), width=7)
            d.text((m["r"] + 10, m["y"] - 10), part, fill=(230, 40, 30))
        x0, y0, x1, y1 = bbox(np.asarray(load(out / f"f{int(k):02d}.png")[..., 3]))
        tiles.append(im.crop((x0, y0, x1, y1)))
    H = 900
    tiles = [t.resize((round(t.width * H / t.height), H)) for t in tiles]
    W = sum(t.width for t in tiles) + 40 + 520
    S = Image.new("RGB", (W, H + 40), (255, 255, 255))
    d = ImageDraw.Draw(S)
    x = 10
    for t, lab in zip(tiles, (f"crouch (frame {a})", f"stand (frame {b})")):
        S.paste(t, (x, 30))
        d.text((x, 8), lab, fill=(0, 0, 0))
        x += t.width + 20
    d.text((x, 30), "part        crouch  stand   diff   diff/head", fill=(0, 0, 0))
    for i, r in enumerate(table):
        ok = abs(r["diff"]) <= .08
        d.text((x, 54 + 22 * i), f"{r['part']:<11} {r['crouch_px']:>5}  {r['stand_px']:>5}  {r['diff'] * 100:+5.1f}%  {r['diff_head_normalised'] * 100:+5.1f}%",
               fill=(20, 120, 40) if ok else (200, 30, 30))
    d.text((x, 54 + 22 * len(table) + 14), f"head width: crouch {ha}px, stand {hb}px", fill=(80, 80, 80))
    d.text((x, 54 + 22 * len(table) + 36), "lines: canvas px; ends snapped to outline", fill=(80, 80, 80))
    S.save(JOBS / slug / "review" / "climb_r3_bulk.jpg", quality=90)
    for r in table:
        print(r)
    return table


# ---------------------------------------------------------------- depth
def bbox(alpha, pad=8):
    ys, xs = np.nonzero(alpha > 8)
    H, W = alpha.shape
    return max(0, xs.min() - pad), max(0, ys.min() - pad), min(W, xs.max() + 1 + pad), min(H, ys.max() + 1 + pad)


DEPTH_SHEET = (
    "This sheet holds {n} separate transparent cutouts of the same armoured giant, each in its own cell of a 4×2 grid. "
    "Convert every cutout into a grayscale depth map of the creature itself: nearest parts to the viewer pure white, "
    "farthest parts dark gray, smooth continuous gradients that follow the 3D volume (rounded limbs, chest, head, "
    "shoulder armour, fists in front of the body brighter than the chest behind them). Treat each cell on its own. "
    "Everything outside the creatures is pure black. Identical canvas, cell layout, positions, scale and silhouettes. "
    "No outlines, no texture, no shading from lighting, no text."
)
CELL_W, CELL_H, COLS, ROWS = 600, 800, 4, 2      # 2400×1600 = 3:2, no padding


def depth(slug, ks, client=None, dry=False):
    """Depth for up to 8 frames in ONE NB3 call: the cut-outs go into a 4×2 sheet, the sheet's depth is cut back
    into per-frame maps (depth is smooth, so the sheet's lower resolution is enough; it is upsampled and blurred)."""
    _, cv = setup(slug)
    L, out = paths(slug)
    sheet = Image.new("RGBA", (CELL_W * COLS, CELL_H * ROWS), (0, 0, 0, 0))
    place = []
    for i, k in enumerate(ks):
        fr = load(out / f"f{k:02d}.png")
        x0, y0, x1, y1 = bbox(fr[..., 3])
        crop = Image.fromarray(fr[y0:y1, x0:x1].astype(np.uint8), "RGBA")
        sc = min((CELL_W - 30) / crop.width, (CELL_H - 30) / crop.height)
        small = crop.resize((round(crop.width * sc), round(crop.height * sc)), Image.Resampling.LANCZOS)
        cx, cy = (i % COLS) * CELL_W + (CELL_W - small.width) // 2, (i // COLS) * CELL_H + (CELL_H - small.height) // 2
        sheet.paste(small, (cx, cy))
        place.append((k, (x0, y0, x1, y1), (cx, cy, small.width, small.height)))
    tag = "-".join(str(k) for k in ks)
    sheet.save(out / f"dsheet_in_{tag}.png")
    if dry:
        print(f"depth sheet {tag}: {len(ks)} cells")
        return
    raw = nb3_client(client).generate("depth", sheet, JOBS / slug, prompt=DEPTH_SHEET.format(n=len(ks)),
                                      label=f"climb_r2_depth:{tag}").convert("L").resize(sheet.size, Image.Resampling.BILINEAR)
    raw.save(out / f"dsheet_{tag}.png")
    for k, (x0, y0, x1, y1), (cx, cy, w, h) in place:
        d = raw.crop((cx, cy, cx + w, cy + h)).resize((x1 - x0, y1 - y0), Image.Resampling.BICUBIC)
        full = Image.new("L", (cv.W, cv.H), 0)
        full.paste(d, (x0, y0))
        full.save(out / f"d{k:02d}.png")
    print(f"depth sheet {tag}: done")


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


def extend_behind(fr, cv, px):
    """Body cut by the window edge continues behind the card: the last rows/columns inside the window are
    stretched outward by px (alpha fading out), on canvas pixels the frame covers and the figure does not.
    Returns the extended frame and the mask of added pixels (they get z behind the card face, so they show only
    when the card turns and the line of sight passes the window edge; no straight cut line)."""
    out = fr.copy()
    add = np.zeros(fr.shape[:2], bool)
    (wx0, wy0), (wx1, wy1) = cv.px(0, 0), cv.px(cv.aw, cv.ah)
    free = fr[..., 3] < 128
    for t in range(1, px + 1):
        fade = (1 - t / (px + 1)) ** 1.5
        # bottom
        y = wy1 - 1 + t
        if y < cv.H:
            src = fr[wy1 - 1, wx0:wx1]
            m = (src[:, 3] > 128) & free[y, wx0:wx1]
            out[y, wx0:wx1][m] = np.concatenate([src[m, :3], src[m, 3:] * fade], 1)
            add[y, wx0:wx1] |= m
        # left / right
        for xe, x in ((wx0, wx0 - t), (wx1 - 1, wx1 - 1 + t)):
            if 0 <= x < cv.W:
                src = fr[wy0:wy1, xe]
                m = (src[:, 3] > 128) & free[wy0:wy1, x]
                out[wy0:wy1, x][m] = np.concatenate([src[m, :3], src[m, 3:] * fade], 1)
                add[wy0:wy1, x] |= m
    return out, add


def split_front(dn, a, cfg, head=None):
    """Front layer = what stands out of the body's local surface in the depth map: arms, fists and shoulder
    pads in front of the torso, a raised knee. The head, face and chest column (head: centre x, y and head
    width, canvas px) always stay on the body layer. The rest is the body layer."""
    sp = cfg["layers"]
    m = (a > .5).astype(np.float32)
    local = blur(dn * m, sp["radius"]) / np.maximum(blur(m, sp["radius"]), 1e-3)
    f = (dn - local > sp["thresh"]) & (a > .5)
    if head:
        hx, hy, hw = head
        ys, xs = np.mgrid[0:a.shape[0], 0:a.shape[1]]
        f &= ~((np.abs(xs - hx) < sp["column"] * hw) & (ys > hy - 2 * hw) & (ys < hy + sp["column_down"] * hw))
    s = 4
    small = np.asarray(Image.fromarray(f.astype(np.uint8) * 255).resize((f.shape[1] // s, f.shape[0] // s), Image.Resampling.BOX)) > 100
    keep = components(small, sp["min_area"] // (s * s))
    keep = np.asarray(Image.fromarray(keep.astype(np.uint8) * 255).resize((f.shape[1], f.shape[0]), Image.Resampling.BILINEAR), np.float32) / 255
    fm = np.clip((blur(keep, 3) - .25) * 2.5, 0, 1) * (a > .02)
    return fm


def inpaint(v, known, r=(4, 10, 24, 60)):
    """Fill unknown pixels of v (H×W or H×W×C) from known neighbours, coarse to fine normalised blurs."""
    k = known.astype(np.float32)
    out = v.copy()
    fill = np.zeros_like(v)
    have = np.zeros(known.shape, np.float32)
    for rr in r:
        kk = k[..., None] if v.ndim == 3 else k
        num, den = blur(v * kk, rr), blur(k, rr)
        est = num / np.maximum(den, 1e-4)[..., None] if v.ndim == 3 else num / np.maximum(den, 1e-4)
        take = (den > .02) & (have < .5)
        fill = np.where(take[..., None] if v.ndim == 3 else take, est, fill)
        have = np.maximum(have, take)
    return np.where(known[..., None] if v.ndim == 3 else known, out, fill)


def save_layer(rgba, z, zr, alpha_tex, x0, y0, x1, y1, base, scale, ktx):
    """Crop (padded so the texture is a multiple of 4 px after scaling), RGBA PNG + optional KTX2 (UASTC), and
    the z/alpha map (R,G = 16-bit z in [zmin, zmax], B = alpha) at full res for the mesh."""
    w, h = x1 - x0, y1 - y0
    tw, th = max(4, round(w * scale / 4) * 4), max(4, round(h * scale / 4) * 4)
    crop = Image.fromarray(np.clip(rgba[y0:y1, x0:x1], 0, 255).astype(np.uint8), "RGBA")
    crop.resize((tw, th), Image.Resampling.LANCZOS).save(f"{base}.png")
    if ktx:
        # compressed textures are uploaded as they are (the PNG path is premultiplied by Pixi on upload), so the
        # KTX2 holds premultiplied colour: transparent texels must not add colour along the edges
        import subprocess
        pm = np.asarray(Image.open(f"{base}.png"), np.float32)
        pm[..., :3] *= pm[..., 3:] / 255
        Image.fromarray(np.clip(pm + .5, 0, 255).astype(np.uint8), "RGBA").save(f"{base}_pm.png")
        subprocess.run(["basisu", "-ktx2", "-uastc", "-uastc_level", "1", "-file", f"{base}_pm.png", "-output_file", f"{base}.ktx2"],
                       check=True, capture_output=True)
    zc = z[y0:y1, x0:x1]
    zmin, zmax = zr
    v = np.round((zc - zmin) / max(zmax - zmin, 1e-6) * 65535).astype(np.uint32)
    enc = np.dstack([(v >> 8) & 255, v & 255, np.clip(alpha_tex[y0:y1, x0:x1], 0, 255).astype(np.uint32)]).astype(np.uint8)
    Image.fromarray(enc, "RGB").save(f"{base}_z.png")
    return [tw, th]


def export(slug, ktx=True):
    cfg, cv = setup(slug)
    L, out = paths(slug)
    n = last_index(cfg) + 1
    frames = [load(out / f"f{k:02d}.png") for k in range(n)]
    # depth: frame 0 (base, same silhouette as the print) uses the monster's own map
    d0 = np.zeros((cv.H, cv.W), np.float32)
    ox, oy = cv.px(0, 0)
    d0[oy:oy + cv.ah, ox:ox + cv.aw] = np.asarray(Image.open(L / "depth.png").convert("L"), np.float32)
    deps = []
    for k in range(n):
        a = frames[k][..., 3] / 255
        p = out / f"d{k:02d}.png"
        d = d0 if k == 0 else np.asarray(Image.open(p).convert("L"), np.float32)
        deps.append(norm_depth(blur(d, 4), a))
    # time smoothing: quantile curves blended [1 2 1] over neighbours, applied per frame
    q = np.linspace(0, 1, 65)
    qs = [np.quantile(dd[f[..., 3] > 128], q) for dd, f in zip(deps, frames)]
    smooth = []
    for k in range(n):
        tgt = (qs[max(0, k - 1)] + 2 * qs[k] + qs[min(n - 1, k + 1)]) / 4
        src = np.maximum.accumulate(qs[k] + np.arange(65) * 1e-5)
        smooth.append(np.interp(deps[k], src, tgt))
    sd, Y = edge_dist(cv)
    scale = cfg.get("tex_scale", 1)
    meta = {"slug": slug, "fps": cfg.get("fps", 12), "canvas": [cv.x0, cv.y0, cv.x1, cv.y1], "frames": [],
            "timeline": cfg["timeline"], "fade_in": cfg.get("fade_in", 0), "pant": cfg.get("pant"),
            "material": cfg.get("material", {}), "fx": cfg.get("fx", []), "idle": cfg.get("idle", {}), "ktx2": ktx}
    sheet_d, sheet_n, sheet_f = [], [], []
    rows = json.loads((out / "measure.json").read_text())
    gap = cfg["layers"]["gap"]
    tuck = cfg.get("edge_z", -.05)
    for k in range(n):
        fr, add = extend_behind(frames[k], cv, cfg.get("below_px", 70))
        a = fr[..., 3] / 255
        z = z_field(smooth[k], a, Y, sd, cfg["z"][k], cfg)
        z = np.where(add, tuck - .12 * np.clip(-sd / cfg.get("below_px", 70), 0, 1), z)
        hb = rows[k]["head_box"]
        head = ((hb[0] + hb[2]) / 2 - cv.x0, (hb[1] + hb[3]) / 2 - cv.y0, rows[k]["head_width_px"])
        fm = split_front(smooth[k], frames[k][..., 3] / 255, cfg, head) * ~add
        m = (a > .03).astype(np.float32)
        spread = lambda zz, r: blur(zz * m, r) / np.maximum(blur(m, r), 1e-3)
        z = np.where(a > .03, spread(z, 2), spread(z, 6))
        z = np.where((sd < 0) & ~add, np.maximum(z, cfg.get("front_eps", .03)), z)
        # body layer: under the front parts, colour and z continue the surrounding body (no rubber sheet)
        back_known = fm < .05
        body_here = blur((back_known & (a > .5)).astype(np.float32), 14) > .5          # torso continues under the arm
        back = fr.copy()
        back[..., :3] = inpaint(fr[..., :3], back_known & (a > .5))
        back[..., 3] = np.where(back_known, fr[..., 3], np.where(body_here, 255, 0))
        zb = inpaint(z, back_known & (a > .03))
        front = fr.copy()
        front[..., 3] = fr[..., 3] * fm
        zf = np.maximum(z, zb + gap)
        layers = {}
        for name, rgba, zz in (("body", back, zb), ("front", front, zf)):
            al = rgba[..., 3]
            if (al > 128).sum() < 400:
                continue
            x0, y0, x1, y1 = bbox(al)
            zc = zz[y0:y1, x0:x1]
            zr = (float(zc.min()), float(zc.max()))
            base = out / f"frame_{k:02d}_{name}"
            tex = save_layer(rgba, zz, zr, al, x0, y0, x1, y1, base, scale, ktx)
            layers[name] = {"box": [int(x0 + cv.x0), int(y0 + cv.y0), int(x1 + cv.x0), int(y1 + cv.y0)],
                            "z": [round(zr[0], 5), round(zr[1], 5)], "tex": tex}
        meta["frames"].append(layers)
        dv = np.clip((z - -.4) / 1.2, 0, 1) * 255 * (a > .03)
        dv = np.dstack([dv, dv * (1 - fm * .5), dv * (1 - fm)])       # front layer tinted
        sheet_d.append(dv)
        sheet_n.append(np.repeat((smooth[k] * 255 * (a > .03))[..., None], 3, -1))
        sheet_f.append(fr)
        print(f"export {k}: " + ", ".join(f"{nm} {v['tex'][0]}×{v['tex'][1]}" for nm, v in layers.items()))
    # the printed card at rest (the climb fades from it)
    orig = load(out / "f00o.png")
    x0, y0, x1, y1 = bbox(orig[..., 3])
    zo = z_field(np.full((cv.H, cv.W), .5, np.float32), orig[..., 3] / 255, Y, sd, cfg["z"][0], cfg)
    d0n = norm_depth(blur(d0, 4), orig[..., 3] / 255)
    zo = z_field(d0n, orig[..., 3] / 255, Y, sd, cfg["z"][0], cfg)
    zc = zo[y0:y1, x0:x1]
    zr = (float(zc.min()), float(zc.max()))
    tex = save_layer(orig, zo, zr, orig[..., 3], x0, y0, x1, y1, out / "frame_orig", 1, ktx)
    meta["orig"] = {"box": [int(x0 + cv.x0), int(y0 + cv.y0), int(x1 + cv.x0), int(y1 + cv.y0)], "z": [round(zr[0], 5), round(zr[1], 5)], "tex": tex}
    (out / "climb.json").write_text(json.dumps(meta, indent=1))
    sheet(slug, cv, sheet_f, sheet_n, sheet_d)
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
    S.save(JOBS / slug / "review/climb_r2_frames.jpg", quality=90)


def _bg_canvas(slug, cv):
    """The card (frame and text from source.png) with the background plate in the window, on dark."""
    c = Image.new("RGB", (cv.W, cv.H), (22, 22, 28))
    c.paste(Image.open(JOBS / slug / "source.png").convert("RGB"), cv.px(*cv.card[:2]))
    c.paste(Image.open(JOBS / slug / "layers/background.png").convert("RGB"), cv.px(0, 0))
    return c


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("stage", choices=("prep", "sheet", "base", "gen", "matte", "depth", "measure", "fix", "bulk", "export"))
    ap.add_argument("slug")
    ap.add_argument("frames", nargs="?", help="frame numbers: 3 or 1-5 or 1,4,7")
    ap.add_argument("--dry", action="store_true", help="no NB3 call")
    ap.add_argument("--bridge", help="gen as an in-between of frames A,B (image 1 = frame A)")
    ap.add_argument("--bulk", help="r3 gen: BULK,PREV frame numbers (body bulk reference, previous frame)")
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
    elif args.stage == "sheet":
        sheet_ref(args.slug, dry=args.dry)
    elif args.stage == "base":
        base(args.slug, dry=args.dry)
    elif args.stage == "measure":
        measure(args.slug)
    elif args.stage == "fix":
        fix(args.slug)
    elif args.stage == "bulk":
        bulk(args.slug)
    elif args.stage == "depth":
        depth(args.slug, ks, dry=args.dry)
    elif args.stage == "export":
        export(args.slug)
    else:
        for k in ks:
            {"gen": lambda: bridge(args.slug, k, *map(int, args.bridge.split(",")), dry=args.dry) if args.bridge
                    else gen_bulk(args.slug, k, *map(int, args.bulk.split(",")), dry=args.dry) if args.bulk
                    else gen(args.slug, k, dry=args.dry), "matte": lambda: do_matte(args.slug, k),
             }[args.stage]()


if __name__ == "__main__":
    main()
