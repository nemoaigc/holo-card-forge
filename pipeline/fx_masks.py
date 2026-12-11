"""Derive finish masks from the scanned frame: R = card-name lettering, G = metallisable frame, B = text boxes.

The viewer uses these to apply rarity finishes (gold lettering, gold frame, starlight lines...) while
keeping effect text readable. Masks are aligned with source.png / layers/ui.png.
"""
from pathlib import Path
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

if not __package__:
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from pipeline.common import CARDS, card_cli, lock, read_json, save_json

NAME_BAND = (0.075, 0.04, 0.80, 0.125)   # normalized x0, y0, x1, y1 search band for the name lettering


def luminance(rgb):
    return rgb[..., 0] * .299 + rgb[..., 1] * .587 + rgb[..., 2] * .114


def ink_mask(rgb, x0, y0, x1, y1, h):
    """Soft mask of dark, near-neutral ink inside a box (same rules as the name lettering)."""
    band = Image.fromarray(rgb[y0:y1, x0:x1].astype(np.uint8))
    lum = band.convert("L")
    k = max(3, (h // 140) | 1)
    plate = np.asarray(lum.filter(ImageFilter.MaxFilter(k)).filter(ImageFilter.GaussianBlur(k)), np.float32)
    lum_l = np.asarray(lum, np.float32)
    ink = np.clip((plate - lum_l - 45) / 30, 0, 1) * np.clip((0.62 - lum_l / np.maximum(plate, 1)) / 0.15, 0, 1)
    crop = rgb[y0:y1, x0:x1]
    ink *= np.clip((85 - (crop.max(-1) - crop.min(-1))) / 25, 0, 1)
    raw = ink.copy()
    ink = np.clip((ink - 0.25) / 0.45, 0, 1)
    return ink * ink * (3 - 2 * ink), raw


def _box(a, r, axis):
    """Box filter of radius r along one axis via cumulative sums (edge-replicated)."""
    pad = [(0, 0)] * a.ndim
    pad[axis] = (r + 1, r)
    c = np.cumsum(np.pad(a, pad, mode="edge"), axis=axis, dtype=np.float64)
    n = a.shape[axis]
    hi = np.take(c, np.arange(2 * r + 1, 2 * r + 1 + n), axis=axis)
    lo = np.take(c, np.arange(0, n), axis=axis)
    return ((hi - lo) / (2 * r + 1)).astype(np.float32)


def blur(a, sigma):
    """Approximate Gaussian blur: three passes of a box filter per axis."""
    r = max(1, int(round(sigma * 0.9)))
    out = a.astype(np.float32)
    for _ in range(3):
        out = _box(_box(out, r, 0), r, 1)
    return out


def split_text(rgb, alpha, w, h, art_rect, name_band=NAME_BAND):
    """Peel printed lettering off the frame: returns (clean frame RGB, text RGBA)."""
    ink = np.zeros((h, w), np.float32)
    raw = np.zeros((h, w), np.float32)
    nx0, ny0, nx1, ny1 = (round(v * s) for v, s in zip(name_band, (w, h, w, h)))
    ink[ny0:ny1, nx0:nx1], raw[ny0:ny1, nx0:nx1] = ink_mask(rgb, nx0, ny0, nx1, ny1, h)
    lx0, lx1 = round(w * .04), round(w * .96)
    ly0, ly1 = art_rect[1] + art_rect[3] + round(h * .006), round(h * .975)
    li, lr = ink_mask(rgb, lx0, ly0, lx1, ly1, h)
    ink[ly0:ly1, lx0:lx1] = np.maximum(ink[ly0:ly1, lx0:lx1], li)
    raw[ly0:ly1, lx0:lx1] = np.maximum(raw[ly0:ly1, lx0:lx1], lr)
    ink *= alpha
    # The plate is repaired with a more lenient mask than the one used to lift glyphs, so faint
    # anti-aliased strokes do not leave a ghost of the text behind on the clean frame.
    hole = np.clip(blur(((raw > .04) | (ink > .05)).astype(np.float32), 1.6) * 3, 0, 1) * alpha
    keep = 1 - hole
    r = max(3, h / 260)
    den = blur(keep, r)
    plate = np.stack([blur(rgb[..., c] * keep, r) for c in range(3)], -1) / np.maximum(den, 1e-4)[..., None]
    for rr in (r * 3, r * 9):        # fill any remaining gaps inside large glyphs
        den2 = blur(keep, rr)
        wider = np.stack([blur(rgb[..., c] * keep, rr) for c in range(3)], -1) / np.maximum(den2, 1e-4)[..., None]
        plate = np.where((den < .15)[..., None], wider, plate)
        den = np.maximum(den, den2)
    clean = rgb * (1 - hole[..., None]) + plate * hole[..., None]
    # Un-premultiply the ink colour against the plate so moved glyph edges carry no plate halo.
    a = np.maximum(ink, 1e-3)[..., None]
    color = np.clip((rgb - plate * (1 - a)) / a, 0, 255)
    text = np.concatenate([color, (ink * 255)[..., None]], -1)
    return clean, text


def name_mask(rgb, w, h, name_band=NAME_BAND):
    x0, y0, x1, y1 = (round(v * s) for v, s in zip(name_band, (w, h, w, h)))
    band = Image.fromarray(rgb[y0:y1, x0:x1].astype(np.uint8))
    lum = band.convert("L")
    k = max(3, (h // 140) | 1)
    # Lettering is darker than the name plate: estimate the plate by a max filter, then compare.
    plate = lum.filter(ImageFilter.MaxFilter(k)).filter(ImageFilter.GaussianBlur(k))
    plate_l = np.asarray(plate, np.float32)
    lum_l = np.asarray(lum, np.float32)
    # Ink must be much darker than the plate around it AND dark in absolute terms;
    # paper grain and halftone dots only reach the first condition.
    text = np.clip((plate_l - lum_l - 45) / 30, 0, 1) * np.clip((0.62 - lum_l / np.maximum(plate_l, 1)) / 0.15, 0, 1)
    # Ink is near-neutral in absolute chroma; the attribute medallion (purple/red) is strongly chromatic.
    crop = rgb[y0:y1, x0:x1]
    chroma = crop.max(-1) - crop.min(-1)
    text *= np.clip((85 - chroma) / 25, 0, 1)
    # Tighten: drop residual haze, keep solid strokes.
    text = np.clip((text - 0.4) / 0.35, 0, 1)
    text = text * text * (3 - 2 * text)
    out = np.zeros((h, w), np.float32)
    out[y0:y1, x0:x1] = text
    img = Image.fromarray((out * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.6))
    return np.asarray(img, np.float32) / 255, (x0, y0, x1 - x0, y1 - y0)


def text_box(rgb, w, h, art_rect):
    """Largest run of parchment rows below the art window."""
    lum = luminance(rgb)
    mx, mn = rgb.max(-1), rgb.min(-1)
    sat = (mx - mn) / np.maximum(mx, 1)
    parchment = (lum > 160) & (sat < 0.32)
    xs = slice(round(w * .08), round(w * .92))
    start = art_rect[1] + art_rect[3] + round(h * .01)
    frac = parchment[start:, xs].mean(1)
    rows = frac > .35
    best, run, best_span = 0, 0, (start, start)
    for i, on in enumerate(rows):
        run = run + 1 if on else 0
        if run > best:
            best, best_span = run, (start + i - run + 1, start + i + 1)
    ty0, ty1 = best_span
    if best < h * .04:   # nothing convincing: fall back to the standard lower panel
        ty0, ty1 = start + round(h * .02), round(h * .93)
    cols = parchment[ty0:ty1].mean(0) > .3
    idx = np.flatnonzero(cols)
    tx0, tx1 = (int(idx[0]), int(idx[-1]) + 1) if idx.size else (round(w * .07), round(w * .93))
    # Text panels never reach the outer border; clamp so the mask cannot cut a seam across the frame.
    tx0, tx1 = max(tx0, round(w * .055)), min(tx1, round(w * .945))
    pad = round(h * .004)
    return (max(0, tx0 - pad), max(0, ty0 - pad), min(w, tx1 + pad) - max(0, tx0 - pad), min(h, ty1 + pad) - max(0, ty0 - pad))


def fx_masks(entry, cards=CARDS):
    job = cards / "jobs" / entry["slug"]
    with lock(job / ".lock"):
        meta = read_json(job / "card.json")
        w, h = meta["width"], meta["height"]
        ui = np.asarray(Image.open(job / "layers/ui.png").convert("RGBA"), np.float32)
        rgb, alpha = ui[..., :3], ui[..., 3] / 255
        # a long name (English print) runs past the default band: manifest "name_band" overrides it per card
        band = tuple(entry.get("name_band", NAME_BAND))
        name, name_rect = name_mask(rgb, w, h, band)
        tb = text_box(rgb, w, h, meta["art_rect"])
        box = np.zeros((h, w), np.float32)
        box[tb[1]:tb[1] + tb[3], tb[0]:tb[0] + tb[2]] = 1
        box = np.asarray(Image.fromarray((box * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(h / 600)), np.float32) / 255
        frame = alpha * (1 - box) * (1 - name)
        fx = np.stack([name, frame, box], -1)
        Image.fromarray((np.clip(fx, 0, 1) * 255).astype(np.uint8), "RGB").save(job / "layers/fx.png")

        review = Image.open(job / "source.png").convert("RGB")
        overlay = Image.fromarray((np.clip(fx, 0, 1) * 255).astype(np.uint8), "RGB")
        Image.blend(review, overlay, .55).save(job / "review/fx.png")

        clean, text = split_text(rgb, alpha, w, h, meta["art_rect"], band)
        Image.fromarray(np.concatenate([clean, (alpha * 255)[..., None]], -1).round().astype(np.uint8), "RGBA").save(job / "layers/ui_clean.png")
        Image.fromarray(text.round().astype(np.uint8), "RGBA").save(job / "layers/text.png")
        meta["layers"]["ui_clean"] = "layers/ui_clean.png"
        meta["layers"]["text"] = "layers/text.png"
        meta["layers"]["fx"] = "layers/fx.png"
        meta["name_rect"], meta["text_rect"] = list(name_rect), list(tb)
        save_json(job / "card.json", meta)
    print(f"{entry['slug']}: fx masks name_rect={list(name_rect)} text_rect={list(tb)}")


if __name__ == "__main__":
    sys.exit(card_cli(fx_masks, __doc__))
