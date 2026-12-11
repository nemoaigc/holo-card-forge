"""Summoned look: one consistent full-body painting for the monster standing in front of the card.

The full character (pipeline/full_character.py) is the printed art inside the window plus NB3's outpaint outside
it. Seen whole, the seams between them show: the print has a coarse halftone screen and heavy hatching, the outpaint
is smoother, brighter and screened differently, and a card painting may leave part of the body in black shadow.
In the card that is fine (the window shows only the print); standing in front of the card it looks like two
pictures stitched together. So for the summoned state:

1. NB3 repaints the whole figure in ONE generation from full.png (same pose, silhouette, position), in the print's
   style, with one light (shadowed parts lit). Variants are aligned to full.png (scale + shift on the print area)
   and scored by alignment and silhouette agreement.
2. unify: every pixel of the summoned figure goes through the same post-process: descreen (low-pass), per-channel
   tone curve matched to the print's body (shadowed area excluded), then the print's own fine texture (halftone dots,
   scan grain) laid back on, as real high-pass patches of the print picked by tone. One screen, one tone, everywhere.
3. metrics: upper body (print) vs lower body (legs) for the resting figure (full.png) and the summoned one: mean Lab
   and ΔE between them, per-pixel ΔE distribution, the dominant FFT peak and the share of high-pass energy at the
   print's screen peaks.

The resting monster keeps the original pixels; pipeline/pixi3d_layers.py cuts the summoned look into "<layer>_u"
overlays and the viewer fades them in while the body leaves the card plane.

Config: cards/pixi3d/<slug>.json → "summon_look": { box: [x0, y0, x1, y1] art px crop sent to NB3, prompt,
variants, exclude: [poly] (shadowed area left out of the tone reference), upper / lower: [polys] (metric regions),
descreen: px }.
Outputs (cards/jobs/<slug>/layers/summon/, never committed): input.png, raw_<k>.png, aligned_<k>.png,
full_summon.png (canvas of full.png), unify.npz (tone curves), summon.json (scores, metrics).
"""
import argparse
import json
from pathlib import Path
import sys

import numpy as np
from PIL import Image, ImageDraw

if not __package__:
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from pipeline import rig_config
from pipeline.common import CARDS
from pipeline.rig_parts import align, blur, to_lab

JOBS = CARDS / "jobs"


def poly_mask(size, polys, offset):
    m = Image.new("L", size, 0)
    d = ImageDraw.Draw(m)
    for poly in polys:
        d.polygon([(x + offset[0], y + offset[1]) for x, y in poly], fill=255)
    return np.asarray(m) > 127


def lum(a):
    return a[..., 0] * .299 + a[..., 1] * .587 + a[..., 2] * .114


# ---------------------------------------------------------------- halftone screen
def find_peaks(img, mask, n=64, count=4, fmin=.08):
    """The print's screen: the strongest spectral peaks (cycles/px, (fx, fy) with fy >= 0) of the high-passed
    luminance, averaged over opaque n×n patches."""
    hp = lum(img) - blur(lum(img), 3)
    acc, k = np.zeros((n, n)), 0
    ys, xs = np.nonzero(blur(mask.astype(np.float32), 4) > .99)
    rng = np.random.default_rng(3)
    win = np.hanning(n)[:, None] * np.hanning(n)[None]
    for i in rng.choice(len(ys), min(400, len(ys)), replace=False):
        y0, x0 = ys[i] - n // 2, xs[i] - n // 2
        if y0 < 0 or x0 < 0 or y0 + n > mask.shape[0] or x0 + n > mask.shape[1] or mask[y0:y0 + n, x0:x0 + n].mean() < .98:
            continue
        acc += np.abs(np.fft.fft2(hp[y0:y0 + n, x0:x0 + n] * win)) ** 2
        k += 1
    fy, fx = np.meshgrid(np.fft.fftfreq(n), np.fft.fftfreq(n), indexing="ij")
    P = acc / max(k, 1)
    P[np.hypot(fx, fy) < fmin] = 0
    P[fy < 0] = 0
    P[(fy == 0) & (fx < 0)] = 0
    peaks = []
    for idx in np.argsort(P.ravel())[::-1]:
        y, x = divmod(idx, n)
        if any(abs(fx[y, x] - a) < 2.5 / n and abs(fy[y, x] - b) < 2.5 / n for a, b in peaks):
            continue
        peaks.append((float(fx[y, x]), float(fy[y, x])))
        if len(peaks) == count:
            break
    return peaks


