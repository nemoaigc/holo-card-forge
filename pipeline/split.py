"""Generate artwork layers and measure their alignment with the scanned artwork."""
from concurrent.futures import ThreadPoolExecutor
import json
from pathlib import Path
import sys
from tempfile import TemporaryDirectory

from PIL import Image, ImageChops, ImageFilter, ImageOps, ImageStat

if not __package__:
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from pipeline.common import CARDS, GENERATED, LAYERS, card_cli, lock, read_json, save_json
from pipeline.nb3 import Client, NB3Error, Refused, settings, summary
from pipeline.prompts import PROMPTS

MAE_LIMIT = .12
BBOX_LIMIT = .02


def alignment(art, background, monster):
    """Compare in the source coordinate system. Never translate or rescale a layer to pass QA."""
    composite = Image.alpha_composite(background.convert("RGBA"), monster).convert("RGB")
    difference = ImageChops.difference(art, composite)
    mask = monster.getchannel("A").point(lambda x: 255 if x >= 128 else 0)
    actual = mask.getbbox()
    mae = sum(ImageStat.Stat(difference, mask).mean) / (3 * 255) if actual else None

    # The scan has no labeled monster mask. Estimate its original footprint
    # independently from pixels changed by the inpainting; remove isolated specks.
    channels = ImageChops.difference(art, background).split()
    change = ImageChops.lighter(ImageChops.lighter(channels[0], channels[1]), channels[2])
    changed = change.point(lambda x: 255 if x > 20 else 0).filter(ImageFilter.MedianFilter(3))
    reference = changed.getbbox()
    offset = None
    if actual and reference:
        offset = max(abs(a - b) / axis for a, b, axis in zip(actual, reference, art.size * 2))
    notes = []
    if mae is None:
        notes.append("Monster has no pixels above 50% opacity.")
    elif mae > MAE_LIMIT:
        notes.append("Masked RGB MAE exceeds 0.12.")
    if reference is None:
        notes.append("Cannot estimate the source silhouette from background inpainting.")
    elif offset is not None and offset > BBOX_LIMIT:
        notes.append("Estimated bounding box differs by more than 2% of the artwork width or height.")
    review = {"alignment_mae": mae, "bbox_offset": offset, "monster_bbox_xyxy": actual,
              "estimated_source_bbox_xyxy": reference, "notes": notes}
    return review, difference


def generate_layers(client, art, job):
    # The first two requests are independent. Let both settle so errors and
    # cache entries are recorded even when just one response is refused.
    outputs, errors = {}, []
    with ThreadPoolExecutor(max_workers=2) as pool:
        futures = {kind: pool.submit(client.generate, kind, art.copy(), job) for kind in ("background", "monster")}
        for kind, future in futures.items():
            try:
                outputs[kind] = future.result()
            except NB3Error as exc:
                errors.append(exc)
    if errors:
        failure = Refused if any(isinstance(exc, Refused) for exc in errors) else NB3Error
        raise failure(" | ".join(map(str, errors)))
    raw_background = outputs["background"].convert("RGBA")
    background = raw_background.convert("RGB")
    monster = outputs["monster"].convert("RGBA")
    raw_lines = client.generate("structure", monster, job).convert("RGBA")
    structure = ImageChops.multiply(raw_lines.convert("L"), raw_lines.getchannel("A"))

    review, difference = alignment(art, background, monster)
    if raw_background.getchannel("A").getextrema()[0] < 255:
        review["notes"].append("Generated background contains transparent pixels.")
    if monster.getchannel("A").getextrema()[0] == 255:
        review["notes"].append("Monster has no transparent background.")
    if not structure.getbbox():
        review["notes"].append("Structure layer is empty.")
    # White-hot red represents a large channel difference anywhere in the scan.
    red, green, blue = difference.split()
    peak = ImageChops.lighter(ImageChops.lighter(red, green), blue)
    heatmap = ImageOps.colorize(peak, black="black", mid="#ec3b20", white="white", midpoint=80)
    products = {LAYERS["background"]: background, LAYERS["monster"]: monster,
                LAYERS["structure"]: structure, "review/difference.png": heatmap}
    for color in ("black", "white"):
        plate = Image.new("RGBA", art.size, color)
        plate.alpha_composite(monster)
        products[f"review/{color}.png"] = plate.convert("RGB")
    return products, review


def split(entry, *, dry_run=False, cards=CARDS, client=None):
    job = cards / "jobs" / entry["slug"]
    with lock(job / ".lock"):
        metadata = read_json(job / "card.json")
        with Image.open(job / "art.png") as original:
            art = original.convert("RGB")
        if dry_run:
            model = (client or Client(*settings(), cache=cards / "cache")).model
            for kind in PROMPTS:
                reference = "layers/monster.png (planned output)" if kind == "structure" else "art.png"
                print(json.dumps(summary(kind, art.size, model, reference), ensure_ascii=False))
            return metadata
        publishing = False
        try:
            client = client or Client(*settings(), cache=cards / "cache")
            products, review = generate_layers(client, art, job)
            with TemporaryDirectory(dir=job) as scratch:
                stage = Path(scratch)
                for name, image in products.items():
                    (stage / name).parent.mkdir(exist_ok=True)
                    image.save(stage / name)
                # Readers should only treat the full set as ready after publish.
                metadata.update(status="prepared", review={"alignment_mae": None, "notes": []})
                save_json(job / "card.json", metadata)
                publishing = True
                for name in products:
                    (job / name).parent.mkdir(exist_ok=True)
                    (stage / name).replace(job / name)
                metadata.update(status="needs_review" if review["notes"] else "layered", review=review)
        except (OSError, ValueError, NB3Error) as exc:
            metadata.update(status="refused" if isinstance(exc, Refused) else "failed",
                            review={"alignment_mae": None, "notes": [str(exc)]})
            save_json(job / "card.json", metadata)
            # A request failure occurs before publication. Keep any previous
            # complete set for inspection; never expose a partially replaced set.
            if publishing:
                for name in GENERATED:
                    (job / name).unlink(missing_ok=True)
            raise
        save_json(job / "card.json", metadata)
    print(f"{entry['slug']}: {metadata['status']} {json.dumps(review)}")
    return metadata


if __name__ == "__main__":
    sys.exit(card_cli(split, __doc__, allow_dry_run=True))
