"""Split a pop-out monster into depth planes for the PixiJS 3D experiment (viewer/pixi3d/).

Inputs (existing layers, art-window pixel space): layers/parts/body.png (wings removed and inpainted),
layers/parts/wing_*.png, layers/depth.png (bright = near), layers/background.png, layers/ui.png, layers/fx.png.

Output: layers/pixi3d/ (generated, never committed):
  <id>.png          RGBA crop of one plane (body pixels × feathered region mask)
  <id>_n.png        tangent-space normal map (glTF convention, green = up in the image) from depth + luminance
  <id>_d.png        smoothed depth for the plane's vertices (L, same crop)
  layers.json       crop boxes, plane order and the eye mask box
  face.png          card face: ui.png with the art window cut out (alpha 0)
  bg_n.png          normal map of the background

Region polygons are per card (cards/pixi3d/<slug>.json). Front planes (head, arm) overlap the torso by a feather band;
the tail plane extends under the hips. So when a plane moves, the joint is still covered by real pixels.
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

# Per card: cards/pixi3d/<slug>.json → "planes" (planes that are not rig segments, e.g. wings from parts/) and
# "eye". Polygons in art-window pixels; "under" is the band a plane keeps under the plane in front of it.
# PLANES here overrides the file (tests).
PLANES = {}
FEATHER = 10      # px, soft edge of a region cut
UNDER = 60        # px a plane behind the torso keeps under it
OVERLAP = 100     # px the torso keeps under a front plane (min-filter size: ~half of it is the radius); wide enough that
                  # the torso stays opaque until the front plane's feathered edge is, or the joint shows through


def order_of(planes, pid):
    return [p["id"] for p in planes].index(pid)


def dilate(mask, px):
    """Grow a mask by ~px/2 (blur + low threshold: a large MaxFilter is far too slow at this size)."""
    m = blur((mask > .5).astype(np.float32), px / 4) > .02
    return blur(m.astype(np.float32), FEATHER)


def poly_mask(size, poly, blur=0):
    m = Image.new("L", size, 0)
    ImageDraw.Draw(m).polygon(poly, fill=255)
    if blur:
        m = m.filter(ImageFilter.GaussianBlur(blur))
    return np.asarray(m, np.float32) / 255


def erode(mask, px):
    """Shrink a soft mask by roughly px (min filter on the thresholded mask, then soften)."""
    m = blur((mask > .5).astype(np.float32), px / 4) > .98      # ~px/2 in (blur + high threshold; MinFilter is slow)
    return blur(m.astype(np.float32), FEATHER)


def opened(a, px):
    m = Image.fromarray((a > .5).astype(np.uint8) * 255)
    m = m.filter(ImageFilter.MinFilter(px)).filter(ImageFilter.MaxFilter(px + 2)).filter(ImageFilter.GaussianBlur(1))
    return np.asarray(m, np.float32) / 255


def blur(a, r):
    im = Image.fromarray(np.clip(a * 255, 0, 255).astype(np.uint8))
    return np.asarray(im.filter(ImageFilter.GaussianBlur(r)), np.float32) / 255


def fill_out(depth, alpha, r=24):
    """Extend depth outward past the silhouette so edge vertices don't fall to the background depth."""
    w = blur(alpha, r)
    d = blur(depth * alpha, r)
    out = np.where(alpha > .5, depth, d / np.maximum(w, 1e-3))
    return np.clip(out, 0, 1)


def normal_map(height, strength):
    """height: float [0,1] image (y down). Returns uint8 RGB, glTF convention (+Y = up in the image)."""
    gx = np.zeros_like(height)
    gy = np.zeros_like(height)
    gx[:, 1:-1] = (height[:, 2:] - height[:, :-2]) * .5
    gy[1:-1, :] = (height[2:, :] - height[:-2, :]) * .5
    n = np.stack([-gx * strength, gy * strength, np.ones_like(height)], -1)   # gy: image y down → flip
    n /= np.linalg.norm(n, axis=-1, keepdims=True)
    return ((n * .5 + .5) * 255).astype(np.uint8)


