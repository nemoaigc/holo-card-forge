"""Per-card PixiJS 3D rig configuration: cards/pixi3d/<slug>.json (committed, no card pixels).

One file drives the whole multi-plane chain for a card:
  full     outpaint canvas and prompt            (pipeline/full_character.py)
  planes   depth planes that are not rig segments (pipeline/pixi3d_layers.py; e.g. wings from parts/)
  eye      glow spot: {"detect": "magenta"} or {"at": [x, y, r]} in art px, and the plane that carries it
  rig      riggable segments with overlap caps   (pipeline/rig_parts.py)
  viewer   bones, plane stack, springs, joint limits, behaviour kit, review spots (viewer/pixi3d)
Coordinates are art-window px; they may run outside the window into the outpainted canvas.
"""
import json
from pathlib import Path
import sys

if not __package__:
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from pipeline.common import CARDS

RIGS = CARDS / "pixi3d"


def path(slug, rigs=RIGS):
    return rigs / f"{slug}.json"


def load(slug, rigs=RIGS):
    """The card's config, or {} when the card has none."""
    p = path(slug, rigs)
    return json.loads(p.read_text(encoding="utf-8")) if p.exists() else {}


def section(slug, key, rigs=RIGS):
    return load(slug, rigs).get(key)


def dumps(cfg, width=118):
    """JSON with short arrays kept on one line (polygons stay readable)."""
    def fmt(o, ind):
        pad = " " * ind
        flat = json.dumps(o, ensure_ascii=False)
        if len(flat) + ind <= width or not isinstance(o, (dict, list)):
            return flat
        if isinstance(o, dict):
            items = [f"{pad} {json.dumps(k, ensure_ascii=False)}: {fmt(v, ind + 1)}" for k, v in o.items()]
            return "{\n" + ",\n".join(items) + "\n" + pad + "}"
        if all(not isinstance(x, dict) for x in o) and not any(isinstance(x, str) and len(x) > 60 for x in o):
            lines, cur = [], ""
            for x in o:
                s = json.dumps(x, ensure_ascii=False)
                if cur and len(cur) + len(s) + ind > width - 6:
                    lines.append(cur)
                    cur = ""
                cur += (", " if cur else "") + s
            lines.append(cur)
            return "[\n" + ",\n".join(pad + " " + l for l in lines) + "\n" + pad + "]"
        return "[\n" + ",\n".join(pad + " " + fmt(x, ind + 1) for x in o) + "\n" + pad + "]"
    return fmt(cfg, 0) + "\n"
