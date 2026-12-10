"""Build the viewer index in manifest order, including cards without usable layers."""
from pathlib import Path
import sys

if not __package__:
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from pipeline.common import CARDS, METADATA, read_json, save_json, selected


THUMB_WIDTH = 480


def write_thumb(job):
    """Descreen the halftone scan before downsampling so gallery thumbnails show no moiré."""
    from PIL import Image, ImageFilter
    source = job / "source.png"
    if not source.exists():
        return
    with Image.open(source) as image:
        rgb = image.convert("RGB")
    radius = max(0.0, rgb.width / THUMB_WIDTH * 0.45)
    if radius:
        rgb = rgb.filter(ImageFilter.GaussianBlur(radius))
    height = round(rgb.height * THUMB_WIDTH / rgb.width)
    rgb.resize((THUMB_WIDTH, height), Image.Resampling.LANCZOS).save(job / "thumb.jpg", quality=88)


def build_index(cards=CARDS, failures=()):
    index = []
    for entry in selected(cards=cards):
        path = cards / "jobs" / entry["slug"] / "card.json"
        write_thumb(path.parent)
        status = "failed"
        if path.exists():
            try:
                status = read_json(path)["status"]
            except (KeyError, ValueError, OSError):
                pass
        if entry["slug"] in failures and status != "refused":
            status = "failed"
        index.append({**{key: entry[key] for key in METADATA}, "status": status})
    save_json(cards / "jobs" / "index.json", index)
    print(f"index.json: {len(index)} cards")
    return index


if __name__ == "__main__":
    build_index()
