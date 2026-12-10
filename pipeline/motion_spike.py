"""EXPERIMENT (issue #3 follow-up): real frame-by-frame monster animation, two routes, one card at a time.

  omni      image-to-video with Gemini Omni (Interactions API). The monster is placed on a flat chroma-key plate
            padded to 16:9; the same image is passed as first and last frame so the clip loops by construction.
  keyframes NB3 pose frames on the same transparent canvas (one call per pose), looped by cross-fading.

Outputs go to cards/jobs/<slug>/review/spike/ and every request is logged to calls.jsonl (no key, no image data).
Not part of run_all; nothing here changes card.json.
"""
import argparse
import base64
import json
from pathlib import Path
import sys
import time

from PIL import Image

if not __package__:
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from pipeline.common import CARDS, lock
from pipeline.nb3 import Client, NB3Error, png_bytes, settings

INTERACTIONS = "https://generativelanguage.googleapis.com/v1beta/interactions"
KEY = (0, 255, 0)

OMNI_PROMPT = (
    "Animate this exact {subject} as a seamless looping idle animation on a flat, solid pure green (#00FF00) background. "
    "{action} The camera is completely locked: no zoom, no pan, no cut. Keep the creature's exact position, scale, "
    "design, colors and line art; do not add or remove limbs. The background stays flat solid green: no shadows, no "
    "light changes, no particles, no new objects. The last frame matches the first frame exactly so the clip loops "
    "seamlessly. No text, no audio."
)
POSE_PROMPT = (
    "Redraw this exact transparent cutout of {subject} in a new pose: {pose} Keep the identical canvas, the body in the "
    "exact same position and scale, the same design, colors, line art and print texture. Only the described parts move. "
    "Do not recenter, crop or restyle. Transparent background."
)


def log(job, event):
    with lock(job / ".calls.lock"), (job / "calls.jsonl").open("a", encoding="utf-8") as fh:
        fh.write(json.dumps(dict(event, timestamp=time.time()), ensure_ascii=False) + "\n")


def plate(monster, ratio=(16, 9)):
    """Monster on the key colour, padded to the requested aspect ratio; returns (image, box of the art window)."""
    w, h = monster.size
    p, q = ratio
    W, H = max(w, round(h * p / q)), max(h, round(w * q / p))
    canvas = Image.new("RGB", (W, H), KEY)
    x, y = (W - w) // 2, (H - h) // 2
    canvas.paste(monster.convert("RGB"), (x, y), monster.getchannel("A"))
    return canvas, (x, y, x + w, y + h)


def strip(payload):
    """Response without base64 payloads, for the log."""
    if isinstance(payload, dict):
        return {k: ("<%d b64 chars>" % len(v) if k == "data" and isinstance(v, str) else strip(v)) for k, v in payload.items()}
    if isinstance(payload, list):
        return [strip(v) for v in payload]
    return payload


def omni(slug, model, action, subject, duration, resolution, cards=CARDS, tag=""):
    job = cards / "jobs" / slug
    out = job / "review" / "spike"
    out.mkdir(parents=True, exist_ok=True)
    monster = Image.open(job / "layers/monster.png").convert("RGBA")
    image, box = plate(monster)
    image.save(out / "omni_input.png")
    data = base64.b64encode(png_bytes(image)).decode()
    prompt = OMNI_PROMPT.format(subject=subject, action=action)
    body = {"model": model, "input": [
        {"type": "image", "data": data, "mime_type": "image/png"},
        {"type": "image", "data": data, "mime_type": "image/png"},
        {"type": "text", "text": prompt}],
        "response_format": {"type": "video", "aspect_ratio": "16:9", "resolution": resolution, "duration": duration},
        "store": False}
    client = Client(*settings(), cache=cards / "cache")
    started = time.monotonic()
    event = {"layer": f"spike:omni:{model}", "model": model, "duration": duration, "resolution": resolution}
    try:
        payload = client.exchange(INTERACTIONS, json.dumps(body).encode(), timeout=900)
    except NB3Error as exc:
        log(job, dict(event, result="failed", reason=str(exc), elapsed_ms=round((time.monotonic() - started) * 1000)))
        raise
    elapsed = round((time.monotonic() - started) * 1000)
    video = None
    for step in payload.get("steps", []):
        for part in step.get("content", []) or []:
            if isinstance(part, dict) and part.get("type") == "video" and part.get("data"):
                video = base64.b64decode(part["data"])
    meta = strip(payload)
    (out / f"omni_{model}{tag}.json").write_text(json.dumps(meta, indent=1, ensure_ascii=False))
    if video is None:
        log(job, dict(event, result="refused" if payload.get("status") != "completed" else "no_video",
                      status=payload.get("status"), elapsed_ms=elapsed))
        raise NB3Error(f"no video (status {payload.get('status')})")
    path = out / f"omni_{model}{tag}.mp4"
    path.write_bytes(video)
    log(job, dict(event, result="ok", status=payload.get("status"), elapsed_ms=elapsed, bytes=len(video),
                  usage=meta.get("usage") or meta.get("usage_metadata") or meta.get("usageMetadata")))
    (out / "omni_box.json").write_text(json.dumps({"box": box, "plate": image.size}))
    print(f"{slug}: {path} ({len(video)} bytes, {elapsed / 1000:.0f}s)")
    return path


def keyframe(slug, index, pose, subject, cards=CARDS):
    job = cards / "jobs" / slug
    out = job / "review" / "spike" / "keys"
    out.mkdir(parents=True, exist_ok=True)
    monster = Image.open(job / "layers/monster.png").convert("RGBA")
    client = Client(*settings(), cache=cards / "cache")
    result = client.generate("body", monster, job, prompt=POSE_PROMPT.format(subject=subject, pose=pose),
                             label=f"spike:pose{index}").convert("RGBA")
    result.save(out / f"pose{index}.png")
    return result


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = parser.add_subparsers(dest="route", required=True)
    o = sub.add_parser("omni")
    o.add_argument("slug"); o.add_argument("--model", default="gemini-omni-1.2-flash")
    o.add_argument("--subject", required=True); o.add_argument("--action", required=True)
    o.add_argument("--duration", default="6s"); o.add_argument("--resolution", default="1080p"); o.add_argument("--tag", default="")
    k = sub.add_parser("key")
    k.add_argument("slug"); k.add_argument("index", type=int); k.add_argument("--subject", required=True)
    k.add_argument("--pose", required=True)
    args = parser.parse_args()
    try:
        if args.route == "omni":
            omni(args.slug, args.model, args.action, args.subject, args.duration, args.resolution, tag=args.tag)
        else:
            keyframe(args.slug, args.index, args.pose, args.subject)
    except (NB3Error, OSError, ValueError) as exc:
        sys.exit(str(exc))