# ---------------------------------------------------------------- tone
def tone_curves(src, smask, ref, rmask):
    q = np.linspace(0, 1, 256)
    curves = []
    for c in range(3):
        sq = np.maximum.accumulate(np.quantile(src[..., c][smask], q) + np.arange(256) * 1e-4)
        curves.append((sq, np.quantile(ref[..., c][rmask], q)))
    return curves


def apply_tone(img, curves):
    out = img.copy()
    for c, (sq, rq) in enumerate(curves):
        out[..., c] = np.interp(img[..., c], sq, rq)
    return out


class PrintTexture:
    """The print's own fine texture (halftone dots, scan grain, hatching remnants) as a library of high-pass
    patches binned by local tone. A sinusoid fit of the screen captures only a fraction of it (dots are not sine
    waves), so the summoned figure borrows real patches instead: each output block takes a random print patch of
    the same tone, overlap-added with Hann windows and renormalised so the variance matches the print."""

    def __init__(self, ref, mask, r, n=24, bins=12, seed=5):
        self.n, self.r, self.bins = n, r, bins
        hp = ref[..., :3] - blur(ref[..., :3], r)
        tone = lum(blur(ref[..., :3], r))
        ok = blur(mask.astype(np.float32), n / 2) > .995
        ys, xs = np.nonzero(ok[n // 2:-n // 2, n // 2:-n // 2])
        rng = np.random.default_rng(seed)
        pick = rng.choice(len(ys), min(len(ys), 6000), replace=False)
        self.lib = [[] for _ in range(bins)]
        for i in pick:
            y, x = ys[i], xs[i]
            t = tone[y + n // 2, x + n // 2]
            self.lib[min(bins - 1, int(t / 256 * bins))].append(hp[y:y + n, x:x + n].copy())
        self.std = float(hp[mask].std())
        self.rng = np.random.default_rng(seed + 1)

    def synth(self, low, mask):
        n, H, W = self.n, low.shape[0], low.shape[1]
        acc = np.zeros(low.shape[:2] + (3,), np.float32)
        wsum = np.zeros(low.shape[:2], np.float32)
        win = (np.hanning(n + 2)[1:-1, None] * np.hanning(n + 2)[None, 1:-1]).astype(np.float32)
        tone = lum(low)
        ys, xs = np.nonzero(mask[::n // 2, ::n // 2])
        for y, x in zip(ys * (n // 2), xs * (n // 2)):
            y0, x0 = max(0, min(H - n, y - n // 2)), max(0, min(W - n, x - n // 2))
            b = min(self.bins - 1, int(tone[y0 + n // 2, x0 + n // 2] / 256 * self.bins))
            for bb in (b, b - 1, b + 1, b - 2, b + 2):        # nearest tone bin that has patches
                if 0 <= bb < self.bins and self.lib[bb]:
                    patch = self.lib[bb][self.rng.integers(len(self.lib[bb]))]
                    break
            else:
                continue
            acc[y0:y0 + n, x0:x0 + n] += patch * win[..., None]
            wsum[y0:y0 + n, x0:x0 + n] += win * win
        tex = acc / np.sqrt(np.maximum(wsum, 1e-3))[..., None]
        s = tex[mask].std()
        return tex * (self.std / s if s > 0 else 1)


def unify(img, mask, texture, curves, r):
    """descreen → tone → the print's texture, on the pixels in mask (alpha untouched)."""
    low = blur(img[..., :3], r)
    low = apply_tone(low, curves)
    out = img.copy()
    out[..., :3] = np.clip(low + texture.synth(low, mask), 0, 255)
    out[~mask, :3] = img[~mask, :3]
    return out


# ---------------------------------------------------------------- metrics
def region_metrics(img, upper, lower, peaks):
    lab = to_lab(blur(img[..., :3], 3).reshape(-1, 3)).reshape(img.shape[:2] + (3,))
    mu, ml = lab[upper].mean(0), lab[lower].mean(0)
    d_low = np.linalg.norm(lab[lower] - mu, axis=-1)
    d_up = np.linalg.norm(lab[upper] - mu, axis=-1)
    res = {"lab_upper": [round(float(v), 1) for v in mu], "lab_lower": [round(float(v), 1) for v in ml],
           "delta_e_means": round(float(np.linalg.norm(mu - ml)), 2),
           "delta_e_to_upper_mean_p10_50_90": {"upper": [round(float(np.percentile(d_up, p)), 1) for p in (10, 50, 90)],
                                               "lower": [round(float(np.percentile(d_low, p)), 1) for p in (10, 50, 90)]}}
    for name, m in (("upper", upper), ("lower", lower)):
        pk = find_peaks(img, m, count=1)
        f = pk[0] if pk else (0, 0)
        res[f"fft_peak_{name}"] = {"cycles_per_px": round(float(np.hypot(*f)), 4),
                                   "angle_deg": round(float(np.degrees(np.arctan2(f[1], f[0]))), 1),
                                   "energy_at_print_screen": screen_share(img, m, peaks)}
    return res


def screen_share(img, mask, peaks, n=64):
    hp = lum(img) - blur(lum(img), 3)
    ys, xs = np.nonzero(blur(mask.astype(np.float32), 4) > .99)
    fy, fx = np.meshgrid(np.fft.fftfreq(n), np.fft.fftfreq(n), indexing="ij")
    near = np.zeros((n, n), bool)
    for a, b in peaks:
        for s in (1, -1):
            near |= np.hypot(fx - s * a, fy - s * b) < 2 / n
    vals, win = [], np.hanning(n)[:, None] * np.hanning(n)[None]
    rng = np.random.default_rng(4)
    for i in rng.choice(len(ys), min(200, len(ys)), replace=False):
        y0, x0 = ys[i] - n // 2, xs[i] - n // 2
        if y0 < 0 or x0 < 0 or y0 + n > mask.shape[0] or x0 + n > mask.shape[1] or mask[y0:y0 + n, x0:x0 + n].mean() < .98:
            continue
        F = np.abs(np.fft.fft2(hp[y0:y0 + n, x0:x0 + n] * win)) ** 2
        vals.append(F[near].sum() / F.sum())
    return round(float(np.median(vals)), 3) if vals else None


# ---------------------------------------------------------------- build
def build(slug, variants=None, choose=None, dry=False, client=None):
    cfg = rig_config.section(slug, "summon_look")
    if not cfg:
        raise ValueError(f"{slug}: no summon_look section in {rig_config.path(slug)}")
    L = JOBS / slug / "layers"
    out = L / "summon"
    out.mkdir(parents=True, exist_ok=True)
    meta = json.loads((L / "full" / "full.json").read_text(encoding="utf-8"))
    (ox, oy), (aw, ah) = meta["window_offset"], meta["art"]
    full = np.asarray(Image.open(L / "full" / "full.png").convert("RGBA"), np.float32)
    H, W = full.shape[:2]
    x0, y0, x1, y1 = (cfg["box"][0] + ox, cfg["box"][1] + oy, cfg["box"][2] + ox, cfg["box"][3] + oy)
    x0, y0, x1, y1 = max(0, x0), max(0, y0), min(W, x1), min(H, y1)
    crop = full[y0:y1, x0:x1]
    Image.fromarray(crop.astype(np.uint8), "RGBA").save(out / "input.png")
    body = full[..., 3] > 128
    win = np.zeros((H, W), bool)
    win[oy:oy + ah, ox:ox + aw] = True
    exclude = poly_mask((W, H), cfg.get("exclude", []), (ox, oy))
    print_ref = body & win & ~exclude & (blur(body.astype(np.float32), 3) > .99)
    results = []
    for k in range(variants or cfg.get("variants", 1)):
        raw = out / f"raw_{k}.png"
        if not raw.exists() and not dry:
            from pipeline.nb3 import Client, settings
            client = client or Client(*settings(), cache=CARDS / "cache")
            texts = cfg.get("variant_text", [])
            img = client.generate("part", Image.fromarray(crop.astype(np.uint8), "RGBA"), JOBS / slug,
                                  prompt=cfg["prompt"] + (texts[k] if k < len(texts) else ""), label=f"summon_look:{k}")
            img.convert("RGBA").resize((x1 - x0, y1 - y0), Image.Resampling.LANCZOS).save(raw)
        if not raw.exists():
            continue
        gen = np.asarray(Image.open(raw).convert("RGBA"), np.float32)
        ref_c = print_ref[y0:y1, x0:x1]
        gen, a = align(gen, crop, ref_c, search=(.97, .985, 1., 1.015, 1.03), shift=30)
        gb, cb = gen[..., 3] > 128, crop[..., 3] > 128
        a["silhouette_iou"] = round(float((gb & cb).sum() / max(1, (gb | cb).sum())), 4)
        a["variant"] = k
        Image.fromarray(np.clip(gen, 0, 255).astype(np.uint8), "RGBA").save(out / f"aligned_{k}.png")
        results.append(a)
    if not results:
        return {"slug": slug, "variants": [], "note": "no raw yet"}
    best = choose if choose is not None else max(results, key=lambda r: r["ncc"] + r["silhouette_iou"])["variant"]
    gen_c = np.asarray(Image.open(out / f"aligned_{best}.png").convert("RGBA"), np.float32)
    # colour from the repaint, silhouette from full.png (the rig layers are cut from it); where the repaint left a
    # hole inside the silhouette, the original colour
    summon = full.copy()
    reg = summon[y0:y1, x0:x1]
    ok = gen_c[..., 3] > 128
    reg[ok, :3] = gen_c[ok, :3]
    summon[y0:y1, x0:x1] = reg
    # one post-process for every pixel of the figure: tone curves from the repaint's body to the print's, the print's
    # screen (fitted on the print area of full.png) laid over everything
    r = cfg.get("descreen", 1.6)
    low_full = blur(full[..., :3], r)
    low_sum = blur(summon[..., :3], r)
    curves = tone_curves(low_sum, body & ~exclude, low_full, print_ref)
    texture = PrintTexture(full, print_ref, r)
    summon = unify(summon, body, texture, curves, r)
    Image.fromarray(np.clip(summon, 0, 255).astype(np.uint8), "RGBA").save(out / "full_summon.png")
    np.savez(out / "unify.npz", src=np.stack([c[0] for c in curves]), dst=np.stack([c[1] for c in curves]), r=r)
    upper = body & print_ref
    lower = poly_mask((W, H), cfg["lower"], (ox, oy)) & body & (blur(body.astype(np.float32), 3) > .99)
    peaks = find_peaks(full[..., :3], print_ref)
    report = {"slug": slug, "box": [x0, y0, x1, y1], "variants": results, "chosen": best,
              "chosen_by": "score" if choose is None else "review", "print_screen_peaks": [[round(a, 4), round(b, 4)] for a, b in peaks],
              "metrics": {"rest_full": region_metrics(full, upper, lower, peaks),
                          "summoned": region_metrics(summon, upper, lower, peaks)}}
    (out / "summon.json").write_text(json.dumps(report, indent=1), encoding="utf-8")
    return report


def unify_layer(L, img, mask):
    """The same post-process for pixels that are not in full_summon.png (a rig layer's hidden caps): tone curves
    from unify.npz, texture from the print (full.png's window area)."""
    z = np.load(L / "summon" / "unify.npz")
    full = np.asarray(Image.open(L / "full" / "full.png").convert("RGBA"), np.float32)
    meta = json.loads((L / "full" / "full.json").read_text(encoding="utf-8"))
    (ox, oy), (aw, ah) = meta["window_offset"], meta["art"]
    win = np.zeros(full.shape[:2], bool)
    win[oy:oy + ah, ox:ox + aw] = True
    ref = win & (full[..., 3] > 128) & (blur((full[..., 3] > 128).astype(np.float32), 3) > .99)
    return unify(img, mask, PrintTexture(full, ref, float(z["r"])), list(zip(z["src"], z["dst"])), float(z["r"]))


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("slug")
    ap.add_argument("--variants", type=int)
    ap.add_argument("--choose", type=int)
    ap.add_argument("--dry", action="store_true", help="no NB3 calls; redo alignment, unify and metrics")
    args = ap.parse_args()
    print(json.dumps(build(args.slug, args.variants, args.choose, args.dry), indent=1))


if __name__ == "__main__":
    main()
