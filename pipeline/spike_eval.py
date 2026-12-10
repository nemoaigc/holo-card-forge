"""EXPERIMENT: evaluate a generated monster frame sequence (chroma key, alignment, loop seam) and write review GIFs.

usage: python3 pipeline/spike_eval.py <slug> <frames_dir> <name> [--box x0,y0,x1,y1,plate_w,plate_h] [--keyed]
"""
import argparse
import json
from pathlib import Path
import sys

import numpy as np
from PIL import Image

if not __package__:
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from pipeline.common import CARDS


def key(rgb):
    """Green-screen matte with despill: alpha from green dominance, green clamped to max(r, b)."""
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    dom = g - np.maximum(r, b)
    alpha = 1 - np.clip((dom - .08) / .25, 0, 1)
    out = rgb.copy()
    out[..., 1] = np.minimum(g, np.maximum(r, b) + .02)
    return np.dstack([out, alpha])


def premul(a):
    return np.dstack([a[..., :3] * a[..., 3:], a[..., 3:]])


def evaluate(slug, frames, name, box=None, keyed=False, cards=CARDS):
    job = cards / "jobs" / slug
    monster = np.asarray(Image.open(job / "layers/monster.png").convert("RGBA"), np.float32) / 255
    h, w = monster.shape[:2]
    seq = []
    for f in frames:
        im = Image.open(f)
        if box:
            x0, y0, x1, y1, pw, ph = box
            sx, sy = im.width / pw, im.height / ph
            im = im.crop((round(x0 * sx), round(y0 * sy), round(x1 * sx), round(y1 * sy)))
        im = im.convert("RGBA" if keyed else "RGB").resize((w, h), Image.Resampling.LANCZOS)
        a = np.asarray(im, np.float32) / 255
        seq.append(a if keyed else key(a))
    body = monster[..., 3] > .5
    target = premul(monster)
    first = float(np.abs(premul(seq[0]) - target)[body].mean())
    per = [float(np.abs(premul(s) - target)[body].mean()) for s in seq]
    seam = float(np.abs(premul(seq[-1]) - premul(seq[0])).mean())
    steps = [float(np.abs(premul(seq[i + 1]) - premul(seq[i])).mean()) for i in range(len(seq) - 1)]
    alpha_iou = [float(((s[..., 3] > .5) & body).sum() / max(1, ((s[..., 3] > .5) | body).sum())) for s in seq]
    # Edge quality: fraction of matte pixels that are neither clearly in nor out (soft/fringy edge band).
    fringe = float(np.mean([((s[..., 3] > .1) & (s[..., 3] < .9)).mean() for s in seq]))
    green = float(np.mean([((s[..., 1] > s[..., 0] + .15) & (s[..., 1] > s[..., 2] + .15) & (s[..., 3] > .5)).mean()
                           for s in seq]))
    report = {"frames": len(seq), "first_frame_mae": first, "mae_vs_monster_mean": float(np.mean(per)),
              "mae_vs_monster_max": float(np.max(per)), "loop_seam_mae": seam,
              "median_step_mae": float(np.median(steps)), "silhouette_iou_min": float(np.min(alpha_iou)),
              "silhouette_iou_mean": float(np.mean(alpha_iou)), "edge_band_fraction": fringe,
              "green_spill_fraction": green}
    out = job / "review" / "spike"
    out.mkdir(parents=True, exist_ok=True)
    (out / f"{name}_eval.json").write_text(json.dumps(report, indent=1))
    # Review GIF: the keyed frames over the card's own background (what the viewer would show).
    bg = np.asarray(Image.open(job / "layers/background.png").convert("RGB").resize((w, h)), np.float32) / 255
    gif = []
    for s in seq[::max(1, len(seq) // 48)]:
        comp = bg * (1 - s[..., 3:]) + s[..., :3] * s[..., 3:]
        im = Image.fromarray((comp * 255).astype(np.uint8)).resize((480, round(480 * h / w)), Image.Resampling.LANCZOS)
        gif.append(im)
    gif[0].save(out.parent / f"motion_{name}.gif", save_all=True, append_images=gif[1:],
                duration=round(1000 * len(seq) / 24 / len(gif)), loop=0)
    print(name, json.dumps(report))
    return report, seq


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("slug"); ap.add_argument("frames"); ap.add_argument("name")
    ap.add_argument("--box"); ap.add_argument("--keyed", action="store_true")
    a = ap.parse_args()
    frames = sorted(Path(a.frames).glob("*.png"))
    evaluate(a.slug, frames, a.name, [float(v) for v in a.box.split(",")] if a.box else None, a.keyed)
