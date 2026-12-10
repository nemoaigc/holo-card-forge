"""EXPERIMENT: hand-drawn-style frame animation (stepped playback, no tweening, no warping) for one card.

Two routes that try to keep the design consistent across frames:
  sheet  one NB3 call draws a whole loop as a sprite sheet (grid). Variant "grid" puts the original drawing in
         cell 1 and asks NB3 to continue the other cells; variant "ref" passes the original as a reference image.
  chain  small edits in sequence: each frame is the previous (registered) frame with one small step of motion.

Every frame is registered to monster.png with a similarity estimated ONLY on parts that should not move (the body,
outside the wing regions from pipeline/parts.py) — translation + uniform scale, never a warp of the character.
Outputs: cards/jobs/<slug>/review/frames/<route>/, stepped GIFs in review/, metrics JSON. NB3 calls go to calls.jsonl.
"""
import argparse
import json
from pathlib import Path
import sys

import numpy as np
from PIL import Image, ImageDraw

if not __package__:
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from pipeline.common import CARDS
from pipeline.fx_masks import blur
from pipeline.nb3 import Client, Geometry, settings

SUBJECT = "white dragon with blue-grey metallic scales"
LOOP = [  # one wing beat, starting from the original pose
    "the original pose, exactly as drawn",
    "both wings lifted a little higher",
    "both wings raised to the top of the stroke, wing tips pointing up",
    "both wings starting the downstroke, slightly lower than the original",
    "both wings swept down to shoulder level, membranes spread wide",
    "both wings at the bottom of the downstroke, pushed below the shoulders",
    "both wings rising again, folded slightly at the wrists",
    "both wings almost back up, a little lower than the original",
    "both wings nearly back to the original pose",
]
CONSISTENCY = (
    "Every cell shows the SAME character with the identical design: same wing bones, same number of wing fingers, same "
    "membrane shape and colors, same scales, same head, same line art and print texture as the original drawing. Do not "
    "redesign anything. The body, legs, tail and head stay at exactly the same position and scale in every cell; only "
    "the wings move (and the head may tilt very slightly)."
)
SHEET_GRID = (
    "This is a {n}-frame animation sprite sheet on a {c}x{r} grid of equal cells, read left to right, top to bottom. "
    "Cell 1 already contains the original drawing of a {subject}. Draw the other cells as the following frames of one "
    "seamless looping wing beat: {frames}. " + CONSISTENCY + " Keep the same framing inside each cell as in cell 1, "
    "nothing crosses a cell border, no grid lines, no numbers, no text. Transparent background."
)
SHEET_REF = (
    "Using this drawing of a {subject} as the exact character reference, draw a {n}-frame animation sprite sheet on a "
    "{c}x{r} grid of equal cells, read left to right, top to bottom, of one seamless looping wing beat: {frames}. Cell 1 "
    "must reproduce the reference drawing exactly, with the same framing. " + CONSISTENCY + " Each cell is a scaled copy "
    "of the reference canvas with the same framing; nothing crosses a cell border, no grid lines, no numbers, no text. "
    "Transparent background."
)
CHAIN_STEP = (
    "This is one frame of a hand-drawn animation of a {subject}. Draw the NEXT frame: {step} Everything else stays "
    "exactly the same: same canvas, position and scale, same design of the wings (bones, fingers, membranes), same "
    "colors, scales, line art and print texture. Do not redesign, recenter or crop. Transparent background."
)
CHAIN = [
    "move both wings down by about 12 degrees at the shoulders, as the start of a downstroke.",
    "move both wings down by another 12 degrees, continuing the downstroke.",
    "move both wings down by another 12 degrees; the membranes start to cup against the air.",
    "move both wings down by another 12 degrees to the bottom of the downstroke.",
]


def rgba(img):
    return np.asarray(img.convert("RGBA"), np.float32) / 255


def static_mask(job, size):
    """Pixels that should not move: monster alpha minus (dilated) wing regions from the parts split."""
    mon = rgba(Image.open(job / "layers/monster.png"))
    moving = np.zeros(mon.shape[:2], np.float32)
    for core in (job / "layers/parts").glob("*_core.png"):
        moving = np.maximum(moving, np.asarray(Image.open(core).convert("L"), np.float32) / 255)
    for part in (job / "layers/parts").glob("*.png"):
        if not part.stem.endswith("_core") and part.stem not in ("body", "body_raw"):
            moving = np.maximum(moving, rgba(Image.open(part))[..., 3])
    moving = (blur(moving, max(2, size[0] / 120)) > .02)
    return (mon[..., 3] > .5) & ~moving


