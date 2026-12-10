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

JOBS = CARDS / "jobs"

# canvas = SCALE × art size; the art window sits at OFFSET (fraction of the canvas), more room above for the wings
SCALE = 2.2
OFFSET = (.27, .31)
SEAM = 14          # px feather where original pixels meet generated ones

PROMPT = (
    "This is Blue-Eyes White Dragon from a Yu-Gi-Oh! card artwork, cut out on a transparent background. The painting was "
    "cropped by the card's art window: the wings, the tail and the hind leg end in straight cut lines. Outpaint the "
    "creature so the whole body is complete: both wings to their tips, the complete tail, both hind legs with claws. "
    "Continue the existing anatomy exactly: same proportions, perspective, scale, painting style, line art, colours and "
    "lighting. Keep every existing pixel of the dragon unchanged in the exact same position; do not redraw, restyle, "
    "move, rescale or re-centre it, and do not add anything that is not part of this dragon. Transparent background, no "
    "scenery, no shadow, no frame.{variant}"
)
VARIANTS = ["",
            " Every straight cut line must disappear: the tail continues past its cut at the left and ends in a tapering tip; "
            "the lower edge of the left wing continues past its cut.",
            " Every straight cut line must disappear, including on the tail, the left wing and the feet; keep all tips "
            "fully inside the canvas."]


def canvas_geometry(art_size):
    aw, ah = art_size
    W, H = round(aw * SCALE), round(ah * SCALE)
    return (W, H), (round(W * OFFSET[0]), round(H * OFFSET[1]))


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


def merge(gen, orig, win):
    """Inside the window: the original, pixel for pixel (alpha too). Outside: the outpaint, colour-corrected near the
    cut so it continues the original — the correction is the original−generated difference measured just inside the
    border, spread outward and faded over ~SEAM·3 px. Original pixels are never blended."""
    inside = win > .5
    oa = orig[..., 3] / 255
    band = inside & (oa > .9) & (gen[..., 3] > 230) & ~(erode(win, 2 * SEAM) > .5)
    diff = np.where(band[..., None], orig[..., :3] - gen[..., :3] + 128, 0)
    corr = spread(diff, band.astype(np.float32), SEAM) - 128
    near = blur(win, SEAM * 3)                           # .5 at the border, falling to 0 outward
    fade = np.clip(near * 2, 0, 1)[..., None] * (blur(band.astype(np.float32), SEAM * 2) > .01)[..., None]
    out = gen.copy()
    out[..., :3] = np.clip(gen[..., :3] + corr * fade, 0, 255)
    out[inside] = orig[inside]
    before = gen.copy()
    before[inside] = orig[inside]
    prov = np.zeros(gen.shape[:2] + (3,), np.uint8)
    prov[..., 0] = (inside & (oa > .5)) * 255
    prov[..., 1] = (~inside & (out[..., 3] > 127)) * 255
    prov[..., 2] = ((fade[..., 0] > .05) & ~inside & (out[..., 3] > 127)) * 255
    return out, {"before": seam_mae(before, win), "after": seam_mae(out, win)}, prov


def build(slug, variants=3, client=None):
    job = JOBS / slug
    L = job / "layers"
    out = L / "full"
    out.mkdir(parents=True, exist_ok=True)
    monster = Image.open(L / "monster.png").convert("RGBA")
    size, offset = canvas_geometry(monster.size)
    canvas = place(monster, size, offset)
    orig = np.asarray(canvas, np.float32)
    win = np.zeros(size[::-1], np.float32)
    win[offset[1]:offset[1] + monster.size[1], offset[0]:offset[0] + monster.size[0]] = 1
    client = client or Client(*settings(), cache=CARDS / "cache")
    results = []
    for k in range(variants):
        path = out / f"variant_{k}.png"
        try:
            gen = client.generate("part", canvas, job, prompt=PROMPT.format(variant=VARIANTS[k % len(VARIANTS)]),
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
    best = min(ok, key=lambda r: r["score"])
    gen = np.asarray(Image.open(out / f"variant_{best['variant']}.png").convert("RGBA"), np.float32)
    merged, mae, prov = merge(gen, orig, win)
    exact = bool((merged[win > .5] == orig[win > .5]).all())
    Image.fromarray(merged.astype(np.uint8), "RGBA").save(out / "full.png")
    Image.fromarray(prov).save(out / "provenance.png")
    meta = {"slug": slug, "canvas": list(size), "window_offset": list(offset), "art": list(monster.size),
            "variants": results, "chosen": best["variant"], "seam_mae": mae, "seam_px": SEAM,
            "window_pixels_exact": exact}
    (out / "full.json").write_text(json.dumps(meta, indent=1), encoding="utf-8")
    return meta


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("slug", nargs="?", default="blue-eyes-white-dragon")
    ap.add_argument("--variants", type=int, default=3)
    args = ap.parse_args()
    print(json.dumps(build(args.slug, args.variants), indent=1))


if __name__ == "__main__":
    main()
