"""Hole check for the climb (review only; reads `climb.mjs ring` output).

For every frame there are three renders of the same instant: f<NNN>.png (as seen), f<NNN>_bg.png (monster hidden)
and f<NNN>_in.png (only what is below / behind the card plane). Per frame:

  inside   share of the window (the hole, as a screen quad) where monster below the card plane shows
  ring     the same, only in the ring between the old art rect and the window (where a printed second body used to stay)
  outside  monster pixels below the card plane that show OUTSIDE the hole (+3 px): a body on the card face that is
           not the one coming out of the hole. Must be 0 in every frame.

Writes ring_check.json, ring_check.png (curves) and ring_frames.jpg (sampled frames; red = monster below the card
plane inside the window ring, yellow = inside the art rect, magenta = outside the hole).

    python3 viewer/pixi3d/tools/climb_ring_check.py <dir> [--out <dir>]
"""
import argparse
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw


def quad_mask(q, w, h, s):
    m = Image.new('L', (w, h), 0)
    ImageDraw.Draw(m).polygon([(x * s, y * s) for x, y in q], fill=255)
    return np.array(m) > 127


def erode(m, r):
    out = m.copy()
    for dy in range(-r, r + 1):
        for dx in range(-r, r + 1):
            out &= np.roll(np.roll(m, dy, 0), dx, 1)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('dir')
    ap.add_argument('--out')
    ap.add_argument('--thresh', type=float, default=24.0, help='summed RGB difference counted as monster')
    a = ap.parse_args()
    d = Path(a.dir)
    out = Path(a.out or d)
    log = json.loads((d / 'log.json').read_text())
    s = log['dpr']
    rows = []
    samples = []
    for fr in log['frames']:
        name = f"f{fr['f']:03d}"
        im = np.asarray(Image.open(d / f'{name}.png').convert('RGB'), dtype=np.int16)
        bg = np.asarray(Image.open(d / f'{name}_bg.png').convert('RGB'), dtype=np.int16)
        inn = np.asarray(Image.open(d / f'{name}_in.png').convert('RGB'), dtype=np.int16)
        h, w = im.shape[:2]
        full = quad_mask(fr['win']['window'], w, h, s)
        win = erode(full, 3)                                           # 1.5 CSS px off the bevel's antialiased edge
        grow = ~erode(~full, 3)                                        # and 1.5 px beyond it
        art = quad_mask(fr['win']['art'], w, h, s)
        ring = win & ~art
        body = np.abs(inn - bg).sum(2) > a.thresh
        inside = float((body & win).sum() / max(1, win.sum()))
        ringv = float((body & ring).sum() / max(1, ring.sum()))
        out_px = int((body & ~grow).sum())
        rows.append({'t': fr['t'], 'ringK': fr.get('ring'), 'mode': fr.get('mode'), 'inside': round(inside, 5), 'ring': round(ringv, 5),
                     'ring_px': int((body & ring).sum()), 'outside_px': out_px})
        samples.append((fr['t'], name, body & ring, body & win & art, body & ~grow))
    # the climb is out of the window once nothing behind the card plane shows any more and stays so
    clear = None
    for i, r in enumerate(rows):
        if all(x['inside'] == 0 for x in rows[i:]):
            clear = r['t']
            break
    after = [r for r in rows if clear is not None and r['t'] >= clear]
    summary = {'frames': len(rows), 'max_outside_px': max(r['outside_px'] for r in rows), 'clear_from_s': clear, 'max_ring_after_clear': max((r['ring'] for r in after), default=None),
               'max_inside_after_clear': max((r['inside'] for r in after), default=None),
               'ring_while_resting': [r['ring'] for r in rows if r['ringK'] and r['ringK'] > .999][:1]}
    (out / 'ring_check.json').write_text(json.dumps({'summary': summary, 'rows': rows}, indent=1))
    # curves
    W, H = 900, 260
    pl = Image.new('RGB', (W, H), (250, 250, 250))
    g = ImageDraw.Draw(pl)
    T = rows[-1]['t'] or 1
    for k, (key, col) in enumerate([('inside', (40, 90, 200)), ('ring', (210, 50, 40))]):
        pts = [(40 + r['t'] / T * (W - 60), H - 30 - r[key] * (H - 60)) for r in rows]
        g.line(pts, fill=col, width=2)
        g.text((W - 220, 12 + k * 14), f'{key} (share of {"window" if key == "inside" else "ring"})', fill=col)
    g.line([(40, H - 30), (W - 20, H - 30)], fill=(0, 0, 0))
    for t in range(int(T) + 1):
        x = 40 + t / T * (W - 60)
        g.text((x - 3, H - 24), str(t), fill=(0, 0, 0))
    if clear is not None:
        x = 40 + clear / T * (W - 60)
        g.line([(x, 20), (x, H - 30)], fill=(30, 150, 60))
        g.text((x + 4, 24), f'nothing inside from {clear:.2f} s', fill=(30, 150, 60))
    pl.save(out / 'ring_check.png')
    # sampled frames with the masks
    pick = [x for x in samples if abs((x[0] * 2) - round(x[0] * 2)) < 1e-6][::1]
    tiles = []
    for t, name, rm, am, om in pick:
        im = np.asarray(Image.open(d / f'{name}.png').convert('RGB')).copy()
        im[om] = np.array([255, 0, 255], dtype=np.uint8)
        im[rm] = (im[rm] * .35 + np.array([255, 0, 0]) * .65).astype(np.uint8)
        im[am] = (im[am] * .6 + np.array([255, 230, 0]) * .4).astype(np.uint8)
        tile = Image.fromarray(im).resize((im.shape[1] // 4, im.shape[0] // 4))
        ImageDraw.Draw(tile).text((4, 4), f'{t:.1f}s', fill=(255, 255, 255))
        tiles.append(tile)
    if tiles:
        cols = 7
        tw, th = tiles[0].size
        sheet = Image.new('RGB', (tw * cols, th * ((len(tiles) + cols - 1) // cols)), (0, 0, 0))
        for i, t in enumerate(tiles):
            sheet.paste(t, ((i % cols) * tw, (i // cols) * th))
        sheet.save(out / 'ring_frames.jpg', quality=88)
    print(json.dumps(summary))


if __name__ == '__main__':
    main()