def feature(a):
    """Premultiplied luminance + alpha: what registration compares."""
    lum = (a[..., :3] * [.299, .587, .114]).sum(-1) * a[..., 3]
    return np.dstack([lum, a[..., 3]])


def warp(img, s, tx, ty, size):
    """Place img (already at monster size) scaled by s about the origin and shifted by (tx, ty)."""
    inv = (1 / s, 0, -tx / s, 0, 1 / s, -ty / s)
    return img.transform(size, Image.Transform.AFFINE, inv, Image.Resampling.BICUBIC)


def register(frame, monster, mask):
    """Similarity (uniform scale + translation) that best maps frame onto monster on the static mask."""
    W, H = monster.size
    best = (1., 0., 0.)

    small = {f: frame.resize((W // f, H // f), Image.Resampling.BOX) for f in (8, 2)}
    masks = {f: np.asarray(Image.fromarray(mask.astype(np.uint8) * 255).resize((W // f, H // f), Image.Resampling.BOX)) > 200
             for f in (8, 2)}

    def score(params, f):
        s, tx, ty = params
        a = rgba(warp(small[f], s, tx / f, ty / f, (W // f, H // f)))
        m = masks[f]
        return float(np.abs(feature(a) - target[f])[m].mean()) if m.any() else 9.

    target = {f: feature(rgba(monster.resize((W // f, H // f), Image.Resampling.BOX))) for f in (8, 2)}
    err = score(best, 8)
    for s in np.arange(.9, 1.101, .02):
        for tx in range(-48, 49, 8):
            for ty in range(-48, 49, 8):
                e = score((s, tx - (s - 1) * W / 2, ty - (s - 1) * H / 2), 8)
                if e < err:
                    err, best = e, (s, tx - (s - 1) * W / 2, ty - (s - 1) * H / 2)
    for step_s, step_t in ((.01, 4), (.004, 2), (.002, 1)):
        improved = True
        while improved:
            improved = False
            s0, x0, y0 = best
            for ds in (-step_s, 0, step_s):
                for dx in (-step_t, 0, step_t):
                    for dy in (-step_t, 0, step_t):
                        cand = (s0 + ds, x0 + dx, y0 + dy)
                        e = score(cand, 2)
                        if e < err - 1e-6:
                            err, best, improved = e, cand, True
    return best, err


def cells(sheet, cols, rows, margin, size):
    """Cut the sheet into cells and scale each inner box back to the monster canvas."""
    W, H = sheet.size
    cw, ch = W / cols, H / rows
    out = []
    for r in range(rows):
        for c in range(cols):
            x0, y0 = c * cw + margin * cw, r * ch + margin * ch
            box = (round(x0), round(y0), round(x0 + cw * (1 - 2 * margin)), round(y0 + ch * (1 - 2 * margin)))
            out.append(sheet.crop(box).resize(size, Image.Resampling.LANCZOS))
    return out


def grid_input(monster, cols, rows, margin, side=2048):
    cw, ch = side // cols, side // rows
    canvas = Image.new("RGBA", (cw * cols, ch * rows), (0, 0, 0, 0))
    inner = (round(cw * (1 - 2 * margin)), round(ch * (1 - 2 * margin)))
    canvas.alpha_composite(monster.resize(inner, Image.Resampling.LANCZOS), (round(cw * margin), round(ch * margin)))
    return canvas


def evaluate(frames, monster, mask, wing, name, out, order=None):
    mon = rgba(monster)
    regs, aligned = [], []
    for f in frames:
        (s, tx, ty), err = register(f, monster, mask)
        regs.append({"scale": round(s, 4), "tx": round(tx, 1), "ty": round(ty, 1), "static_err": round(err, 4)})
        aligned.append(warp(f, s, tx, ty, monster.size))
    A = [rgba(a) for a in aligned]
    pm = lambda a: np.dstack([a[..., :3] * a[..., 3:], a[..., 3:]])  # noqa: E731
    body = mon[..., 3] > .5
    static_mae = [float(np.abs(pm(a) - pm(mon))[mask].mean()) for a in A]
    order = order or list(range(len(A)))
    steps = [float(np.abs(pm(A[order[i + 1]]) - pm(A[order[i]]))[wing].mean()) for i in range(len(order) - 1)]

    def wing_hist(a):
        sel = wing & (a[..., 3] > .5)
        if not sel.any():
            return np.zeros(48)
        h = np.concatenate([np.histogram(a[..., k][sel], 16, (0, 1))[0] for k in range(3)]).astype(float)
        return h / h.sum()

    hists = [wing_hist(a) for a in A]
    redesign = [float(.5 * np.abs(hists[order[i + 1]] - hists[order[i]]).sum()) for i in range(len(order) - 1)]
    report = {
        "frames": len(A), "registration": regs,
        "first_frame_mae": float(np.abs(pm(A[0]) - pm(mon))[body].mean()),
        "static_mae_per_frame": [round(v, 4) for v in static_mae],
        "drift_px_max": round(max(max(abs(r["tx"] + (r["scale"] - 1) * monster.width / 2),
                                       abs(r["ty"] + (r["scale"] - 1) * monster.height / 2)) for r in regs), 1),
        "scale_range": [min(r["scale"] for r in regs), max(r["scale"] for r in regs)],
        "wing_step_mae": [round(v, 4) for v in steps],
        "wing_color_hist_change": [round(v, 3) for v in redesign],
        "loop_seam_wing_mae": float(np.abs(pm(A[order[0]]) - pm(A[order[-1]]))[wing].mean()),
        "playback_order": order,
        "edge_band_fraction": float(np.mean([((a[..., 3] > .1) & (a[..., 3] < .9)).mean() for a in A])),
    }
    (out / f"{name}_eval.json").write_text(json.dumps(report, indent=1))
    for i, a in enumerate(aligned):
        a.save(out / f"aligned_{i:02d}.png")
    return report, aligned


def gif(aligned, job, path, fps=10, order=None):
    bg = Image.open(job / "layers/background.png").convert("RGBA").resize(aligned[0].size)
    frames = []
    for i in (order or range(len(aligned))):
        comp = bg.copy()
        comp.alpha_composite(aligned[i])
        frames.append(comp.convert("RGB").resize((480, round(480 * comp.height / comp.width)), Image.Resampling.LANCZOS))
    frames[0].save(path, save_all=True, append_images=frames[1:], duration=round(1000 / fps), loop=0)


def contact(aligned, path, label=True):
    n = len(aligned)
    t = 220
    sheet = Image.new("RGB", (n * (t + 4), t + (18 if label else 0)), "white")
    d = ImageDraw.Draw(sheet)
    for i, a in enumerate(aligned):
        plate = Image.new("RGBA", a.size, "#6b6b6b")
        plate.alpha_composite(a)
        sheet.paste(plate.convert("RGB").resize((t, t)), (i * (t + 4), 0))
        if label:
            d.text((i * (t + 4) + 4, t + 3), str(i + 1), fill="black")
    sheet.save(path)


def wing_mask(job, size):
    m = np.zeros((size[1], size[0]), bool)
    for part in (job / "layers/parts").glob("wing_*.png"):
        if not part.stem.endswith("_core"):
            m |= rgba(Image.open(part))[..., 3] > .5
    return m


def run_sheet(slug, variant, cols, rows, size, cards=CARDS):
    job = cards / "jobs" / slug
    out = job / "review/frames" / f"sheet_{variant}"
    out.mkdir(parents=True, exist_ok=True)
    monster = Image.open(job / "layers/monster.png").convert("RGBA")
    n = cols * rows
    frames_text = "; ".join(f"cell {i + 1}: {t}" for i, t in enumerate(LOOP[:n]))
    margin = .04
    client = Client(*settings(), cache=cards / "cache")
    if variant == "grid":
        image = grid_input(monster, cols, rows, margin)
        prompt = SHEET_GRID.format(n=n, c=cols, r=rows, subject=SUBJECT, frames=frames_text)
    else:
        image = monster
        prompt = SHEET_REF.format(n=n, c=cols, r=rows, subject=SUBJECT, frames=frames_text)
    image.save(out / "input.png")
    client.generate("body", image, job, prompt=prompt, label=f"frames:sheet_{variant}", size=size)
    # Slice the provider's full-resolution output (generate() would scale it back to the input size).
    raw = Image.open(client.last_raw).convert("RGBA")
    g = Geometry.for_size(image.size)
    l, t, r, b = g.padding
    pw, ph = g.padded_size
    sheet = raw.crop((round(l * raw.width / pw), round(t * raw.height / ph),
                      round((pw - r) * raw.width / pw), round((ph - b) * raw.height / ph)))
    sheet.save(out / "sheet.png")
    frames = cells(sheet, cols, rows, margin if variant == "grid" else 0, monster.size)
    return analyse(job, frames, monster, f"sheet_{variant}", out)


def analyse(job, frames, monster, name, out, order=None):
    mask = static_mask(job, monster.size)
    wing = wing_mask(job, monster.size)
    report, aligned = evaluate(frames, monster, mask, wing, name, out, order)
    contact(aligned, out / "contact.jpg")
    gif(aligned, job, job / "review" / f"frames_{name}.gif", order=order)
    print(name, json.dumps({k: v for k, v in report.items() if k != "registration"}))
    return report


def run_chain(slug, steps, size, cards=CARDS):
    job = cards / "jobs" / slug
    out = job / "review/frames/chain"
    out.mkdir(parents=True, exist_ok=True)
    monster = Image.open(job / "layers/monster.png").convert("RGBA")
    mask = static_mask(job, monster.size)
    client = Client(*settings(), cache=cards / "cache")
    frames, prev = [monster], monster
    for i, step in enumerate(CHAIN[:steps]):
        raw = client.generate("body", prev, job, prompt=CHAIN_STEP.format(subject=SUBJECT, step=step),
                              label=f"frames:chain{i + 1}", size=size).convert("RGBA")
        raw.save(out / f"raw_{i + 1}.png")
        (s, tx, ty), _ = register(raw, monster, mask)
        prev = warp(raw, s, tx, ty, monster.size)       # feed the registered frame so drift cannot accumulate
        frames.append(raw)
    n = len(frames)
    order = list(range(n)) + list(range(n - 2, 0, -1))  # ping-pong: down-stroke drawn, up-stroke played back
    return analyse(job, frames, monster, "chain", out, order=order)



def lock_body(aligned, monster, mask, tol=.15):
    """Where a frame's static region still matches the original (only re-rendered texture), take the original pixel:
    removes 'boiling' of the body between drawn frames. No geometry change — a per-pixel choice between two
    already-aligned images."""
    mon = rgba(monster)
    feather = np.clip(blur(mask.astype(np.float32), 2), 0, 1)
    out = []
    for a in aligned:
        f = rgba(a)
        same = (np.abs(f[..., :3] * f[..., 3:] - mon[..., :3] * mon[..., 3:]).max(-1) < tol) & (f[..., 3] > .5)
        w = (feather * np.clip(blur(same.astype(np.float32), 1.5), 0, 1))[..., None]
        out.append(Image.fromarray(np.clip(np.rint((f * (1 - w) + mon * w) * 255), 0, 255).astype(np.uint8), "RGBA"))
    return out


def publish(slug="blue-eyes-white-dragon", cards=CARDS):
    """Stepped GIFs from the aligned frames (no new calls): review/frames_sheet.gif, frames_chain.gif (+ raw/grid)."""
    job = cards / "jobs" / slug
    monster = Image.open(job / "layers/monster.png").convert("RGBA")
    mask = static_mask(job, monster.size)
    runs = {"sheet": ("sheet_ref", None), "sheet_grid": ("sheet_grid", None), "chain": ("chain", [0, 1, 2, 3, 4, 3, 2, 1])}
    for name, (folder, order) in runs.items():
        d = job / "review/frames" / folder
        aligned = [Image.open(f).convert("RGBA") for f in sorted(d.glob("aligned_*.png"))]
        locked = lock_body(aligned, monster, mask)
        gif(locked, job, job / "review" / f"frames_{name}.gif", fps=10, order=order)
        gif(aligned, job, job / "review" / f"frames_{name}_raw.gif", fps=10, order=order)
        for i, im in enumerate(locked):
            im.save(d / f"locked_{i:02d}.png")
        mon = rgba(monster)
        pm = lambda a: a[..., :3] * a[..., 3:]  # noqa: E731
        L = [rgba(im) for im in locked]
        o = order or list(range(len(L)))
        st = [float(np.abs(pm(L[o[i + 1]]) - pm(L[o[i]]))[mask].mean()) for i in range(len(o) - 1)]
        print(name, "locked static step mae", [round(v, 4) for v in st],
              "first frame mae", round(float(np.abs(pm(L[0]) - pm(mon))[mon[..., 3] > .5].mean()), 4))

if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("route", choices=("sheet", "chain", "reanalyse", "publish"))
    ap.add_argument("--slug", default="blue-eyes-white-dragon")
    ap.add_argument("--variant", choices=("grid", "ref"), default="grid")
    ap.add_argument("--cols", type=int, default=3)
    ap.add_argument("--rows", type=int, default=3)
    ap.add_argument("--size", default="4K")
    ap.add_argument("--steps", type=int, default=4)
    a = ap.parse_args()
    if a.route == "sheet":
        run_sheet(a.slug, a.variant, a.cols, a.rows, a.size)
    elif a.route == "chain":
        run_chain(a.slug, a.steps, a.size)
    elif a.route == "publish":
        publish(a.slug)
    else:  # re-slice / re-score existing outputs without new NB3 calls (all requests hit the cache)
        run_sheet(a.slug, "grid", 3, 3, "4K")
        run_sheet(a.slug, "ref", 3, 3, "4K")
        run_chain(a.slug, 4, "2K")
