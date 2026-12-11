"""Gemini REST image client. Use 'models' to list models or a layer name to generate one."""
import argparse
import base64
import binascii
from dataclasses import dataclass
import hashlib
import http.client
from io import BytesIO
import json
import math
import os
from pathlib import Path
import re
import sys
import time
from urllib import error, parse, request

from PIL import Image, ImageOps, PngImagePlugin

if not __package__:
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from pipeline.common import CARDS, ROOT, atomic_path, lock
from pipeline.prompts import PROMPTS

BASE = "https://generativelanguage.googleapis.com/v1beta/models"
DEFAULT_MODEL = "gemini-nano-banana-3"
TRANSPARENT = ("monster", "body", "part")  # Layers requested with native alpha.
RATIOS = ((1, 1), (3, 4), (4, 3), (2, 3), (3, 2), (4, 5), (5, 4))


class NB3Error(RuntimeError):
    """Only locally constructed or sanitized explanations may reach the CLI."""

    def __init__(self, message, *, finish=""):
        super().__init__(message)
        self.finish = finish


class Refused(NB3Error):
    pass


def settings(path=ROOT / ".env"):
    values = {}
    if path.is_file():
        for line in path.read_text(encoding="utf-8").splitlines():
            name, sep, value = line.strip().removeprefix("export ").partition("=")
            if sep and name.strip() in ("NB3_MODEL", "GEMINI_API_KEY"):
                value = value.strip()
                if value[:1] in ("'", '"'):
                    value = value[1:].partition(value[0])[0]
                else:
                    value = value.partition(" #")[0].strip()
                values[name.strip()] = value
    key = os.environ.get("GEMINI_API_KEY", values.get("GEMINI_API_KEY", ""))
    model = os.environ.get("NB3_MODEL", values.get("NB3_MODEL", DEFAULT_MODEL))
    return key, model.removeprefix("models/")


