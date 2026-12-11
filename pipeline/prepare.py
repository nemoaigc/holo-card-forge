"""Normalize a scan and separate its original printed frame from the artwork."""
from dataclasses import dataclass
import hashlib
from pathlib import Path
import sys
from tempfile import TemporaryDirectory

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageOps

if not __package__:
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from pipeline.common import CARDS, GENERATED, LAYERS, METADATA, card_cli, lock, read_json, save_json


@dataclass(frozen=True)
class Layout:
    # Normalized edge search centers (left, top, right, bottom).
    window: tuple
    # Safe bounds inside the printed card, below the title and above the rules.
    pop: tuple
    # Some editions place stars over the middle of the top border.
    top_sample: tuple | None = None


MODERN = Layout((.143, .209, .856, .703), (.044, .14, .956, .736))
EARLY = Layout((.146, .236, .855, .770), (.043, .150, .957, .811))
LAYOUTS = {
    "E": EARLY,
    "STEEL": Layout((.139, .231, .866, .775), (.039, .145, .963, .816)),
    "VJMP": Layout((.106, .177, .894, .721), (.041, .137, .957, .738), (.13, .28)),
    "BAN1": Layout((.164, .209, .844, .794), (.049, .199, .952, .815)),
}


def layout_for(filename):
    fields = Path(filename).stem.rsplit("-", 3)
    return LAYOUTS.get(fields[1] if len(fields) == 4 else "", MODERN)


def locate_edge(strip, fraction, start, end, inward):
    """Find a long, straight color discontinuity between the bevel and ink."""
    width, height = strip.size
    center = round(fraction * width)
    radius = max(4, round(.009 * width))
    left, right = max(0, center - radius), min(width, center + radius + 1)
    # Average in the direction parallel to the edge to suppress individual
    # half-tone dots. Independent bands keep stars and busy ink from winning.
    bands = strip.crop((left, round(start * height), right, round(end * height)))
    bands = bands.resize((bands.width, 24), Image.Resampling.BOX)
    bands = bands.filter(ImageFilter.GaussianBlur((max(.65, width / 1700), 0)))
    distance = max(1, round(width / 900))
    gradient = ImageChops.difference(bands, ImageChops.offset(bands, 2 * distance, 0)).convert("L")
    scores = []
    for x in range(2 * distance, bands.width):
        samples = sorted(gradient.crop((x, 0, x + 1, 24)).get_flattened_data())
        # The upper half includes clear spans even if the other side is black
        # on black. Trim outliers from pieces of line art crossing this strip.
        scores.append((sum(samples[10:22]), left + x - distance + 1))
    if not scores:
        raise ValueError("Scan too small for reliable artwork detection; supply art_rect")
    coarse = max(scores, key=lambda item: item[0])[1]
    # Measure each band close to that consensus. Slightly skewed scans cannot
    # have all four edges coincide with an axis-aligned pixel rectangle.
    positions = []
    for y in range(24):
        nearby = [(gradient.getpixel((x, y)), left + x - distance + 1)
                  for x in range(2 * distance, bands.width)
                  if abs(left + x - distance + 1 - coarse) <= max(2, round(width * .0025))]
        strength, pos = max(nearby, key=lambda item: item[0])
        if strength >= 8:
            positions.append(pos)
    if not positions:
        return coarse
    positions.sort()
    return positions[round((len(positions) - 1) * (.75 if inward > 0 else .25))]


def _box_blur(a, r):
    """Separable running mean (radius r px) on an H×W×C float array, edges clamped."""
    if r < 1:
        return a
    for axis in (0, 1):
        pad = [(0, 0)] * a.ndim
        pad[axis] = (r + 1, r)
        c = np.cumsum(np.pad(a, pad, mode="edge"), axis=axis)
        n = a.shape[axis]
        a = (np.take(c, np.arange(2 * r + 1, 2 * r + 1 + n), axis=axis) - np.take(c, np.arange(n), axis=axis)) / (2 * r + 1)
    return a


