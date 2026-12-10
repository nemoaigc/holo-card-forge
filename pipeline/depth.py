"""Per-pixel depth maps (white = near): the monster (volumetric parallax, breathing) and, with --background, the
background scene (window parallax: far, middle and near planes slide against each other when the card tilts)."""
from pathlib import Path
import sys

from PIL import Image, ImageChops, ImageFilter

if not __package__:
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from pipeline.common import CARDS, card_cli, lock, read_json, save_json
from pipeline.nb3 import Client, settings


def depth(entry, cards=CARDS, client=None):
    job = cards / "jobs" / entry["slug"]
    with lock(job / ".lock"):
        meta = read_json(job / "card.json")
        monster = Image.open(job / "layers/monster.png").convert("RGBA")
        client = client or Client(*settings(), cache=cards / "cache")
        raw = client.generate("depth", monster, job).convert("L")
        alpha = monster.getchannel("A")
        # Keep depth only inside the silhouette and soften quantisation from the generator.
        d = ImageChops.multiply(raw.filter(ImageFilter.GaussianBlur(max(1, monster.width / 400))), alpha)
        d.save(job / "layers/depth.png")
        meta["layers"]["depth"] = "layers/depth.png"
        save_json(job / "card.json", meta)
    print(f"{entry['slug']}: depth written")


def bgdepth(entry, cards=CARDS, client=None):
    job = cards / "jobs" / entry["slug"]
    with lock(job / ".lock"):
        meta = read_json(job / "card.json")
        background = Image.open(job / "layers/background.png").convert("RGB")
        client = client or Client(*settings(), cache=cards / "cache")
        raw = client.generate("bgdepth", background, job).convert("L")
        # Smooth generator banding but keep depth steps; the viewer marches a ray through this height field.
        raw.filter(ImageFilter.GaussianBlur(max(1, background.width / 500))).save(job / "layers/bg_depth.png")
        meta["layers"]["bg_depth"] = "layers/bg_depth.png"
        save_json(job / "card.json", meta)
    print(f"{entry['slug']}: background depth written")


if __name__ == "__main__":
    if sys.argv[1:2] == ["--background"]:
        sys.argv.pop(1)
        sys.exit(card_cli(bgdepth, __doc__))
    sys.exit(card_cli(depth, __doc__))