@dataclass(frozen=True)
class Geometry:
    size: tuple
    padded_size: tuple
    padding: tuple  # Left, top, right, bottom in the submitted image.
    ratio: str

    @classmethod
    def for_size(cls, size):
        w, h = size
        p, q = min(RATIOS, key=lambda pair: abs(math.log((w / h) / (pair[0] / pair[1]))))
        scale = max((w + p - 1) // p, (h + q - 1) // q)
        dw, dh = p * scale - w, q * scale - h
        return cls(size, (w + dw, h + dh), (dw // 2, dh // 2, dw - dw // 2, dh - dh // 2), f"{p}:{q}")

    def restore(self, output):
        left, top, right, bottom = self.padding
        pw, ph = self.padded_size
        w, h = output.size
        x1, y1 = min(w - 1, round(left * w / pw)), min(h - 1, round(top * h / ph))
        x2, y2 = max(x1 + 1, round((pw - right) * w / pw)), max(y1 + 1, round((ph - bottom) * h / ph))
        return output.crop((x1, y1, x2, y2)).resize(self.size, Image.Resampling.LANCZOS)


def mirror_horizontal(image, left, right):
    while left or right:
        w, h = image.size
        l, r = min(left, w), min(right, w)
        reflected = ImageOps.mirror(image)
        extended = Image.new(image.mode, (l + w + r, h))
        extended.paste(reflected.crop((w - l, 0, w, h)), (0, 0))
        extended.paste(image, (l, 0))
        extended.paste(reflected.crop((0, 0, r, h)), (l + w, 0))
        image, left, right = extended, left - l, right - r
    return image


def pad_image(image, geometry):
    l, t, r, b = geometry.padding
    image = mirror_horizontal(image, l, r)
    if t or b:
        image = mirror_horizontal(image.transpose(Image.Transpose.TRANSPOSE), t, b)
        image = image.transpose(Image.Transpose.TRANSPOSE)
    return image


def pad_clear(image, geometry):
    """Transparent padding for cutouts: mirroring would duplicate limbs that touch the canvas edge."""
    l, t, _, _ = geometry.padding
    canvas = Image.new("RGBA", geometry.padded_size, (0, 0, 0, 0))
    canvas.paste(image.convert("RGBA"), (l, t))
    return canvas


def config_for(kind, geometry, size="2K"):
    config = {"imageSize": size, "aspectRatio": geometry.ratio}
    if kind in TRANSPARENT:
        config["background"] = "TRANSPARENT"
    return {"responseModalities": ["TEXT", "IMAGE"], "imageConfig": config}


def safe_image(image):
    # Strip ancillary PNG text, ICC, EXIF, and other provider/input metadata.
    mode = "RGBA" if image.has_transparency_data else "RGB"
    clean = image.convert(mode)
    clean.info.clear()
    return clean


def png_bytes(image):
    output = BytesIO()
    safe_image(image).save(output, format="PNG")
    return output.getvalue()


def summary(kind, size, model, reference):
    geometry = Geometry.for_size(size)
    return {"layer": kind, "model": model, "reference": reference, "size": size,
            "padded_size": geometry.padded_size, "padding_ltrb": geometry.padding,
            "config": config_for(kind, geometry), "prompt_prefix": PROMPTS[kind][:80]}


class TransportError(NB3Error):
    def __init__(self, message, retryable=False):
        super().__init__(message)
        self.retryable = retryable


class Client:
    def __init__(self, key, model, cache=CARDS / "cache"):
        if not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9._-]*", model) or (key and key in model):
            raise NB3Error("Invalid NB3_MODEL")
        self._key = key
        self.model = model
        self.cache = Path(cache)

    def scrub(self, text):
        return text.replace(self._key, "[REDACTED]") if self._key else text

    def exchange(self, url, body=None, timeout=180):
        if not self._key:
            raise NB3Error("GEMINI_API_KEY is missing")
        req = request.Request(url, data=body, headers={"Content-Type": "application/json"})
        # urllib must not forward credentials on redirects.
        req.add_unredirected_header("x-goog-api-key", self._key)
        try:
            with request.urlopen(req, timeout=timeout) as response:
                return json.load(response)
        except error.HTTPError as exc:
            code = exc.code
            exc.close()
            failure = TransportError(f"HTTP {code}", 500 <= code < 600)
        except error.URLError as exc:
            timeout = isinstance(exc.reason, TimeoutError)
            failure = TransportError("Request timed out" if timeout else "Network request failed", timeout)
        except TimeoutError:
            failure = TransportError("Request timed out", True)
        except (ValueError, OSError, TypeError, http.client.HTTPException):
            failure = TransportError("Invalid response or request")
        # Outside the handler so provider/request data never enters a traceback chain.
        raise failure

    def models(self):
        names, tokens = [], set()
        token = ""
        while True:
            url = BASE + ("?" + parse.urlencode({"pageToken": token}) if token else "")
            for attempt in (1, 2):
                try:
                    payload = self.exchange(url)
                    break
                except TransportError as exc:
                    if attempt == 2 or not exc.retryable:
                        raise
                    time.sleep(1)
            if not isinstance(payload, dict) or not isinstance(payload.get("models", []), list):
                raise NB3Error("Invalid ListModels response")
            for model in payload.get("models", []):
                if isinstance(model, dict) and isinstance(model.get("name"), str):
                    names.append(self.scrub(model["name"]))
            token = payload.get("nextPageToken")
            if not token:
                return names
            if not isinstance(token, str) or token in tokens or self._key in token:
                raise NB3Error("Invalid ListModels page token")
            tokens.add(token)

    def unpack(self, payload):
        if not isinstance(payload, dict):
            raise NB3Error("Invalid generateContent response")
        feedback = payload.get("promptFeedback") or {}
        candidates = payload.get("candidates") or []
        if not isinstance(candidates, list) or not isinstance(feedback, dict):
            raise NB3Error("Invalid generateContent candidate")
        candidate = candidates[0] if candidates else {}
        if not isinstance(candidate, dict):
            raise NB3Error("Invalid generateContent candidate")
        finish = self.scrub(str(candidate.get("finishReason") or ""))
        block = self.scrub(str(feedback.get("blockReason") or ""))
        # A safety stop takes precedence even if a partial image was returned.
        safety = ("SAFETY", "PROHIBITED", "BLOCKLIST", "SPII", "RECITATION", "MODEL_ARMOR",
                  "IMAGE_FILTER", "JAILBREAK")
        if block or any(word in finish for word in safety):
            return None, finish, block or finish
        content = candidate.get("content") or {}
        if not isinstance(content, dict) or not isinstance(content.get("parts", []), list):
            raise NB3Error("Invalid generateContent parts", finish=finish)
        for part in content.get("parts", []):
            if not isinstance(part, dict):
                raise NB3Error("Invalid generateContent part", finish=finish)
            inline = part.get("inlineData") or part.get("inline_data")
            if not isinstance(inline, dict) or not inline.get("data"):
                continue
            mime = inline.get("mimeType", inline.get("mime_type", "image/png"))
            if not isinstance(mime, str) or not mime.startswith("image/"):
                continue
            try:
                raw = base64.b64decode(inline["data"], validate=True)
                with Image.open(BytesIO(raw)) as image:
                    return safe_image(image), finish, ""
            except (OSError, ValueError, TypeError, binascii.Error):
                raise NB3Error("Invalid inline image", finish=finish) from None
        return None, finish, finish or "NO_IMAGE"

    def generate(self, kind, image, job, *, prompt=None, label=None, size="2K"):
        """`prompt` overrides PROMPTS[kind] for templated layers (pipeline/parts.py); `label` names the call in the log."""
        geometry = Geometry.for_size(image.size)
        data = png_bytes((pad_clear if kind in ("body", "part") else pad_image)(image, geometry))
        config = config_for(kind, geometry, size)
        prompt = PROMPTS[kind] if prompt is None else prompt
        identity = [self.model, prompt, hashlib.sha256(data).hexdigest(), config]
        digest = hashlib.sha256(json.dumps(identity, sort_keys=True, separators=(",", ":")).encode()).hexdigest()
        cached = self.cache / (digest + ".png")
        self.last_raw = cached          # full-resolution provider output (before restore), for experiments
        started = time.monotonic()

        def record(attempt, result, *, hit=False, finish="", reason=""):
            event = {"timestamp": time.time(), "layer": label or kind, "model": self.model, "request_hash": digest,
                     "elapsed_ms": round((time.monotonic() - started) * 1000), "attempt": attempt,
                     "cache_hit": hit, "result": result, "finishReason": finish, "reason": reason}
            with lock(job / ".calls.lock"), (job / "calls.jsonl").open("a", encoding="utf-8") as log:
                log.write(json.dumps(event, ensure_ascii=False) + "\n")

        with lock(cached.with_suffix(".lock")):
            if cached.is_file():
                try:
                    with Image.open(cached) as stored:
                        finish = self.scrub(str(stored.info.get("finishReason", "")))
                        result = geometry.restore(safe_image(stored))
                except (ValueError, OSError):
                    cached.unlink(missing_ok=True)
                else:
                    record(0, "ok", hit=True, finish=finish)
                    return result
            parts = [{"text": prompt}, {"inline_data": {"mime_type": "image/png",
                      "data": base64.b64encode(data).decode("ascii")}}]
            body = json.dumps({"contents": [{"parts": parts}], "generationConfig": config}).encode()
            for attempt in (1, 2):
                started = time.monotonic()
                try:
                    payload = self.exchange(f"{BASE}/{self.model}:generateContent", body)
                    output, finish, reason = self.unpack(payload)
                except NB3Error as exc:
                    record(attempt, "failed", reason=str(exc), finish=exc.finish)
                    if attempt == 2 or not isinstance(exc, TransportError) or not exc.retryable:
                        raise
                    time.sleep(1)
                    continue
                if output is None:
                    record(attempt, "refused", finish=finish, reason=reason)
                    raise Refused(f"{kind}: {reason} (no usable image)")
                info = PngImagePlugin.PngInfo()
                info.add_text("finishReason", finish)
                with atomic_path(cached) as temporary:
                    output.save(temporary, pnginfo=info)
                record(attempt, "ok", finish=finish)
                return geometry.restore(output)


    def compose(self, images, prompt, job, *, label, ratio="1:1", size="2K", transparent=True):
        """Generate one image from a prompt and several reference images (sent as given, unpadded).

        Cached and logged like generate(); returns the raw provider output at its own size."""
        datas = [png_bytes(image) for image in images]
        image_config = {"imageSize": size, "aspectRatio": ratio}
        if transparent:
            image_config["background"] = "TRANSPARENT"
        config = {"responseModalities": ["TEXT", "IMAGE"], "imageConfig": image_config}
        identity = [self.model, prompt, [hashlib.sha256(d).hexdigest() for d in datas], config]
        digest = hashlib.sha256(json.dumps(identity, sort_keys=True, separators=(",", ":")).encode()).hexdigest()
        cached = self.cache / (digest + ".png")
        started = time.monotonic()

        def record(attempt, result, *, hit=False, finish="", reason=""):
            event = {"timestamp": time.time(), "layer": label, "model": self.model, "request_hash": digest,
                     "elapsed_ms": round((time.monotonic() - started) * 1000), "attempt": attempt,
                     "cache_hit": hit, "result": result, "finishReason": finish, "reason": reason}
            with lock(job / ".calls.lock"), (job / "calls.jsonl").open("a", encoding="utf-8") as log:
                log.write(json.dumps(event, ensure_ascii=False) + "\n")

        with lock(cached.with_suffix(".lock")):
            if cached.is_file():
                try:
                    with Image.open(cached) as stored:
                        result = safe_image(stored)
                except (ValueError, OSError):
                    cached.unlink(missing_ok=True)
                else:
                    record(0, "ok", hit=True)
                    return result
            parts = [{"text": prompt}] + [{"inline_data": {"mime_type": "image/png",
                                           "data": base64.b64encode(d).decode("ascii")}} for d in datas]
            body = json.dumps({"contents": [{"parts": parts}], "generationConfig": config}).encode()
            for attempt in (1, 2):
                started = time.monotonic()
                try:
                    payload = self.exchange(f"{BASE}/{self.model}:generateContent", body, timeout=300)
                    output, finish, reason = self.unpack(payload)
                except NB3Error as exc:
                    record(attempt, "failed", reason=str(exc), finish=exc.finish)
                    if attempt == 2 or not isinstance(exc, TransportError) or not exc.retryable:
                        raise
                    time.sleep(1)
                    continue
                if output is None:
                    record(attempt, "refused", finish=finish, reason=reason)
                    raise Refused(f"{label}: {reason} (no usable image)")
                info = PngImagePlugin.PngInfo()
                info.add_text("finishReason", finish)
                with atomic_path(cached) as temporary:
                    output.save(temporary, pnginfo=info)
                record(attempt, "ok", finish=finish)
                return output


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("command", choices=("models", *PROMPTS))
    parser.add_argument("image", type=Path, nargs="?")
    parser.add_argument("--output", type=Path)
    parser.add_argument("--job", type=Path, help="directory for calls.jsonl; defaults to the input directory")
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()
    client = Client(*settings())
    if args.command == "models":
        if args.dry_run:
            print("GET " + BASE)
        else:
            print("\n".join(client.models()))
        return
    if args.image is None or (not args.dry_run and args.output is None):
        parser.error("Generation requires an input image and --output (optional in --dry-run)")
    with Image.open(args.image) as image:
        if args.dry_run:
            print(json.dumps(summary(args.command, image.size, client.model, "input image")))
            return
        result = client.generate(args.command, image, args.job or args.image.parent)
    with atomic_path(args.output) as temporary:
        result.save(temporary, format="PNG")


if __name__ == "__main__":
    try:
        main()
    except (NB3Error, OSError, ValueError) as exc:
        sys.exit(str(exc))