def _side_profile(img, side, guess, span, reach):
    """Pixels on lines parallel to one window side: rows are offsets from `guess` going inward (outside first),
    columns run along the side over `span`. Returns (offsets, P[offset, along, rgb])."""
    H, W = img.shape[:2]
    lo, hi = span
    d = np.arange(-reach, reach + 1)
    guess = round(guess)                    # integer anchor; callers map offsets back from round(guess)
    if side == "left":
        pos = np.clip(np.round(guess + d).astype(int), 0, W - 1)
        P = img[lo:hi][:, pos].transpose(1, 0, 2)
    elif side == "right":
        pos = np.clip(np.round(guess - d).astype(int), 0, W - 1)
        P = img[lo:hi][:, pos].transpose(1, 0, 2)
    elif side == "top":
        pos = np.clip(np.round(guess + d).astype(int), 0, H - 1)
        P = img[pos][:, lo:hi]
    else:
        pos = np.clip(np.round(guess - d).astype(int), 0, H - 1)
        P = img[pos][:, lo:hi]
    return d, P


def _inner_edge(P, d, width):
    """Inner edge of the bevel on one side profile (offset in pixel-centre coordinates, sub-pixel), or None.

    The bevel's inner edge is a straight step that runs the whole length of the side, so the median (along the
    side) of the cross-gradient peaks there; art has edges too, but not ones that span the full side. Among
    such peaks we take the innermost one whose outer neighbourhood is a calm band (the bevel: uniform along the
    side and across a few px) and whose colour differs from the art just inside."""
    m = np.median(P, axis=1)                                   # offset × rgb
    sig = P.std(axis=1).mean(axis=1)                           # variation along the side
    g = np.zeros(len(d))
    g[1:-1] = np.median(np.linalg.norm(P[2:] - P[:-2], axis=2), axis=1)
    calm_thr = max(14., np.percentile(sig, 20) * 1.8)
    peaks = [i for i in range(2, len(d) - 2) if g[i] >= g[i - 1] and g[i] > g[i + 1] and g[i] > 12]
    found = []
    frame = np.median(m[:6], axis=0)                           # the card frame far outside the window
    for i in sorted(peaks, reverse=True):                      # innermost first
        band = slice(max(0, i - 8), i - 3)
        if i - 8 < 0 or (sig[band] > calm_thr).any():
            continue
        bevel = np.median(m[band], axis=0)
        if np.linalg.norm(m[band] - bevel, axis=1).max() > 14:  # the bevel is flat across too
            continue
        art = np.median(m[i + 3:i + 12], axis=0)
        if np.linalg.norm(art - bevel) < 18 or np.linalg.norm(frame - bevel) < 25:
            continue
        # sub-pixel: parabola through the peak and its neighbours
        den = g[i - 1] - 2 * g[i] + g[i + 1]
        x = i + (.5 * (g[i - 1] - g[i + 1]) / den if den else 0)
        found.append((float(d[0] + x), {"step": round(float(g[i]), 1), "bevel_rgb": [round(float(v)) for v in bevel]}))
    return found


