import argparse
from contextlib import contextmanager
import fcntl
import json
import os
from pathlib import Path
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[1]
CARDS = ROOT / "cards"
METADATA = ("slug", "name_ja", "name_zh", "rarity", "attribute")
LAYERS = {name: f"layers/{name}.png" for name in ("ui", "background", "monster", "structure")}
GENERATED = tuple(LAYERS[name] for name in ("background", "monster", "structure")) + (
    "review/black.png", "review/white.png", "review/difference.png",
)


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def save_json(path, value):
    with atomic_path(path) as temporary:
        temporary.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


@contextmanager
def atomic_path(path):
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, name = tempfile.mkstemp(dir=path.parent, suffix=path.suffix)
    os.close(fd)
    temporary = Path(name)
    try:
        yield temporary
        temporary.replace(path)
    finally:
        temporary.unlink(missing_ok=True)


@contextmanager
def lock(path):
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("a") as handle:
        fcntl.flock(handle, fcntl.LOCK_EX)
        yield


def selected(slugs=(), cards=CARDS):
    entries = read_json(cards / "manifest.json")["cards"]
    unknown = set(slugs) - {entry["slug"] for entry in entries}
    if unknown:
        raise ValueError("Unknown slug(s): " + ", ".join(sorted(unknown)))
    return [entry for entry in entries if not slugs or entry["slug"] in slugs]


def card_cli(action, description, *, allow_dry_run=False):
    parser = argparse.ArgumentParser(description=description)
    parser.add_argument("slugs", metavar="slug", nargs="*")
    if allow_dry_run:
        parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()
    try:
        entries = selected(args.slugs)
    except ValueError as error:
        parser.error(str(error))
    failures = 0
    for entry in entries:
        try:
            if allow_dry_run:
                action(entry, dry_run=args.dry_run)
            else:
                action(entry)
        except (OSError, ValueError, RuntimeError) as error:
            print(f"{entry['slug']}: {error}", file=sys.stderr)
            failures += 1
    return int(bool(failures))
