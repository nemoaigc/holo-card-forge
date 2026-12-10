"""Split the monster cutout into a static body plus movable parts (wings, staff, arms...) for rig animation.

One NB3 call per card ("body": the monster with the movable parts removed and the occluded body reconstructed).
Each part is then derived locally as "pixels of the original monster that the body no longer has", restricted
to the rig's region polygon, so every visible part pixel is the original scan pixel and the rest pose
reproduces monster.png. Pixels hidden behind the part's occluders (a claw over a wing, fingers around a staff) are
filled locally (normalized convolution) or from an optional NB3 "part" extraction, and drawn *behind* the body.

Rig configs live in cards/rigs/<slug>.json (committed); outputs go to cards/jobs/<slug>/layers/parts/.
"""
import json
from pathlib import Path
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps

if not __package__:
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from pipeline.common import CARDS, card_cli, lock, read_json, save_json
from pipeline.fx_masks import blur
from pipeline.nb3 import Client, NB3Error, Refused, settings
from pipeline.prompts import PART_PROMPTS

MAE_LIMIT = .12        # same limit as split.py, applied to the body outside the removed parts
CHANGED = .22          # max-channel difference that counts as "the body no longer has this pixel"
RIGS = CARDS / "rigs"


def load_rig(slug, rigs=RIGS):
    path = rigs / f"{slug}.json"
    if not path.is_file():
        return None
    rig = read_json(path)
    for key in ("subject", "remove", "reveal", "parts"):
        if key not in rig:
            raise ValueError(f"{path.name}: missing '{key}'")
    ids = [part["id"] for part in rig["parts"]]
    if not ids or len(set(ids)) != len(ids) or not all(isinstance(i, str) and i.isidentifier() for i in ids):
        raise ValueError(f"{path.name}: part ids must be unique identifiers")
    if len(ids) > 4:
        raise ValueError(f"{path.name}: the renderer supports at most 4 parts")
    for part in rig["parts"]:
        region = part.get("region")
        if not region or len(region) < 3 or not all(len(p) == 2 and all(-.5 <= v <= 1.5 for v in p) for p in region):
            raise ValueError(f"{path.name}: part '{part['id']}' needs a region polygon in art UV")
        for item in part.get("keep_colors", ()):
            if len(item) != 2 or len(item[0]) != 3:
                raise ValueError(f"{path.name}: keep_colors entries are [[r, g, b], tolerance]")
        if part.get("fill", "local") not in ("local", "nb3"):
            raise ValueError(f"{path.name}: part '{part['id']}' fill must be 'local' or 'nb3'")
        if part.get("fill") == "nb3" and not all(part.get(k) for k in ("part", "exclude")):
            raise ValueError(f"{path.name}: part '{part['id']}' with nb3 fill needs 'part' and 'exclude' text")
    return rig


def body_prompt(rig):
    return PART_PROMPTS["body"].format(subject=rig["subject"], remove=rig["remove"], reveal=rig["reveal"])


def part_prompt(rig, part):
    return PART_PROMPTS["part"].format(subject=rig["subject"], part=part["part"], exclude=part["exclude"])


def as_array(image):
    return np.asarray(image.convert("RGBA"), np.float32) / 255


def to_image(array, mode="RGBA"):
    return Image.fromarray(np.clip(np.rint(array * 255), 0, 255).astype(np.uint8), mode)


def polygon(region, size):
    w, h = size
    mask = Image.new("L", size, 0)
    ImageDraw.Draw(mask).polygon([(u * w, v * h) for u, v in region], fill=255)
    return np.asarray(mask, np.float32) / 255


def dilate(mask, r):
    return (blur(mask, r) > .02).astype(np.float32) if r >= 1 else mask


def erode(mask, r):
    return (blur(mask, r) > .98).astype(np.float32) if r >= 1 else mask


