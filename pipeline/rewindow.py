"""Move an existing card job to the detected art window (the inner edge of the printed bevel).

Older jobs cut the ui layer at art_rect, which on some cards (Obelisk, Dark Magician Girl) lies tens of px
inside the real window: the ring of printed art between art_rect and the bevel stayed in the ui layer, so when
the monster left the card a piece of it stayed in the frame. This step, all local (no NB3):

* card.json: `window` (sub-pixel [l, t, r, b], source px) and `window_detect`. `art_rect` is kept as the
  coordinate frame of the existing layers ("art px"; configs in cards/pixi3d and cards/rigs use it).
* layers/window/ui.png and ui_clean.png: hole cut at the window with a ~1.5 px coverage ramp; the bevel stays.
  layers/ui.png stays as it was (the 2D viewer's shader still maps the art layers to art_rect).
* layers/window/: the art-sized layers extended to the window's pixel box (`window_box`, integer, source px):
  background.png (old background + the ring: printed pixels where no monster covers them, filled from the
  surroundings where it does), monster.png (old monster + the ring's printed monster pixels, alpha from the
  outpainted full figure when there is one, else the old silhouette continued outward), depth.png, bg_depth.png
  (edges continued).
Re-run pipeline/pixi3d_layers.py afterwards for cards with a 3D rig (it reads layers/window/ when present).
"""
import json
from pathlib import Path
import sys

import numpy as np
from PIL import Image

if not __package__:
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from pipeline.common import CARDS, card_cli, lock, read_json, save_json
from pipeline.prepare import detect_window, layout_for, make_ui


def _blur(a, r):
    from pipeline.prepare import _box_blur
    out = a.astype(np.float32)
    for _ in range(3):
        out = _box_blur(out if out.ndim == 3 else out[..., None], r)
        out = out if a.ndim == 3 else out[..., 0]
    return out


def inpaint(rgb, known, radii=(3, 8, 20, 50)):
    """Fill unknown pixels from known neighbours, coarse to fine normalised blurs (H×W×3)."""
    k = known.astype(np.float32)
    out = rgb.copy()
    have = known.copy()
    for r in radii:
        num, den = _blur(rgb * k[..., None], r), _blur(k, r)
        est = num / np.maximum(den, 1e-4)[..., None]
        take = (den > .02) & ~have
        out[take] = est[take]
        have |= take
    return out


def colour_monster(printed, ring, mon, mon_a, bg, q=12):
    """Per-pixel 'looks like the monster' for the ring: colour histograms (q levels per channel) of the
    monster (opaque monster.png pixels) and of the background (background.png), compared on the printed ring
    pixels, smoothed a little. Catches figure parts the old silhouette and the outpaint do not cover."""
    idx = lambda a: (np.clip(a, 0, 255) * q / 256).astype(int) @ np.array([q * q, q, 1])
    hm = np.bincount(idx(mon[mon_a > 200]), minlength=q ** 3) + 1.
    hb = np.bincount(idx(bg.reshape(-1, 3)), minlength=q ** 3) + 1.
    hm, hb = hm / hm.sum(), hb / hb.sum()
    lr = np.log(hm[idx(printed.reshape(-1, 3))] / hb[idx(printed.reshape(-1, 3))]).reshape(printed.shape[:2])
    lr = _blur(lr, 3)
    return (lr > .4) & ring


def window_box(win):
    l, t, r, b = win
    return [int(np.floor(l)), int(np.floor(t)), int(np.ceil(r)), int(np.ceil(b))]


def extend(img, off, size, mode):
    """Place an art-sized layer at `off` in a canvas of `size`; mode 'edge' continues the border pixels."""
    a = np.asarray(img, np.float32)
    ox, oy = off
    W, H = size
    pad = ((oy, H - oy - a.shape[0]), (ox, W - ox - a.shape[1])) + (((0, 0),) if a.ndim == 3 else ())
    if mode == "edge":
        return np.pad(a, pad, mode="edge")
    return np.pad(a, pad, mode="constant")


