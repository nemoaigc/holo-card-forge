"""Outpaint a window-cropped monster into the complete character (NB3), keeping every visible original pixel.

Input:  cards/jobs/<slug>/layers/monster.png (art-window space, cut by the window edges).
Output: cards/jobs/<slug>/layers/full/ (generated, never committed)
  variant_<k>.png   raw NB3 outpaints on the enlarged canvas
  full.png          chosen variant; inside the art window the original pixels exactly, outside colour-corrected at the cut
  provenance.png    R = kept original, G = generated, B = generated pixels tinted by the seam correction
  full.json         canvas size, window offset, per-variant scores, seam MAE, chosen variant

Scoring per variant (lower is better): colour MAE of the generation against the original inside the original's
opaque area (did NB3 keep scale/pose/colours?) + silhouette disagreement inside the art window (did it add or drop
body where the window shows something else?). The paste-back makes the window area exact either way; the score
picks the variant whose new body parts continue the original most faithfully.
"""
import argparse
import json
from pathlib import Path
import sys

import numpy as np
from PIL import Image, ImageFilter

if not __package__:
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from pipeline.common import CARDS
from pipeline.nb3 import Client, NB3Error, settings
from pipeline import rig_config

JOBS = CARDS / "jobs"

# Defaults; each card sets its own in cards/pixi3d/<slug>.json → "full" (scale, offset, prompt, variants).
# canvas = SCALE × art size; the art window sits at OFFSET (fraction of the canvas)
SCALE = 2.2
OFFSET = (.27, .31)
SEAM = 14          # px feather where original pixels meet generated ones
MIRROR_PX = 8      # px outside the cut that fade from the mirrored original (halftone continuity)
CORR_MAX = 24      # max colour correction per channel (larger steps are drawing differences, not tone drift)

PROMPT = (
    "This is a monster from a Yu-Gi-Oh! card artwork, cut out on a transparent background. The painting was cropped "
    "by the card's art window: body parts end in straight cut lines. Outpaint the creature so the whole body is "
    "complete. Continue the existing anatomy exactly: same proportions, perspective, scale, painting style, line art, "
    "colours and lighting. Keep every existing pixel unchanged in the exact same position; do not redraw, restyle, "
    "move, rescale or re-centre it. Transparent background, no scenery, no shadow, no frame.{variant}"
)
VARIANTS = [""]


def settings_for(slug):
    """(scale, offset, prompt, variants) for a card, from its rig config with the defaults above."""
    c = rig_config.section(slug, "full") or {}
    return (c.get("scale", SCALE), tuple(c.get("offset", OFFSET)), c.get("prompt", PROMPT), c.get("variants", VARIANTS))


def canvas_geometry(art_size, scale=SCALE, offset=OFFSET):
    aw, ah = art_size
    W, H = round(aw * scale), round(ah * scale)
    return (W, H), (round(W * offset[0]), round(H * offset[1]))


def place(monster, size, offset):
    canvas = Image.new("RGBA", size, (0, 0, 0, 0))
    canvas.paste(monster, offset)
    return canvas


def blur(a, r):
    im = Image.fromarray(np.clip(a * 255, 0, 255).astype(np.uint8))
    return np.asarray(im.filter(ImageFilter.GaussianBlur(r)), np.float32) / 255