def detect_window(image, layout):
    """Window = inner edges of the printed bevel, four sides independent and sub-pixel ([left, top, right,
    bottom] in source px, edges between pixels). A side that cannot be found falls back to the layout template,
    refined from the opposite side (windows are centred) or from the square art."""
    rgb = np.asarray(image.convert("RGB"), np.float32)
    H, W = rgb.shape[:2]
    img = _box_blur(rgb, max(1, round(W / 900)))            # the half-tone screen, not the edge
    gl, gt, gr, gb = (layout.window[0] * W, layout.window[1] * H, layout.window[2] * W, layout.window[3] * H)
    reach = round(.07 * W)
    gw, gh = gr - gl, gb - gt
    vspan = (round(gt + .2 * gh), round(gb - .2 * gh))
    hs = layout.top_sample
    hspan_top = (round(hs[0] * W), round(hs[1] * W)) if hs else (round(gl + .2 * gw), round(gr - .2 * gw))
    hspan = (round(gl + .2 * gw), round(gr - .2 * gw))
    out, info, cands = {}, {}, {}
    for side, guess, span in (("left", gl, vspan), ("right", gr, vspan), ("top", gt, hspan_top), ("bottom", gb, hspan)):
        d, P = _side_profile(img, side, guess, span, reach)
        cands[side] = (guess, _inner_edge(P, d, W))
    # Pick one candidate per side jointly: the window is centred on the card horizontally, its aspect follows
    # the layout (square on modern cards), and the bevel has one hue on all sides (its lightness differs
    # between the lit and the shaded sides). Innermost candidates are preferred a little.
    hue = lambda rgb: np.array(rgb, np.float32) - np.mean(rgb)
    pos = {side: [((round(g) + off if side in ("left", "top") else round(g) - off) + .5, m, k)
                  for k, (off, m) in enumerate(cs)] for side, (g, cs) in cands.items()}
    aspect = gh / gw
    best = None
    for l, ml, kl in pos["left"] or [(None, None, 0)]:
        for r, mr, kr in pos["right"] or [(None, None, 0)]:
            if l is None and r is None:
                continue
            ll, rr = (l if l is not None else W - r), (r if r is not None else W - l)
            if rr - ll < .4 * W:
                continue
            hl = hue(ml["bevel_rgb"]) if ml else hue(mr["bevel_rgb"])
            hr = hue(mr["bevel_rgb"]) if mr else hl
            ch = abs(ll + rr - W) / 3 + np.linalg.norm(hl - hr) / 4 + (kl + kr) * 1.5
            for t, mt, kt in pos["top"] or [(None, None, 0)]:
                for bb, mb, kb in pos["bottom"] or [(None, None, 0)]:
                    want = aspect * (rr - ll)
                    if t is None and bb is None:
                        continue
                    tt, b2 = (t if t is not None else bb - want), (bb if bb is not None else t + want)
                    ht = hue(mt["bevel_rgb"]) if mt else hue(mb["bevel_rgb"])
                    hb = hue(mb["bevel_rgb"]) if mb else ht
                    cost = ch + abs((b2 - tt) - want) / 3 + (np.linalg.norm(ht - hb) + np.linalg.norm((ht + hb) / 2 - (hl + hr) / 2)) / 4 + (kt + kb) * 1.5
                    if best is None or cost < best[0]:
                        best = (cost, {"left": (ll, ml), "right": (rr, mr), "top": (tt, mt), "bottom": (b2, mb)})
    if best:
        for side, (v, m) in best[1].items():
            out[side] = v
            info[side] = {"method": "bevel", **m} if m else {"method": "mirrored"}
        info["cost"] = round(float(best[0]), 2)
    else:
        for side in cands:
            info[side] = {"method": "fallback"}
    cx = W / 2
    if "left" not in out:
        out["left"] = 2 * cx - out["right"] if "right" in out else gl
    if "right" not in out:
        out["right"] = 2 * cx - out["left"] if "left" in out else gr
    side_w = out["right"] - out["left"]
    if "top" not in out:
        out["top"] = out["bottom"] - side_w if "bottom" in out else gt
    if "bottom" not in out:
        out["bottom"] = out["top"] + side_w if "top" in out else gb
    win = [round(out[k], 2) for k in ("left", "top", "right", "bottom")]
    return win, info


def rect_from_window(win):
    """Integer art rect covering the window (edges rounded to the nearest pixel boundary)."""
    l, t, r, b = (round(v) for v in win)
    return [l, t, r - l, b - t]


def detect_art(image, layout):
    return rect_from_window(detect_window(image, layout)[0])


def bbox(rect):
    x, y, w, h = rect
    return x, y, x + w, y + h


def validate_rect(rect, size):
    if len(rect) != 4 or any(type(v) is not int for v in rect):
        raise ValueError("art_rect must contain four integers (x, y, width, height)")
    x, y, w, h = rect
    if min(x, y) < 0 or min(w, h) < 1 or x + w > size[0] or y + h > size[1]:
        raise ValueError("art_rect outside normalized source.png")


def pop_rect(art_rect, size, layout):
    w, h = size
    l, t, r, b = layout.pop
    x, y, right, bottom = bbox(art_rect)
    left, top = min(x, round(w * l)), min(y, round(h * t))
    return [left, top, max(right, round(w * r)) - left, max(bottom, round(h * b)) - top]