def luminance(rgb):
    return (rgb[..., 0] * .299 + rgb[..., 1] * .587 + rgb[..., 2] * .114) / 255


def plane_height(rgba, depth):
    """Coarse form from the depth map + fine scale detail from the paint (high-passed luminance)."""
    lum = luminance(rgba[..., :3].astype(np.float32))
    detail = lum - blur(lum, 6)
    return blur(depth, 3) * 1.0 + detail * .55


def bbox(alpha, pad=8):
    ys, xs = np.nonzero(alpha > 2 / 255)
    h, w = alpha.shape
    return [max(0, xs.min() - pad), max(0, ys.min() - pad), min(w, xs.max() + 1 + pad), min(h, ys.max() + 1 + pad)]


def summon_overlays(L, order, rig_dir):
    """<layer>_u for every rig layer: the summoned look (pipeline/summon_look.py) cut with the layer's own alpha.
    Where the layer shows at rest, the pixels of full_summon.png; where it is hidden under a layer in front (caps,
    painted continuations), the layer's own pixels through the same unify post-process. The viewer draws each
    overlay on its layer's surface and fades it in as the body leaves the card."""
    path = L / "summon" / "full_summon.png"
    if not path.exists():
        return {}
    from pipeline.summon_look import unify_layer
    summon = np.asarray(Image.open(path).convert("RGBA"), np.float32)
    imgs = {lid: np.asarray(Image.open(rig_dir / f"{lid}.png").convert("RGBA"), np.float32) for lid in order}
    front = np.zeros(summon.shape[:2], np.float32)
    shown = {}
    for lid in reversed(order):
        a = imgs[lid][..., 3] / 255
        shown[lid] = a * (1 - front) > .5
        front = front + a * (1 - front)
    out = {}
    for lid in order:
        img = imgs[lid]
        hidden = (img[..., 3] > 0) & ~shown[lid]
        u = unify_layer(L, img, hidden) if hidden.any() else img.copy()
        u[shown[lid], :3] = summon[shown[lid], :3]
        u[..., 3] = img[..., 3]
        out[f"{lid}_u"] = u
    return out