def closing(mask, r):
    """Morphological closing with a square of radius r (computed at reduced scale; a blur-threshold closing
    erodes thin structures like a staff away at large radii)."""
    h, w = mask.shape
    f = max(1, r // 6)
    small = Image.fromarray((mask > .5).astype(np.uint8) * 255).resize((max(1, w // f), max(1, h // f)),
                                                                         Image.Resampling.BOX)
    k = 2 * max(1, round(r / f)) + 1
    pad = k
    big = ImageOps.expand(small.point(lambda v: 255 if v > 0 else 0), pad, 0)
    big = big.filter(ImageFilter.MaxFilter(k)).filter(ImageFilter.MinFilter(k)).crop(
        (pad, pad, pad + small.width, pad + small.height))
    out = np.asarray(big.resize((w, h), Image.Resampling.NEAREST), np.float32) / 255
    return np.maximum(out, mask > .5)


def fill_colors(rgb, known, holes, scale):
    """Normalized convolution: spread known colors into hole pixels with growing radii."""
    out = rgb * known[..., None]
    done = known > .5
    filled = rgb.copy()
    for r in (scale, scale * 3, scale * 9, scale * 27):
        den = blur(known, r)
        col = np.stack([blur(out[..., c], r) for c in range(3)], -1) / np.maximum(den, 1e-5)[..., None]
        take = (holes > 0) & ~done & (den > 1e-3)
        filled[take] = col[take]
        done |= take
    return filled


def derive(monster, body, rig, extracted=None):
    """Pure function (no I/O): returns body_final, [(part, filled RGBA, core L, hole L)], review dict."""
    mon, raw = as_array(monster), as_array(body)
    h, w = mon.shape[:2]
    unit = max(1, round(max(w, h) / 400))          # ~3 px on a 1300 px window
    ma, ba = mon[..., 3], raw[..., 3]
    diff = np.abs(mon[..., :3] * ma[..., None] - raw[..., :3] * ba[..., None]).max(-1)
    removed = ((ma > .5) & ((ba < .5) | (diff > rig.get("changed", CHANGED)))).astype(np.float32)
    # Opening drops slivers along the body outline; geodesic reconstruction then restores thin spikes and wing
    # bones that are connected to the part mass (an opening alone would leave them behind on the body).
    raw_removed = removed
    removed = dilate(erode(removed, unit), unit) * raw_removed
    for _ in range(12):
        grown = dilate(removed, 2 * unit) * raw_removed
        if grown.sum() <= removed.sum():
            break
        removed = grown

    parts, union, notes = [], np.zeros((h, w), np.float32), []
    for part in rig["parts"]:
        region = polygon(part["region"], (w, h))
        core = removed * region * (1 - union)
        for rgb, tol in part.get("keep_colors", ()):
            # Colours that stay on the body even inside the region (e.g. wing membrane behind a head's horns).
            near = np.sqrt(((mon[..., :3] * 255 - np.array(rgb)) ** 2).sum(-1)) < tol
            core = core * (1 - dilate(near.astype(np.float32), unit) * (ma > .5))
        # Take the part's anti-aliased fringe too (alpha < .5, absent from the body), or it stays behind as an outline.
        fringe = dilate(core, 2 * unit) * region * (ma > 0) * (ba < .5) * (1 - union)
        core = np.maximum(core, fringe)
        area = core.sum()
        if area < .002 * w * h:
            notes.append(f"{part['id']}: almost no removed pixels inside its region ({area:.0f} px).")
        close = max(unit, round(part.get("close", .02) * max(w, h)))
        hull = closing(core, close) * region
        holes = hull * (ma > .5) * (1 - core) * (1 - union)
        soft = np.clip(blur(core, .6 * unit), 0, 1) * (core > 0) if unit > 1 else core
        known = core * (ma > .5) * (removed > 0)
        rgb = fill_colors(mon[..., :3], known, holes, unit * 2)
        source = "local"
        if extracted and part["id"] in extracted:
            ext = as_array(extracted[part["id"]])
            use = (holes > 0) & (ext[..., 3] > .5)
            rgb[use] = ext[..., :3][use]
            source = f"nb3 ({use.sum() / max(1, (holes > 0).sum()):.0%} of holes)"
        alpha = np.maximum(ma * (soft > 0), holes)   # the viewer weights the front pass by `soft`
        filled = np.dstack([rgb, alpha])
        parts.append((part, filled, soft, holes))
        union = np.maximum(union, np.maximum(core, holes))
        notes_part = {"id": part["id"], "core_px": int(area), "hole_px": int(holes.sum()), "fill": source}
        part["_review"] = notes_part

    front = np.zeros((h, w), np.float32)
    for _, _, soft, _ in parts:
        front = np.maximum(front, soft)
    # Generated body pixels may only show inside the original silhouette, where a part used to be; anywhere else
    # the scan had background, and the background layer already covers that.
    allow = np.clip(blur(dilate(np.maximum(front, removed), unit), unit), 0, 1) * (ma > 0)
    base = raw * np.dstack([np.ones((h, w, 3)), allow[..., None]])
    top_a = ma * (1 - front)
    out_a = top_a + base[..., 3] * (1 - top_a)
    out_rgb = (mon[..., :3] * top_a[..., None] + base[..., :3] * (base[..., 3] * (1 - top_a))[..., None])
    out_rgb /= np.maximum(out_a, 1e-5)[..., None]
    body_final = np.dstack([out_rgb, out_a])

    # Rest pose = behind-fills, then body, then part cores in front. It must reproduce monster.png.
    comp = np.zeros((h, w, 4), np.float32)          # premultiplied
    for _, filled, soft, _ in parts:
        comp = over(premul(filled) * (1 - soft[..., None]), comp)
    comp = over(premul(body_final), comp)
    for _, filled, soft, _ in parts:
        comp = over(premul(filled) * soft[..., None], comp)
    target = premul(mon)
    inside = ma > .5
    rest_mae = float(np.abs(comp - target)[inside].mean()) if inside.any() else None
    keep = inside & (dilate(union, 3 * unit) < .5)          # everything outside the parts must be unchanged
    drift = np.abs(raw[..., :3] * ba[..., None] - target[..., :3]).max(-1)
    body_mae = float(drift[keep].mean()) if keep.any() else None
    if body_mae is None or body_mae > MAE_LIMIT:
        notes.append("Body layer differs from the monster outside the removed parts (MAE > 0.12).")
    review = {"body_mae": body_mae, "rest_mae": rest_mae,
              "removed_fraction": float(removed[inside].mean()) if inside.any() else 0.,
              "parts": [p["_review"] for p, *_ in parts], "notes": notes}
    for p, *_ in parts:
        p.pop("_review", None)
    return body_final, parts, review, comp


def premul(a):
    return np.dstack([a[..., :3] * a[..., 3:], a[..., 3:]])


def over(top, bottom):
    return top + bottom * (1 - top[..., 3:])


def bbox(alpha, pad=4):
    ys, xs = np.nonzero(alpha > 1 / 255)
    if not len(xs):
        return [0, 0, 1, 1]
    h, w = alpha.shape
    return [max(0, int(xs.min()) - pad), max(0, int(ys.min()) - pad),
            min(w, int(xs.max()) + 1 + pad), min(h, int(ys.max()) + 1 + pad)]


def review_sheet(monster, body_raw, body_final, parts, comp):
    """monster | NB3 body | final body | each part (holes tinted) | rest-pose |diff| x4 — on a grey checker."""
    w, h = monster.size
    tw = 360
    th = round(h * tw / w)

    def plate(img):
        img = img.convert("RGBA").resize((tw, th), Image.Resampling.LANCZOS)
        board = Image.new("RGBA", (tw, th), "#7a7a7a")
        d = ImageDraw.Draw(board)
        for y in range(0, th, 16):
            for x in range((y // 16 % 2) * 16, tw, 32):
                d.rectangle((x, y, x + 15, y + 15), fill="#9a9a9a")
        board.alpha_composite(img)
        return board.convert("RGB")

    tiles = [plate(monster), plate(body_raw), plate(to_image(body_final))]
    for _, filled, _, holes in parts:
        tinted = filled.copy()
        tinted[..., :3] = np.where(holes[..., None] > 0, tinted[..., :3] * .5 + np.array([1, 0, 1]) * .5, tinted[..., :3])
        tiles.append(plate(to_image(tinted)))
    target = premul(as_array(monster))
    err = np.clip(np.abs(comp - target).max(-1) * 4, 0, 1)
    tiles.append(ImageOps.colorize(to_image(err, "L"), black="black", white="#ff4020").resize((tw, th)))
    sheet = Image.new("RGB", (tw * len(tiles) + 8 * (len(tiles) - 1), th), "white")
    for i, tile in enumerate(tiles):
        sheet.paste(tile, (i * (tw + 8), 0))
    return sheet


def parts(entry, *, cards=CARDS, client=None, dry_run=False, rigs=None):
    slug = entry["slug"]
    rig = load_rig(slug, rigs or cards / "rigs")
    if rig is None:
        print(f"{slug}: no rig, skipped")
        return None
    job = cards / "jobs" / slug
    if dry_run:
        print(json.dumps({"layer": "body", "prompt": body_prompt(rig)}, ensure_ascii=False))
        for part in rig["parts"]:
            if part.get("fill") == "nb3":
                print(json.dumps({"layer": f"part:{part['id']}", "prompt": part_prompt(rig, part)}, ensure_ascii=False))
        return None
    with lock(job / ".lock"):
        meta = read_json(job / "card.json")
        monster = Image.open(job / "layers/monster.png").convert("RGBA")
        client = client or Client(*settings(), cache=cards / "cache")
        try:
            body_raw = client.generate("body", monster, job, prompt=body_prompt(rig), label="parts:body").convert("RGBA")
            extracted = {}
            for part in rig["parts"]:
                if part.get("fill") == "nb3":
                    extracted[part["id"]] = client.generate("part", monster, job, prompt=part_prompt(rig, part),
                                                            label=f"parts:{part['id']}").convert("RGBA")
        except NB3Error as exc:
            meta["parts"] = {"status": "refused" if isinstance(exc, Refused) else "failed", "notes": [str(exc)]}
            save_json(job / "card.json", meta)
            raise
        body_final, derived, review, comp = derive(monster, body_raw, rig, extracted)
        out = job / "layers/parts"
        out.mkdir(parents=True, exist_ok=True)
        to_image(body_final).save(out / "body.png")
        body_raw.save(out / "body_raw.png")
        items = []
        for part, filled, soft, _ in derived:
            to_image(filled).save(out / f"{part['id']}.png")
            to_image(soft, "L").save(out / f"{part['id']}_core.png")
            items.append({"id": part["id"], "image": f"layers/parts/{part['id']}.png",
                          "core": f"layers/parts/{part['id']}_core.png", "bbox": bbox(filled[..., 3])})
        (job / "review").mkdir(exist_ok=True)
        review_sheet(monster, body_raw, body_final, derived, comp).save(job / "review/parts.jpg", quality=88)
        meta["parts"] = {"status": "needs_review" if review["notes"] else "ok", "body": "layers/parts/body.png",
                         "items": items, "review": review}
        save_json(job / "card.json", meta)
    print(f"{slug}: parts {meta['parts']['status']} body_mae={review['body_mae']:.4f} rest_mae={review['rest_mae']:.4f}")
    return meta["parts"]


if __name__ == "__main__":
    sys.exit(card_cli(parts, __doc__, allow_dry_run=True))