def erode(a, px):
    im = Image.fromarray((a > .5).astype(np.uint8) * 255).filter(ImageFilter.MinFilter(2 * (px // 2) + 1))
    return np.asarray(im, np.float32) / 255


def score(gen, orig, win):
    """gen, orig: float RGBA arrays on the canvas; win: art-window mask on the canvas."""
    oa, ga = orig[..., 3] / 255, gen[..., 3] / 255
    inner = erode(oa, 9) > .5
    color = float(np.abs(gen[..., :3][inner] - orig[..., :3][inner]).mean()) if inner.any() else 255.
    sil = float(np.abs((ga > .5).astype(np.float32) - (oa > .5))[win > .5].mean())
    outside = float((ga[win < .5] > .5).mean())     # how much new body there is (0 = nothing outpainted)
    return {"color_mae": round(color, 2), "silhouette_diff": round(sil, 4), "new_area": round(outside, 4),
            "score": round(color / 255 + sil * 4 + (1 if outside < .01 else 0), 4)}


def spread(values, mask, r):
    """Fill values (H×W×C) outward from mask by normalised blur (cheap membrane interpolation)."""
    w = blur(mask, r)
    out = np.stack([blur(values[..., c] * mask / 255, r) * 255 for c in range(values.shape[-1])], -1)
    return out / np.maximum(w, 1e-4)[..., None]


def edge_pairs(win):
    """Pixel pairs straddling the window border: (inside index, outside index) for each side."""
    ys, xs = np.nonzero(win)
    y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max()
    H, W = win.shape
    pairs = []
    if x0 > 0:
        pairs.append(((slice(y0, y1 + 1), x0), (slice(y0, y1 + 1), x0 - 1)))
    if x1 < W - 1:
        pairs.append(((slice(y0, y1 + 1), x1), (slice(y0, y1 + 1), x1 + 1)))
    if y0 > 0:
        pairs.append(((y0, slice(x0, x1 + 1)), (y0 - 1, slice(x0, x1 + 1))))
    if y1 < H - 1:
        pairs.append(((y1, slice(x0, x1 + 1)), (y1 + 1, slice(x0, x1 + 1))))
    return pairs


def seam_mae(img, win):
    """Mean |RGB| step across the window border where both sides are opaque."""
    d = []
    for i, o in edge_pairs(win):
        a, b = img[i], img[o]
        ok = (a[..., 3] > 200) & (b[..., 3] > 200)
        if ok.any():
            d.append(np.abs(a[ok][:, :3] - b[ok][:, :3]).mean(-1))
    return round(float(np.concatenate(d).mean()), 2) if d else 0.


def window_distance(win):
    """Euclidean distance (px) from the art-window rectangle, 0 inside. Straight edges, no blurred-corner ghost."""
    ys, xs = np.nonzero(win > .5)
    y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max()
    H, W = win.shape
    dx = np.maximum(np.maximum(x0 - np.arange(W), np.arange(W) - x1), 0).astype(np.float32)
    dy = np.maximum(np.maximum(y0 - np.arange(H), np.arange(H) - y1), 0).astype(np.float32)
    return np.hypot(dy[:, None], dx[None, :])


def despeckle(rgba, win, keep_px=6):
    """Outside the window: drop the faint alpha noise NB3 scatters over the empty canvas (anything not within
    keep_px of a solid body pixel) and clear the colour of fully transparent pixels."""
    a = rgba[..., 3]
    solid = Image.fromarray(((a > 128) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(2 * keep_px + 1))
    stray = (np.asarray(solid) == 0) & (win < .5) & (a > 0)
    rgba[stray] = 0
    rgba[(rgba[..., 3] == 0) & (win < .5)] = 0
    return int(stray.sum())


def mirror_seam(out, orig, win, px=MIRROR_PX, w0=.75, skip=0, power=2., edges=("left", "right", "top", "bottom"),
                span=None):
    """Hide the halftone phase jump at the cut: the first px generated pixels outside each window edge fade from the
    original's mirror image (reflected across the edge, so dots and strokes continue) to the outpaint. w0: weight of
    the mirror at the cut; skip: rows/columns just inside the edge left out of the mirror (a scan's darkened rim would
    otherwise be doubled into a line); power: fade shape; span: [a, b] window px along the edge to treat (default all)."""
    ys, xs = np.nonzero(win > .5)
    y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max()
    H, W = win.shape
    keep = np.zeros(W + H, bool)            # along-edge mask, indexed by x (top/bottom) or y (left/right) in canvas px
    if span is None:
        keep[:] = True
    else:
        keep[x0 + span[0]:x0 + span[1]] = True
        keep[W + y0 + span[0]:W + y0 + span[1]] = True
    for d in range(1, px + 1):
        w = w0 * (1 - (d - 1) / px) ** power
        e = d + skip
        for edge, dst, src in (("left", (slice(y0, y1 + 1), x0 - d), (slice(y0, y1 + 1), x0 + e)),
                               ("right", (slice(y0, y1 + 1), x1 + d), (slice(y0, y1 + 1), x1 - e)),
                               ("top", (y0 - d, slice(x0, x1 + 1)), (y0 + e, slice(x0, x1 + 1))),
                               ("bottom", (y1 + d, slice(x0, x1 + 1)), (y1 - e, slice(x0, x1 + 1)))):
            if edge not in edges:
                continue
            row = not isinstance(dst[0], slice)
            idx = dst[0] if row else dst[1]
            if not 0 <= idx < (H if row else W):
                continue
            o, m = out[dst], orig[src]
            along = keep[x0:x1 + 1] if row else keep[W + y0:W + y1 + 1]
            k = (w * (o[..., 3] > 200) * (m[..., 3] > 200) * along)[..., None]
            o[..., :3] = o[..., :3] * (1 - k) + m[..., :3] * k
            out[dst] = o


def tone_match(out, orig, win, edge, span=None, px=150, skip=0, band=24):
    """Top / bottom edge: carry the original's low-frequency tone across the cut. Per column, the mean colour of the
    band just inside the edge (rim rows skipped) minus that of the band just outside is added to the outpaint, fading
    out over px rows (a shadow that continues past the cut instead of stopping at it). Window pixels are untouched."""
    ys, xs = np.nonzero(win > .5)
    y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max()
    a, b = (x0 + span[0], x0 + span[1]) if span else (x0, x1 + 1)
    sign = 1 if edge == "bottom" else -1
    e = y1 if edge == "bottom" else y0
    ins = [e - sign * (skip + k) for k in range(1, band + 1)]
    outs = [e + sign * k for k in range(1, band + 1)]
    if min(outs + ins) < 0 or max(outs + ins) >= win.shape[0]:
        return
    def mean_rows(img, rows):
        m = img[rows, a:b]
        w = (m[..., 3] > 200).astype(np.float32)[..., None]
        return (m[..., :3] * w).sum(0), w.sum(0)
    si, wi = mean_rows(orig, ins)
    so, wo = mean_rows(out, outs)
    ok = (wi > band * .5) & (wo > band * .5)
    delta = np.where(ok, si / np.maximum(wi, 1) - so / np.maximum(wo, 1), 0)
    k = np.ones(31, np.float32) / 31                     # smooth along the edge: tone, not texture
    delta = np.stack([np.convolve(delta[:, c], k, mode="same") for c in range(3)], -1)
    ramp = np.clip((np.arange(b - a) + 1) / 24, 0, 1) * np.clip((b - a - np.arange(b - a)) / 24, 0, 1)
    for d in range(1, px + 1):
        y = e + sign * d
        if not 0 <= y < win.shape[0]:
            break
        t = 1 - (d - 1) / px
        f = (t * t * (3 - 2 * t)) * ramp
        row = out[y, a:b]
        solid = (row[..., 3] > 0)[..., None]
        row[..., :3] = np.clip(row[..., :3] + delta * f[:, None] * solid, 0, 255)
        out[y, a:b] = row


def merge(gen, orig, win, seam=None):
    """Inside the window: the original, pixel for pixel (alpha too). Outside: the outpaint, colour-corrected near the
    cut so it continues the original. The correction is the low-frequency original−generated difference measured
    in a band just inside the border, spread outward, used only where that band supports it (weight ramp, no
    threshold edge), clamped, and faded with the true distance from the window. Original pixels are never blended."""
    inside = win > .5
    oa = orig[..., 3] / 255
    band = inside & (oa > .9) & (gen[..., 3] > 230) & ~(erode(win, 2 * SEAM) > .5)
    diff = np.where(band[..., None], orig[..., :3] - gen[..., :3] + 128, 128)
    support = blur(band.astype(np.float32), SEAM * 2)
    corr = spread(diff, band.astype(np.float32), SEAM * 2) - 128
    seam = dict(seam or {})
    corr_max, corr_px = seam.pop("corr_max", CORR_MAX), seam.pop("corr_px", SEAM * 4)
    corr = np.clip(corr, -corr_max, corr_max) * np.clip(support / .2, 0, 1)[..., None]
    d = window_distance(win)
    t = np.clip(1 - d / corr_px, 0, 1)
    fade = (t * t * (3 - 2 * t))[..., None]
    out = gen.copy()
    out[..., :3] = np.clip(gen[..., :3] + corr * fade, 0, 255)
    out[inside] = orig[inside]
    # per card ("full" → "seam"): a stronger, longer mirror on the edges listed there (e.g. a cut through dense hatching);
    # corr_max / corr_px: how strong and how far the tone correction reaches (a shadow that continues past the cut)
    strong = tuple(seam.pop("edges", ()))
    mirror_seam(out, orig, win, edges=tuple(e for e in ("left", "right", "top", "bottom") if e not in strong))
    tone = seam.pop("tone_px", 0)
    if strong:
        for edge in strong:
            if tone and edge in ("top", "bottom"):
                tone_match(out, orig, win, edge, seam.get("span"), tone, seam.get("skip", 0))
        mirror_seam(out, orig, win, edges=strong, **seam)
    speck = despeckle(out, win)
    before = gen.copy()
    before[inside] = orig[inside]
    prov = np.zeros(gen.shape[:2] + (3,), np.uint8)
    prov[..., 0] = (inside & (oa > .5)) * 255
    prov[..., 1] = (~inside & (out[..., 3] > 127)) * 255
    prov[..., 2] = ((np.abs(corr * fade).max(-1) > 2) & ~inside & (out[..., 3] > 127)) * 255
    return out, {"before": seam_mae(before, win), "after": seam_mae(out, win), "specks_removed": speck}, prov


def remerge(slug):
    """Re-run the merge on the saved variants (no NB3 calls)."""
    out = JOBS / slug / "layers" / "full"
    meta = json.loads((out / "full.json").read_text(encoding="utf-8"))
    monster = Image.open(JOBS / slug / "layers" / "monster.png").convert("RGBA")
    size, offset = tuple(meta["canvas"]), tuple(meta["window_offset"])
    orig = np.asarray(place(monster, size, offset), np.float32)
    win = np.zeros(size[::-1], np.float32)
    win[offset[1]:offset[1] + monster.size[1], offset[0]:offset[0] + monster.size[0]] = 1
    gen = np.asarray(Image.open(out / f"variant_{meta['chosen']}.png").convert("RGBA"), np.float32)
    return finish(out, meta, gen, orig, win)


def finish(out, meta, gen, orig, win):
    seam = (rig_config.section(meta["slug"], "full") or {}).get("seam")
    merged, mae, prov = merge(gen, orig, win, seam)
    meta["window_pixels_exact"] = bool((merged[win > .5] == orig[win > .5]).all())
    meta["seam_mae"] = mae
    Image.fromarray(merged.astype(np.uint8), "RGBA").save(out / "full.png")
    Image.fromarray(prov).save(out / "provenance.png")
    (out / "full.json").write_text(json.dumps(meta, indent=1), encoding="utf-8")
    return meta


def build(slug, variants=3, client=None, only=None, choose=None):
    job = JOBS / slug
    L = job / "layers"
    out = L / "full"
    out.mkdir(parents=True, exist_ok=True)
    monster = Image.open(L / "monster.png").convert("RGBA")
    scale, frac, prompt, variant_texts = settings_for(slug)
    size, offset = canvas_geometry(monster.size, scale, frac)
    canvas = place(monster, size, offset)
    orig = np.asarray(canvas, np.float32)
    win = np.zeros(size[::-1], np.float32)
    win[offset[1]:offset[1] + monster.size[1], offset[0]:offset[0] + monster.size[0]] = 1
    client = client or Client(*settings(), cache=CARDS / "cache")
    results = []
    for k in range(variants):
        path = out / f"variant_{k}.png"
        if only is not None and k not in only and path.exists():
            gen = Image.open(path).convert("RGBA")
            results.append({"variant": k, **score(np.asarray(gen, np.float32), orig, win), "reused": True})
            continue
        try:
            gen = client.generate("part", canvas, job, prompt=prompt.format(variant=variant_texts[k % len(variant_texts)]),
                                  label=f"full:outpaint:{k}").convert("RGBA")
        except NB3Error as exc:
            results.append({"variant": k, "error": str(exc)})
            continue
        gen.save(path)
        s = score(np.asarray(gen, np.float32), orig, win)
        results.append({"variant": k, **s})
    ok = [r for r in results if "score" in r]
    if not ok:
        raise NB3Error("no usable outpaint")
    best = min(ok, key=lambda r: r["score"]) if choose is None else next(r for r in ok if r["variant"] == choose)
    gen = np.asarray(Image.open(out / f"variant_{best['variant']}.png").convert("RGBA"), np.float32)
    meta = {"slug": slug, "canvas": list(size), "window_offset": list(offset), "art": list(monster.size),
            "variants": results, "chosen": best["variant"], "chosen_by": "score" if choose is None else "review",
            "seam_px": SEAM}
    return finish(out, meta, gen, orig, win)


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("slug", nargs="?", default="blue-eyes-white-dragon")
    ap.add_argument("--variants", type=int, default=3)
    ap.add_argument("--only", help="comma list of variant indices to (re)generate; others reuse saved files")
    ap.add_argument("--remerge", action="store_true", help="redo the merge from saved variants, no NB3 calls")
    ap.add_argument("--choose", type=int, help="pick this variant (after visual review) instead of the best score")
    args = ap.parse_args()
    only = {int(k) for k in args.only.split(",")} if args.only else None
    print(json.dumps(remerge(args.slug) if args.remerge else build(args.slug, args.variants, only=only, choose=args.choose), indent=1))


if __name__ == "__main__":
    main()
