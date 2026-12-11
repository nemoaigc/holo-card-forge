"""Riggable Exodia from the NB3 full body and completed layers (local only, no NB3 calls).

Reads  cards/jobs/exodia-scene/full/full.png and parts/nb3_{segment,torso,arms,legs}.png (pipeline/exodia_scene.py).
Writes cards/jobs/exodia-scene/rig/ (never committed):
  layers/<layer>.png     full-canvas RGBA layers, back to front: leg_r, leg_l, arm_r, arm_l, torso, head.
                         Visible pixels are the full body's own pixels; NB3 completion only where the layer is hidden.
  labels/<layer>.png     per-layer bone-region map (L mode, value = bone index + 1, 0 = empty), the shared source
                         for mesh weights: a vertex's weights come from the labels around it, so every layer that
                         covers a joint bends the same way.
  labels.png             the visible composite of the per-layer maps.
  segments/<bone>.png    cropped cutout per bone with overlap caps into its parent/children (cutout-rig fallback).
  rig.json               canvas, bones [id, parent, head, tail], layers (order, bones), segment offsets, checks.

Side naming follows the figure (and the cards): *_r = the figure's right = viewer's left.
"""
import json
from pathlib import Path
import sys

import numpy as np
from PIL import Image, ImageFilter

if not __package__:
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from pipeline.common import CARDS, save_json

JOB = CARDS / "jobs" / "exodia-scene"
MID = 1815          # mirror: x' = MID - x (figure is symmetric about x ≈ 907.5)

# Bones in full-canvas px. Parents first.
_RIGHT = [
    ("upper_arm_r", "chest", (505, 560), (445, 820)),
    ("forearm_r", "upper_arm_r", (445, 820), (300, 945)),
    ("hand_r", "forearm_r", (300, 945), (130, 1180)),
    ("thigh_r", "pelvis", (740, 1140), (560, 1500)),
    ("shin_r", "thigh_r", (560, 1500), (420, 1880)),
    ("foot_r", "shin_r", (420, 1880), (90, 2190)),
]


def _mirror(bone):
    id_, parent, (hx, hy), (tx, ty) = bone
    return id_[:-2] + "_l", parent[:-2] + "_l" if parent.endswith("_r") else parent, (MID - hx, hy), (MID - tx, ty)


BONES = [
    ("pelvis", None, (907, 1250), (907, 1050)),
    ("chest", "pelvis", (907, 1050), (907, 600)),
    ("head", "chest", (907, 640), (907, 260)),
] + _RIGHT + [_mirror(b) for b in _RIGHT]
BONE_INDEX = {b[0]: i for i, b in enumerate(BONES)}

SEG_COLORS = {"head": (255, 0, 0), "torso": (0, 255, 0), "arm_r": (0, 0, 255), "arm_l": (255, 255, 0),
              "leg_r": (0, 255, 255), "leg_l": (255, 0, 255)}
LAYERS = {   # back to front; which region of the colour map is the layer's visible part, which bones skin it
    "leg_r": ("leg_r", ["thigh_r", "shin_r", "foot_r"]),
    "leg_l": ("leg_l", ["thigh_l", "shin_l", "foot_l"]),
    "arm_r": ("arm_r", ["upper_arm_r", "forearm_r", "hand_r"]),
    "arm_l": ("arm_l", ["upper_arm_l", "forearm_l", "hand_l"]),
    "torso": ("torso", ["pelvis", "chest"]),
    "head": ("head", ["head"]),
}
OVERLAP = 36       # px each segment cutout reaches past its joints (caps hidden under the neighbour)


def load(name, mode="RGBA"):
    with Image.open(JOB / name) as image:
        return np.asarray(image.convert(mode)).copy()


def region_map(seg, alpha):
    """Colour map → region index per pixel (-1 outside the figure); unlabeled figure pixels take the nearest label."""
    names = list(SEG_COLORS)
    colors = np.array([SEG_COLORS[n] for n in names], np.int32)
    d = ((seg[:, :, None, :].astype(np.int32) - colors[None, None]) ** 2).sum(-1)
    lab = d.argmin(-1)
    lab[(d.min(-1) > 3 * 90 ** 2) | (seg.sum(-1) < 150)] = -1
    # grow labels into figure pixels the map missed (anti-aliased rim), a few px at a time
    inside = alpha > 0
    for _ in range(12):
        missing = inside & (lab < 0)
        if not missing.any():
            break
        grown = np.asarray(Image.fromarray((lab + 1).astype(np.uint8)).filter(ImageFilter.MaxFilter(3))).astype(int) - 1
        lab[missing] = grown[missing]
    lab[~inside] = -1
    return names, lab


def seg_distance(px, py, head, tail):
    (hx, hy), (tx, ty) = head, tail
    vx, vy = tx - hx, ty - hy
    t = np.clip(((px - hx) * vx + (py - hy) * vy) / (vx * vx + vy * vy), 0, 1)
    return np.hypot(px - (hx + t * vx), py - (hy + t * vy))


