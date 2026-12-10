"""Normalize a scan and separate its original printed frame from the artwork."""
from dataclasses import dataclass
import hashlib
from pathlib import Path
import sys
from tempfile import TemporaryDirectory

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


def detect_art(image, layout):
    rgb = image.convert("RGB")
    transposed = rgb.transpose(Image.Transpose.TRANSPOSE)
    left, top, right, bottom = layout.window
    # Keep a little distance from the corner miters of the bevel.
    x1 = locate_edge(rgb, left, top + .02, bottom - .02, 1)
    x2 = locate_edge(rgb, right, top + .02, bottom - .02, -1)
    top_start, top_end = layout.top_sample or (left + .016, right - .016)
    y1 = locate_edge(transposed, top, top_start, top_end, 1)
    y2 = locate_edge(transposed, bottom, left + .016, right - .016, -1)
    return [x1, y1, x2 - x1, y2 - y1]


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


def make_ui(source, rect):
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
        art = entry.get("art_rect")
        if art is None:
            art = detect_art(source, layout)
        validate_rect(art, source.size)
        pop = pop_rect(art, source.size, layout)
        digest = hashlib.sha256(source.tobytes()).hexdigest()
        metadata = {k: entry[k] for k in METADATA}
        metadata.update(width=source.width, height=source.height, art_rect=art, pop_rect=pop,
                        layers=LAYERS, status="prepared", review={"alignment_mae": None, "notes": []},
                        source_sha256=digest)
        state_path = job / "card.json"
        if state_path.exists():
            old = read_json(state_path)
            same = all(old.get(k) == metadata[k] for k in ("width", "height", "source_sha256", "art_rect"))
            if same and old["status"] in ("layered", "needs_review") and all((job / name).is_file() for name in GENERATED):
                metadata.update(status=old["status"], review=old["review"])
        with TemporaryDirectory(dir=job) as scratch:
            stage = Path(scratch)
            products = {"source.png": source, "art.png": source.crop(bbox(art)).convert("RGB"),
                        LAYERS["ui"]: make_ui(source, art), "review/rect.png": draw_rectangles(source, art, pop)}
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