def ring_monster_alpha(job, card, box, off, mon_alpha):
    """Monster coverage in the ring between art_rect and the window: the outpainted full figure's alpha when the
    card has one (layers/full), else the old silhouette's border alpha continued straight outward."""
    x0, y0, x1, y1 = box
    W, H = x1 - x0, y1 - y0
    full = job / "layers/full/full.png"
    if full.exists():
        meta = json.loads((job / "layers/full/full.json").read_text())
        fox, foy = meta["window_offset"]
        fa = np.asarray(Image.open(full).getchannel("A"), np.float32)
        ax, ay = card["art_rect"][:2]
        # full canvas px = art px + window_offset; window-box px = art px + off
        out = np.zeros((H, W), np.float32)
        sx, sy = fox - off[0], foy - off[1]
        ys, xs = np.mgrid[0:H, 0:W]
        fx, fy = xs + sx, ys + sy
        ok = (fx >= 0) & (fy >= 0) & (fx < fa.shape[1]) & (fy < fa.shape[0])
        out[ok] = fa[fy[ok], fx[ok]]
        return out, "full"
    return extend(mon_alpha, off, (W, H), "edge"), "edge"


def nb3_ring(job, slug, kind, printed_rgb, client=None):
    """NB3 on the printed window crop (existing BACKGROUND / MONSTER prompts), cached as layers/window/nb3_<kind>.png.
    Only the ring outside art_rect is taken from it; the caller keeps every printed / existing pixel inside."""
    out = job / "layers" / "window" / f"nb3_{kind}.png"
    if not out.exists():
        from pipeline.nb3 import Client, settings
        client = client or Client(*settings(), cache=CARDS / "cache")
        img = Image.fromarray(np.clip(printed_rgb, 0, 255).astype(np.uint8), "RGB")
        res = client.generate(kind, img, job, label=f"window_ring:{kind}")
        res.convert("RGBA" if kind == "monster" else "RGB").resize(img.size, Image.Resampling.LANCZOS).save(out)
    return Image.open(out)


def match_mean(src, ref, mask, r=24):
    """Shift src's local mean colour onto ref's where both are known (mask), so a generated patch meets the
    printed pixels around it without a tone step."""
    m = mask.astype(np.float32)
    d = _blur((ref - src) * m[..., None], r) / np.maximum(_blur(m, r), 1e-3)[..., None]
    return src + d