def bone_labels(alpha, bones):
    """Nearest bone segment for every opaque pixel of a layer (value = bone index + 1)."""
    h, w = alpha.shape
    ys, xs = np.nonzero(alpha > 0)
    dist = np.stack([seg_distance(xs, ys, BONES[BONE_INDEX[b]][2], BONES[BONE_INDEX[b]][3]) for b in bones])
    out = np.zeros((h, w), np.uint8)
    out[ys, xs] = np.array([BONE_INDEX[b] + 1 for b in bones], np.uint8)[dist.argmin(0)]
    return out


def build():
    full = load("full/full.png")
    seg = load("parts/nb3_segment.png", "RGB")
    names, region = region_map(seg, full[..., 3])
    completed = {"torso": load("parts/nb3_torso.png"), "arms": load("parts/nb3_arms.png"),
                 "legs": load("parts/nb3_legs.png")}
    h, w = region.shape
    xs = np.arange(w)[None, :].repeat(h, 0)
    out = JOB / "rig"
    for sub in ("layers", "labels", "segments"):
        (out / sub).mkdir(parents=True, exist_ok=True)

    layers, checks = {}, {}
    limbs = {names.index(n) for n in ("arm_r", "arm_l", "leg_r", "leg_l")}
    for layer, (reg, bones) in LAYERS.items():
        visible = region == names.index(reg)
        if layer == "head":
            hidden = np.zeros_like(full)
        elif layer == "torso":
            hidden = completed["torso"].copy()
            hidden[np.isin(region, list(limbs)), 3] = 0          # never cover a visible limb
        else:
            hidden = completed["arms" if layer.startswith("arm") else "legs"].copy()
            side = xs < MID / 2 if layer.endswith("_r") else xs >= MID / 2
            hidden[~side, 3] = 0
            hidden[region == names.index("head"), 3] = 0
        rgba = hidden.copy()
        rgba[visible] = full[visible]
        layers[layer] = rgba
        Image.fromarray(rgba).save(out / "layers" / f"{layer}.png")
        lab = bone_labels(rgba[..., 3], bones)
        Image.fromarray(lab).save(out / "labels" / f"{layer}.png")
        checks[layer] = {"visible_px": int(visible.sum()), "completed_px": int(((rgba[..., 3] > 0) & ~visible).sum())}

    # composite back to front must reproduce the full body
    comp = np.zeros((h, w, 4), np.float32)
    label_comp = np.zeros((h, w), np.uint8)
    for layer in LAYERS:
        src = layers[layer].astype(np.float32) / 255
        a = src[..., 3:4]
        comp[..., :3] = src[..., :3] * a + comp[..., :3] * (1 - a)
        comp[..., 3:4] = a + comp[..., 3:4] * (1 - a)
        lab = np.asarray(Image.open(out / "labels" / f"{layer}.png"))
        label_comp[layers[layer][..., 3] >= 128] = lab[layers[layer][..., 3] >= 128]
    Image.fromarray(label_comp).save(out / "labels.png")
    solid = full[..., 3] == 255
    diff = np.abs(comp[..., :3] * 255 - full[..., :3])[solid]
    checks["composite"] = {"max_abs_diff_opaque": float(diff.max()), "mean_abs_diff_opaque": float(diff.mean()),
                           "alpha_coverage": float((comp[..., 3][solid] > .99).mean())}

    # per-bone cutouts with overlap caps (cutout fallback); offsets in full-canvas px
    segments = {}
    for layer, (_, bones) in LAYERS.items():
        rgba = layers[layer]
        lab = np.asarray(Image.open(out / "labels" / f"{layer}.png"))
        for b in bones:
            mask = Image.fromarray(((lab == BONE_INDEX[b] + 1) * 255).astype(np.uint8))
            if len(bones) > 1:
                mask = mask.filter(ImageFilter.MaxFilter(2 * (OVERLAP // 2) + 1))
            m = np.asarray(mask) > 0
            cut = rgba.copy()
            cut[~m, 3] = 0
            box = Image.fromarray(cut[..., 3]).getbbox()
            if not box:
                continue
            Image.fromarray(cut).crop(box).save(out / "segments" / f"{b}.png")
            segments[b] = {"layer": layer, "offset": list(box[:2]), "size": [box[2] - box[0], box[3] - box[1]]}

    rig = {"canvas": [w, h], "side": "_r = figure's right = viewer's left",
           "bones": [[i, p, list(hd), list(tl)] for i, p, hd, tl in BONES],
           "layers": [{"id": k, "bones": v[1], "image": f"layers/{k}.png", "labels": f"labels/{k}.png"}
                      for k, v in LAYERS.items()],
           "label_values": {b[0]: i + 1 for i, b in enumerate(BONES)},
           "segments": segments, "checks": checks}
    save_json(out / "rig.json", rig)
    print(json.dumps(checks, indent=1))


if __name__ == "__main__":
    build()
