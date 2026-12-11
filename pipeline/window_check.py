"""Art-window check: detect the window (inner edge of the printed bevel) on every card job and save four corner
close-ups (source pixels, detected edges in cyan, the old art_rect in red) to cards/jobs/_window_check/.
Also checks the ring just outside the window: it must look like the bevel (frame print), not like art."""
import argparse
import json
from pathlib import Path
import sys

import numpy as np
from PIL import Image, ImageDraw

if not __package__:
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from pipeline.common import CARDS, read_json
from pipeline.prepare import _box_blur, detect_window, layout_for

OUT = CARDS / "jobs" / "_window_check"
LIMIT = .05          # largest share of positions along a side whose ring still looks like art


def sources():
    """slug → source filename for every job that has one (manifest cards and older jobs)."""
    found = {}
    for path in sorted((CARDS).glob("**/manifest.json")):
        for entry in read_json(path).get("cards", []):
            if "source" in entry:
                found[entry["slug"]] = entry["source"]
    for job in sorted((CARDS / "jobs").glob("*/card.json")):
        slug = job.parent.name
        if slug not in found and not slug.startswith("_"):
            names = [p.name for p in (CARDS / "source-hd").glob("*.png")
                     if p.stem.replace("-", "").lower().startswith(slug.replace("-", "").lower()[:12])]
            if names:
                found[slug] = names[0]
    return found


def ring_check(src, win, px=6, far=40.):
    """The ring just outside each side (1..px px past the window edge: what the ui layer keeps) must be bevel
    print, not art. Half-tone removed by a box blur first. A ring pixel looks like art when it is far (> far
    RGB) from the bevel colour (median of the band px..px+4 further out) AND closer to the art just inside the
    window (1..px px inside) than to the bevel. Art left behind by a too-small window fills the ring's whole
    depth, the bevel's own thin dark inner line only 1–2 px of it; so a position along the side counts as a
    leak when at least 4 of its px ring pixels look like art. Returns per side the share of leaking positions."""
    a = _box_blur(np.asarray(src.convert("RGB"), np.float32), 2)
    l, t, r, b = (int(round(v)) for v in win)
    h, w = b - t, r - l
    m = lambda n: int(.15 * n)
    q = px + 4
    y0, y1, x0, x1 = t + m(h), b - m(h), l + m(w), r - m(w)
    # depth × along × rgb, depth 0 nearest the window
    sides = {"left": (a[y0:y1, l - px:l][:, ::-1].transpose(1, 0, 2), a[y0:y1, l - q:l - px].transpose(1, 0, 2), a[y0:y1, l:l + px].transpose(1, 0, 2)),
             "right": (a[y0:y1, r:r + px].transpose(1, 0, 2), a[y0:y1, r + px:r + q].transpose(1, 0, 2), a[y0:y1, r - px:r].transpose(1, 0, 2)),
             "top": (a[t - px:t, x0:x1][::-1], a[t - q:t - px, x0:x1], a[t:t + px, x0:x1]),
             "bottom": (a[b:b + px, x0:x1], a[b + px:b + q, x0:x1], a[b - px:b, x0:x1])}
    res = {}
    for side, (ring, bevel, art) in sides.items():
        cb, ca = np.median(bevel.reshape(-1, 3), axis=0), np.median(art.reshape(-1, 3), axis=0)
        db, da = np.linalg.norm(ring - cb, axis=2), np.linalg.norm(ring - ca, axis=2)
        artlike = (db > far) & (da < db)
        res[side] = round(float((artlike.sum(0) >= 4).mean()), 4)
    return res


def corners(src, win, old, path, size=120, zoom=3):
    l, t, r, b = win
    tiles = []
    for cx, cy in ((l, t), (r, t), (l, b), (r, b)):
        x0, y0 = int(cx) - size // 2, int(cy) - size // 2
        tile = src.convert("RGB").crop((x0, y0, x0 + size, y0 + size)).resize((size * zoom, size * zoom), Image.Resampling.BICUBIC)
        d = ImageDraw.Draw(tile)
        for vx in (l, r):
            d.line([((vx - x0) * zoom, 0), ((vx - x0) * zoom, size * zoom)], fill=(0, 255, 255), width=1)
        for vy in (t, b):
            d.line([(0, (vy - y0) * zoom), (size * zoom, (vy - y0) * zoom)], fill=(0, 255, 255), width=1)
        if old:
            ox, oy, ow, oh = old
            for vx in (ox, ox + ow):
                d.line([((vx - x0) * zoom, 0), ((vx - x0) * zoom, size * zoom)], fill=(255, 40, 40), width=1)
            for vy in (oy, oy + oh):
                d.line([(0, (vy - y0) * zoom), (size * zoom, (vy - y0) * zoom)], fill=(255, 40, 40), width=1)
        tiles.append(tile)
    S = Image.new("RGB", (size * zoom * 2 + 6, size * zoom * 2 + 30), (0, 0, 0))
    for i, tile in enumerate(tiles):
        S.paste(tile, ((i % 2) * (size * zoom + 6), 24 + (i // 2) * (size * zoom + 6)))
    ImageDraw.Draw(S).text((6, 6), f"{path.stem}  window {[round(v, 1) for v in win]}  cyan = detected inner bevel edge, red = old art_rect", fill=(255, 255, 255))
    S.save(path, quality=92)


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("slugs", nargs="*")
    args = ap.parse_args()
    OUT.mkdir(parents=True, exist_ok=True)
    report = {}
    for slug, name in sources().items():
        if args.slugs and slug not in args.slugs:
            continue
        job = CARDS / "jobs" / slug
        if not (job / "source.png").exists():
            continue
        src = Image.open(job / "source.png")
        win, found = detect_window(src, layout_for(name))
        old = json.loads((job / "card.json").read_text()).get("art_rect") if (job / "card.json").exists() else None
        ring = ring_check(src, win)
        corners(src, win, old, OUT / f"{slug}.jpg")
        l, t, r, b = win
        report[slug] = {"window": win, "size": [round(r - l, 1), round(b - t, 1)], "old_art_rect": old, "detect": found, "ring_art_share": ring}
        print(slug, report[slug]["size"], {k: v["method"] for k, v in found.items() if isinstance(v, dict)}, ring)
    (OUT / "report.json").write_text(json.dumps(report, indent=1))
    bad = {s: r["ring_art_share"] for s, r in report.items() if max(r["ring_art_share"].values()) > LIMIT}
    print("ring check:", "all pass" if not bad else f"FAIL {bad}", f"(art share per side ≤ {LIMIT})")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