def rewindow(entry, cards=CARDS, nb3=()):
    job = cards / "jobs" / entry["slug"]
    with lock(job / ".lock"):
        L = job / "layers"
        keep = L / "_pre_window"                 # the previous ui layers and card.json, once
        if not keep.exists():
            keep.mkdir()
            import shutil
            for p in (L / "ui.png", L / "ui_clean.png", job / "card.json"):
                if p.exists():
                    shutil.copy2(p, keep / p.name)
        card = read_json(job / "card.json")
        src = Image.open(job / "source.png").convert("RGBA")
        win, found = detect_window(src, layout_for(entry["source"]))
        card["window"], card["window_detect"] = win, found
        # ui and ui_clean: hole at the window (coverage ramp), the bevel stays
        out = L / "window"
        out.mkdir(exist_ok=True)
        ui = make_ui(src, card["art_rect"], win)
        ui.save(out / "ui.png")
        cov = np.asarray(ui.getchannel("A"), np.float32) / np.maximum(np.asarray(src.getchannel("A"), np.float32), 1)
        clean = keep / "ui_clean.png" if (keep / "ui_clean.png").exists() else L / "ui_clean.png"
        if clean.exists():
            uc = Image.open(clean).convert("RGBA")
            a = np.asarray(uc.getchannel("A"), np.float32)
            uc.putalpha(Image.fromarray(np.round(np.minimum(a, np.clip(cov, 0, 1) * 255)).astype(np.uint8)))
            uc.save(out / "ui_clean.png")
        # art-sized layers → the window's pixel box
        box = window_box(win)
        x0, y0, x1, y1 = box
        W, H = x1 - x0, y1 - y0
        ax, ay, aw, ah = card["art_rect"]
        off = (ax - x0, ay - y0)
        if min(off) < 0 or off[0] + aw > W or off[1] + ah > H:
            raise ValueError(f"window {box} does not contain art_rect {card['art_rect']}")
        printed = np.asarray(src.convert("RGB"), np.float32)[y0:y1, x0:x1]
        inner = np.zeros((H, W), bool)
        inner[off[1]:off[1] + ah, off[0]:off[0] + aw] = True
        mon = Image.open(L / "monster.png").convert("RGBA")
        mon_a = np.asarray(mon.getchannel("A"), np.float32)
        ring_a, how = ring_monster_alpha(job, card, box, off, mon_a)
        if "monster" in nb3:                     # NB3 cut-out of the window crop: alpha for the ring
            nm = np.asarray(nb3_ring(job, entry["slug"], "monster", printed).convert("RGBA"), np.float32)
            ring_a, how = nm[..., 3], "nb3"
        ring_a = np.where(inner, 0, ring_a)
        # monster: old pixels inside art_rect, printed pixels in the ring where the figure covers it
        m = extend(np.asarray(mon, np.float32), off, (W, H), "constant")
        m[..., :3] = np.where(inner[..., None], m[..., :3], printed)
        m[..., 3] = np.where(inner, m[..., 3], ring_a)
        Image.fromarray(np.clip(m, 0, 255).astype(np.uint8), "RGBA").save(out / "monster.png")
        # background: old background inside, printed ring where no monster, filled where the monster was
        bg = extend(Image.open(L / "background.png").convert("RGB"), off, (W, H), "constant")
        # keep clear of the figure's edge: its anti-aliased rim and the outpaint's few px of disagreement
        looks = colour_monster(printed, ~inner, np.asarray(mon.convert("RGB"), np.float32), mon_a,
                               np.asarray(Image.open(L / "background.png").convert("RGB"), np.float32))
        near = _blur(((ring_a > 20) | looks).astype(np.float32), 4) > .02
        free = ~inner & ~near
        bg = np.where(free[..., None], printed, bg)
        if "background" in nb3:                  # NB3 scenery where the monster covered the ring, tone-matched
            gen = np.asarray(nb3_ring(job, entry["slug"], "background", printed).convert("RGB"), np.float32)
            gen = match_mean(gen, bg, inner | free)
            bg = np.where((inner | free)[..., None], bg, gen)
        else:
            bg = inpaint(bg, inner | free)
        Image.fromarray(np.clip(bg, 0, 255).astype(np.uint8)).save(out / "background.png")
        for name in ("depth.png", "bg_depth.png", "structure.png"):
            if (L / name).exists():
                im = Image.open(L / name)
                mode = im.mode
                e = extend(im, off, (W, H), "edge")
                if name == "depth.png":           # depth only where the monster is
                    e = e * (m[..., 3] / 255 if e.ndim == 2 else (m[..., 3:] / 255))
                Image.fromarray(np.clip(e, 0, 255).astype(np.uint8), mode).save(out / name)
        card["window_box"] = box
        card["window_layers"] = {"dir": "layers/window", "art_offset": list(off), "ring_monster": how}
        save_json(job / "card.json", card)
    print(f"{entry['slug']}: window {win} box {box} art_rect {card['art_rect']} ring monster from {how}")
    return card


if __name__ == "__main__":
    # --nb3 background,monster SLUG…: redo the ring with NB3 (each kind is one call per card, cached)
    if sys.argv[1:2] == ["--nb3"]:
        kinds = tuple(sys.argv[2].split(","))
        del sys.argv[1:3]
        sys.exit(card_cli(lambda e: rewindow(e, nb3=kinds), __doc__))
    sys.exit(card_cli(rewindow, __doc__))