def build(slug, out_dir=None, use_full=True, use_rig=True):
    job = JOBS / slug
    L = job / "layers"
    out = Path(out_dir) if out_dir else L / "pixi3d"
    out.mkdir(parents=True, exist_ok=True)
    card = json.loads((job / "card.json").read_text(encoding="utf-8"))
    art_depth = np.asarray(Image.open(L / "depth.png").convert("L"), np.float32) / 255
    art_size = art_depth.shape[::-1]
    # full-character space (pipeline/full_character.py) when it exists: the art window sits at `offset` inside it
    full = (L / "full" / "full.json")
    fmeta = json.loads(full.read_text(encoding="utf-8")) if full.exists() and use_full else None
    size = tuple(fmeta["canvas"]) if fmeta else art_size
    ox, oy = fmeta["window_offset"] if fmeta else (0, 0)
    win = np.zeros(size[::-1], np.float32)
    win[oy:oy + art_size[1], ox:ox + art_size[0]] = 1
    depth = np.zeros(size[::-1], np.float32)
    depth[oy:oy + art_size[1], ox:ox + art_size[0]] = art_depth
    full_img = None
    if fmeta:
        full_img = np.asarray(Image.open(L / "full" / "full.png").convert("RGBA"), np.float32)

    def place(path):
        im = np.zeros(size[::-1] + (4,), np.float32)
        im[oy:oy + art_size[1], ox:ox + art_size[0]] = np.asarray(Image.open(path).convert("RGBA"), np.float32)
        return im

    def shift(poly):
        return [(x + ox, y + oy) for x, y in poly]

    cfg = rig_config.load(slug)
    planes = PLANES.get(slug) or cfg.get("planes") or []
    # riggable segments (pipeline/rig_parts.py): body layers come ready-made, cut and capped; wings stay as below
    rig_dir = L / "rig"
    rig = None
    if use_rig and fmeta and (rig_dir / "rig.json").exists():
        from pipeline.rig_parts import SPECS as RIG_SPECS
        rig = RIG_SPECS.get(slug) or cfg.get("rig")
    body_outside = None
    if rig:
        planes = [p for p in planes if p.get("extend")] + [{"id": lid, "rig": True} for lid in rig["order"]]
        if cfg.get("summon_look"):
            for oid, im in summon_overlays(L, rig["order"], rig_dir).items():
                planes.append({"id": oid, "rig": True, "img": im})
        if rig.get("body_outside"):
            m = Image.new("L", size, 0)
            ImageDraw.Draw(m).polygon(shift(rig["body_outside"]), fill=255)
            body_outside = np.asarray(m) > 127
    masks = {p["id"]: poly_mask(size, shift(p["poly"]), FEATHER) for p in planes if "poly" in p}
    eye_cfg = cfg.get("eye") or {"detect": "magenta", "plane": "neck"}
    eye_plane = eye_cfg.get("plane", "neck")
    if rig and eye_plane in rig["layers"] and "poly" in rig["layers"][eye_plane]:
        masks[eye_plane] = poly_mask(size, shift(rig["layers"][eye_plane]["poly"]), 0)
    unders = {p["id"]: poly_mask(size, shift(p["under"]), FEATHER) for p in planes if "under" in p}
    # a plane behind the torso keeps a band under it (the torso cuts it exactly), so their feathered edges don't
    # both thin out at the joint and let the background through
    for p in planes:
        if "poly" in p and p["id"] not in unders and order_of(planes, p["id"]) < order_of(planes, "torso"):
            unders[p["id"]] = dilate(masks[p["id"]], UNDER)
    order = [p["id"] for p in planes]
    meta = {"slug": slug, "art": list(art_size), "space": list(size), "offset": [ox, oy], "planes": []}
    for p in planes:
        if "img" in p:
            img = p["img"]
        elif p.get("rig"):
            img = np.asarray(Image.open(rig_dir / f"{p['id']}.png").convert("RGBA"), np.float32)
        else:
            img = place(L / p["src"])
        if full_img is not None and p.get("extend"):
            # generated wing beyond the window: the outpaint outside the window on this side of the body
            side = np.zeros(size[::-1], bool)
            cx = ox + art_size[0] // 2
            if p["extend"] == "left":
                side[:, :cx] = True
            else:
                side[:, cx:] = True
            take = side & (win < .5) & (full_img[..., 3] > 40)
            if body_outside is not None:
                take &= ~body_outside               # the outpainted tail and hind foot belong to the body layers
            img[take] = full_img[take]
        a = img[..., 3] / 255
        if p.get("rig"):
            pass                                    # already cleaned and cut exactly (rest composite = source)
        else:
            a = np.clip((a - .35) / .3, 0, 1)                 # drop faint sketch remnants of removed parts
            a = np.minimum(a, opened(a, 5))                     # and thin stray strokes
        if p.get("rig"):
            pass
        elif "poly" in p:
            a = a * (unders.get(p["id"], masks[p["id"]]))
        elif p.get("rest"):
            idx = order.index(p["id"])
            outside = (a < .5).astype(np.float32)      # erosion should only eat into the body, not from the silhouette
            for q in planes:
                if "poly" not in q:
                    continue
                behind = order.index(q["id"]) < idx
                # planes behind: torso hides their extension, so cut exactly; planes in front: keep an overlap
                a = a * (1 - (masks[q["id"]] if behind else erode(np.maximum(masks[q["id"]], outside), OVERLAP)))
        rgba = img.copy()
        rgba[..., 3] = a * 255
        box = bbox(a)
        x0, y0, x1, y1 = box
        crop = rgba[y0:y1, x0:x1]
        sel = (a > .5) & (win > .5)
        mean = float(depth[sel].mean()) if sel.any() else .5
        # outside the window: continue the depth from just inside the cut, fading to the plane's mean
        inner = ((win > .5) & (a > .5)).astype(np.float32)
        wsum = blur(inner, 40)
        cont = blur(depth * inner, 40) / np.maximum(wsum, 1e-4)
        k = np.clip(wsum * 6, 0, 1)
        dfull = np.where(win > .5, depth, cont * k + mean * (1 - k))
        dcrop = fill_out(dfull[y0:y1, x0:x1], (a * (np.where(win > .5, 1, 0) + (win < .5)))[y0:y1, x0:x1])
        Image.fromarray(crop.astype(np.uint8), "RGBA").save(out / f"{p['id']}.png", optimize=True)
        Image.fromarray(normal_map(plane_height(crop, dcrop), 26.0)).save(out / f"{p['id']}_n.png", optimize=True)
        Image.fromarray((blur(dcrop, 6) * 255).astype(np.uint8)).save(out / f"{p['id']}_d.png")
        meta["planes"].append({"id": p["id"], "box": [int(v) for v in box], "depth_mean": round(mean, 4)})
    # eye: a glow spot used as an emissive mask (bloom): fixed in the config, or the magenta glint (Blue-Eyes)
    mon = np.asarray(Image.open(L / "monster.png").convert("RGB"), np.float32)
    if "at" in eye_cfg:
        ex, ey, er = eye_cfg["at"]
        meta["eye"] = [int(ex) + ox, int(ey) + oy, int(er)]
        eye = np.zeros(1, bool)
    else:
        neck = masks[eye_plane][oy:oy + art_size[1], ox:ox + art_size[0]] if eye_plane in masks else 1
        eye = (mon[..., 0] - mon[..., 1] > 45) & (mon[..., 2] - mon[..., 1] > 45) & (neck > .5)
    if eye.any():
        ys, xs = np.nonzero(eye)
        cx, cy = np.median(xs), np.median(ys)
        r = np.hypot(xs - cx, ys - cy)
        meta["eye"] = [int(cx) + ox, int(cy) + oy, int(min(24, np.percentile(r, 80) + 6))]
    # card face with the art window cut out
    # the detected window's ui (pipeline/rewindow.py) when present: hole at the inner edge of the bevel
    win_ui = L / "window" / "ui.png"
    ui = Image.open(win_ui if card.get("window_box") and win_ui.exists() else L / "ui.png").convert("RGBA")
    ax, ay, aw, ah = card["art_rect"]
    face = np.asarray(ui).copy()
    face[ay:ay + ah, ax:ax + aw, 3] = 0
    Image.fromarray(face, "RGBA").save(out / "face.png", optimize=True)
    if card.get("window_box"):            # the art_rect cut, for before/after reviews (?window=0)
        old = np.asarray(Image.open(L / "ui.png").convert("RGBA")).copy()
        old[ay:ay + ah, ax:ax + aw, 3] = 0
        Image.fromarray(old, "RGBA").save(out / "face_artrect.png", optimize=True)
    # background plate: the detected window's (pipeline/rewindow.py: layers/window/) when present, else art_rect's
    WL = L / "window" if card.get("window_box") and (L / "window" / "background.png").exists() else L
    bg_img = Image.open(WL / "background.png").convert("RGB")
    bg = np.asarray(bg_img, np.float32)
    bgd = np.asarray(Image.open(WL / "bg_depth.png").convert("L"), np.float32) / 255
    Image.fromarray(normal_map(blur(bgd, 4) + (luminance(bg) - blur(luminance(bg), 5)) * .3, 14.0)).save(out / "bg_n.png")
    bg_img.save(out / "bg.png")
    if WL is not L:
        meta["window"] = card["window"]            # sub-pixel hole, source px [l, t, r, b]
        meta["bg_box"] = card["window_box"]        # pixel box of bg.png, source px
    meta["art_rect"] = card["art_rect"]
    meta["card"] = [card["width"], card["height"]]
    (out / "layers.json").write_text(json.dumps(meta, indent=1), encoding="utf-8")
    return meta


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("slug", nargs="?", default="blue-eyes-white-dragon")
    ap.add_argument("--out")
    args = ap.parse_args()
    print(json.dumps(build(args.slug, args.out), indent=1))


if __name__ == "__main__":
    main()