def make_ui(source, rect, window=None):
    """Card face with the art window cut out. With `window` (sub-pixel [l, t, r, b]) the hole edge gets a
    coverage ramp of about 1.5 px across the exact edge; the bevel outside it stays opaque."""
    if window is not None:
        ui = source.copy()
        a = np.asarray(ui.getchannel("A"), np.float32)
        H, W = a.shape
        xs, ys = np.arange(W) + .5, np.arange(H) + .5
        l, t, r, b = window
        ramp = lambda v: np.clip(v / 1.5 + .5, 0, 1)          # distance (px) outside the window → coverage
        outside_x = np.maximum(l - xs, xs - r)
        outside_y = np.maximum(t - ys, ys - b)
        cov = ramp(np.maximum(outside_x[None, :], outside_y[:, None]))
        ui.putalpha(Image.fromarray(np.round(a * cov).astype(np.uint8)))
        return ui
    ui = source.copy()
    alpha = ui.getchannel("A")
    box = bbox(rect)
    hole = Image.new("L", (rect[2], rect[3]), 0)
    # Place the one-pixel coverage ramp entirely inside the artwork window.
    ImageDraw.Draw(hole).rectangle((0, 0, hole.width - 1, hole.height - 1), outline=128)
    alpha.paste(ImageChops.multiply(alpha.crop(box), hole), box[:2])
    ui.putalpha(alpha)
    return ui


def draw_rectangles(source, art, pop):
    result = source.convert("RGB")
    draw = ImageDraw.Draw(result)
    for rect, color in ((pop, "cyan"), (art, "red")):
        x, y, r, b = bbox(rect)
        draw.rectangle((x, y, r - 1, b - 1), outline=color, width=max(1, source.height // 800))
    return result


def prepare(entry, cards=CARDS):
    job = cards / "jobs" / entry["slug"]
    with lock(job / ".lock"):
        with Image.open(cards / "source-hd" / entry["source"]) as scan:
            source = ImageOps.exif_transpose(scan).convert("RGBA")
            source.thumbnail((2400, 2400), Image.Resampling.LANCZOS)
        layout = layout_for(entry["source"])
        art, window, found = entry.get("art_rect"), None, None
        if art is None:
            window, found = detect_window(source, layout)
            art = rect_from_window(window)
            # an existing layered job keeps its art_rect: it is the coordinate frame of its generated layers and of
            # the configs in cards/pixi3d and cards/rigs (pipeline/rewindow.py extends those layers to the window)
            prev = job / "card.json"
            if prev.exists():
                old = read_json(prev)
                if old.get("source_sha256") == hashlib.sha256(source.tobytes()).hexdigest() and old.get("art_rect"):
                    art = old["art_rect"]
        validate_rect(art, source.size)
        pop = pop_rect(art, source.size, layout)
        digest = hashlib.sha256(source.tobytes()).hexdigest()
        metadata = {k: entry[k] for k in METADATA}
        metadata.update(width=source.width, height=source.height, art_rect=art, pop_rect=pop,
                        layers=LAYERS, status="prepared", review={"alignment_mae": None, "notes": []},
                        source_sha256=digest)
        if window:
            metadata.update(window=window, window_detect=found)
        state_path = job / "card.json"
        if state_path.exists():
            old = read_json(state_path)
            same = all(old.get(k) == metadata[k] for k in ("width", "height", "source_sha256", "art_rect"))
            if same and old["status"] in ("layered", "needs_review") and all((job / name).is_file() for name in GENERATED):
                metadata.update(status=old["status"], review=old["review"])
        with TemporaryDirectory(dir=job) as scratch:
            stage = Path(scratch)
            products = {"source.png": source, "art.png": source.crop(bbox(art)).convert("RGB"),
                        LAYERS["ui"]: make_ui(source, art, window), "review/rect.png": draw_rectangles(source, art, pop)}
            for filename, image in products.items():
                (stage / filename).parent.mkdir(exist_ok=True)
                image.save(stage / filename)
            if metadata["status"] == "prepared":
                if state_path.exists() and old["status"] in ("layered", "needs_review"):
                    old.update(status="prepared", review={"alignment_mae": None, "notes": []})
                    save_json(state_path, old)
                for name in GENERATED:
                    (job / name).unlink(missing_ok=True)
            for filename in products:
                (job / filename).parent.mkdir(exist_ok=True)
                (stage / filename).replace(job / filename)
            save_json(state_path, metadata)
    print(f"{entry['slug']}: {metadata['status']} art_rect={art} pop_rect={pop}")
    return metadata


if __name__ == "__main__":
    sys.exit(card_cli(prepare, __doc__))
