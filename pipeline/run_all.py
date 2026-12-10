"""Fetch, prepare, split (AI), depth (AI), local finish masks and movable parts (AI, rigged cards only) for each card, then rebuild the gallery index."""
import argparse
from pathlib import Path
import sys

if not __package__:
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from pipeline.build_index import build_index
from pipeline.common import CARDS, read_json, selected
from pipeline.depth import depth
from pipeline.fetch import Fetcher
from pipeline.fx_masks import fx_masks
from pipeline.parts import parts
from pipeline.prepare import prepare
from pipeline.split import split


def run_all(slugs=(), *, dry_run=False, cards=CARDS):
    fetcher = Fetcher()
    failures = []
    for entry in selected(slugs, cards):
        try:
            fetcher.fetch(entry, cards)
            prepare(entry, cards)
            split(entry, cards=cards, dry_run=dry_run)
            if not dry_run:
                depth(entry, cards)
                fx_masks(entry, cards)
            parts(entry, cards=cards, dry_run=dry_run)          # no-op for cards without cards/rigs/<slug>.json
        except (ValueError, RuntimeError, OSError) as exc:
            print(f"{entry['slug']}: {exc}", file=sys.stderr)
            failures.append(entry["slug"])
    back = read_json(cards / "manifest.json").get("back")
    if back:
        try:
            fetcher.fetch({"slug": "card-back", "source": back}, cards)
        except (ValueError, OSError) as exc:
            print(f"card-back: {exc}", file=sys.stderr)
    build_index(cards, failures)
    return int(bool(failures))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("slugs", metavar="slug", nargs="*")
    parser.add_argument("--dry-run", action="store_true", help="prepare normally, preview all Gemini calls offline")
    args = parser.parse_args()
    sys.exit(run_all(args.slugs, dry_run=args.dry_run))
