import base64
import contextlib
from io import BytesIO, StringIO
import json
import os
from pathlib import Path
from tempfile import TemporaryDirectory
import traceback
import unittest
from unittest.mock import patch
from urllib.error import HTTPError, URLError

from PIL import Image, PngImagePlugin

from pipeline.nb3 import Client, Geometry, NB3Error, Refused, pad_image, png_bytes, settings
from pipeline.prompts import MONSTER


def response(payload):
    return BytesIO(json.dumps(payload).encode())


def candidate(image, finish="STOP", metadata=None):
    output = BytesIO()
    image.save(output, format="PNG", pnginfo=metadata)
    part = {"inlineData": {"mimeType": "image/png", "data": base64.b64encode(output.getvalue()).decode()}}
    return {"candidates": [{"finishReason": finish, "content": {"parts": [{"text": "done"}, part]}}]}


class GeometryTests(unittest.TestCase):
    def test_reflection_and_round_trip_at_native_and_double_scale(self):
        for size in ((13, 17), (17, 13), (3, 18), (1, 38), (23, 1), (16, 16), (988, 1086)):
            with self.subTest(size=size):
                geometry = Geometry.for_size(size)
                p, q = map(int, geometry.ratio.split(":"))
                image = Image.linear_gradient("L").resize(size).convert("RGBA")
                padded = pad_image(image, geometry)
                self.assertEqual(padded.width * q, padded.height * p)
                self.assertEqual(geometry.restore(padded).tobytes(), image.tobytes())
                self.assertEqual(geometry.restore(padded.resize(tuple(n * 2 for n in padded.size))).size, size)
        # An asymmetric pattern makes mirror vs constant edge fill distinguishable.
        image = Image.frombytes("L", (3, 1), bytes((12, 49, 80)))
        padded = pad_image(image, Geometry((3, 1), (7, 1), (2, 0, 2, 0), "7:1"))
        self.assertEqual(list(padded.tobytes()), [49, 12, 12, 49, 80, 80, 49])

    def test_restoration_uses_output_scale_for_asymmetric_padding(self):
        geometry = Geometry.for_size((11, 19))
        padded = Image.new("RGB", tuple(n * 3 for n in geometry.padded_size), "blue")
        left, top, _, _ = geometry.padding
        padded.paste("red", (3 * left, 3 * top, 3 * (left + 11), 3 * (top + 19)))
        self.assertEqual(geometry.restore(padded).getcolors(), [(209, (255, 0, 0))])


class ClientTests(unittest.TestCase):
    def setUp(self):
        self.root = Path(self.enterContext(TemporaryDirectory()))
        self.key = "test-private-marker-AA3g7"
        self.client = Client(self.key, "mock-image-model", self.root / "cache")
        self.job = self.root / "job"
        self.http = self.enterContext(patch("pipeline.nb3.request.urlopen"))
        self.sleep = self.enterContext(patch("pipeline.nb3.time.sleep"))
        self.art = Image.new("RGB", (13, 15), "green")
        self.geometry = Geometry.for_size(self.art.size)
        self.result = Image.new("RGBA", self.geometry.padded_size, (4, 5, 6, 218))

    def generate(self):
        return self.client.generate("monster", self.art, self.job)

    def logs(self):
        return [json.loads(line) for line in (self.job / "calls.jsonl").read_text().splitlines()]

    def http_error(self, code):
        return HTTPError("https://example.invalid/", code, self.key, {}, BytesIO(self.key.encode()))

    def test_wire_contract_and_persistent_cache(self):
        self.http.return_value = response(candidate(self.result))
        result = self.generate()
        self.assertEqual((result.mode, result.size), ("RGBA", self.art.size))
        req = self.http.call_args.args[0]
        self.assertTrue(req.full_url.endswith("/models/mock-image-model:generateContent"))
        self.assertEqual(req.get_method(), "POST")
        self.assertEqual(req.get_header("X-goog-api-key"), self.key)
        self.assertNotIn(self.key, req.full_url)
        self.assertNotIn(self.key.encode(), req.data)
        payload = json.loads(req.data)
        self.assertEqual(payload["generationConfig"], {"responseModalities": ["TEXT", "IMAGE"],
                         "imageConfig": {"imageSize": "2K", "aspectRatio": self.geometry.ratio, "background": "TRANSPARENT"}})
        text, inline = payload["contents"][0]["parts"]
        self.assertEqual(text["text"], MONSTER)
        self.assertEqual(base64.b64decode(inline["inline_data"]["data"]), png_bytes(pad_image(self.art, self.geometry)))
        cached = Client("", self.client.model, self.client.cache).generate("monster", self.art, self.job)
        self.assertEqual(cached.tobytes(), result.tobytes())
        self.assertEqual(self.http.call_count, 1)
        first, second = self.logs()
        self.assertEqual(first["request_hash"], second["request_hash"])
        self.assertEqual([first["cache_hit"], second["cache_hit"]], [False, True])
        self.assertEqual(second["finishReason"], "STOP")

    def test_compose_sends_every_reference_and_caches(self):
        self.http.side_effect = lambda *args, **kwargs: response(candidate(self.result))
        refs = [Image.new("RGB", (5, 7), "red"), Image.new("RGB", (9, 4), "blue")]
        result = self.client.compose(refs, "prompt", self.job, label="full:0", ratio="4:5")
        self.assertEqual(result.size, self.result.size)
        payload = json.loads(self.http.call_args.args[0].data)
        text, *inline = payload["contents"][0]["parts"]
        self.assertEqual(text["text"], "prompt")
        self.assertEqual([base64.b64decode(p["inline_data"]["data"]) for p in inline], [png_bytes(r) for r in refs])
        self.assertEqual(payload["generationConfig"]["imageConfig"],
                         {"imageSize": "2K", "aspectRatio": "4:5", "background": "TRANSPARENT"})
        again = self.client.compose(refs, "prompt", self.job, label="full:0", ratio="4:5")
        self.assertEqual(again.tobytes(), result.tobytes())
        self.assertEqual(self.http.call_count, 1)
        self.assertEqual([e["cache_hit"] for e in self.logs()], [False, True])
        self.client.compose(refs[::-1], "prompt", self.job, label="full:1", ratio="4:5")
        self.assertEqual(self.http.call_count, 2)

    def test_changed_input_and_model_have_new_cache_keys(self):
        self.http.side_effect = lambda *args, **kwargs: response(candidate(self.result))
        self.generate()
        self.art.putpixel((0, 0), (0, 0, 0))
        self.generate()
        Client(self.key, "another-model", self.client.cache).generate("monster", self.art, self.job)
        self.assertEqual(len({line["request_hash"] for line in self.logs()}), 3)

    def test_transient_failures_retry_the_same_body_once(self):
        for failure in (self.http_error(503), TimeoutError(self.key), URLError(TimeoutError(self.key))):
            with self.subTest(error=type(failure).__name__):
                self.http.reset_mock()
                self.art.putpixel((0, 0), (self.art.getpixel((0, 0))[0] + 1, 0, 0))
                self.http.side_effect = [failure, response(candidate(self.result))]
                self.generate()
                first, second = self.http.call_args_list
                self.assertEqual(first.args[0].data, second.args[0].data)
                self.assertEqual([line["result"] for line in self.logs()[-2:]], ["failed", "ok"])

    def test_exhausted_5xx_and_all_4xx(self):
        for code in (500, 400, 403, 429):
            with self.subTest(code=code):
                self.http.reset_mock()
                count = 2 if code == 500 else 1
                self.http.side_effect = [self.http_error(code) for _ in range(count)]
                with self.assertRaisesRegex(NB3Error, f"HTTP {code}"):
                    self.generate()
                self.assertEqual(self.http.call_count, count)

    def test_safety_precedes_image_and_empty_stop_is_refused(self):
        for payload, reason in (
            (candidate(self.result, "IMAGE_SAFETY"), "IMAGE_SAFETY"),
            ({"promptFeedback": {"blockReason": "PROHIBITED_CONTENT"}}, "PROHIBITED_CONTENT"),
            ({"candidates": [{"finishReason": "STOP", "content": {"parts": [{"text": "no image"}]}}]}, "STOP"),
            ({}, "NO_IMAGE"),
        ):
            self.http.reset_mock()
            self.http.return_value = response(payload)
            with self.assertRaises(Refused):
                self.generate()
            self.assertEqual(self.http.call_count, 1)
            self.assertEqual((self.logs()[-1]["reason"], self.logs()[-1]["result"]), (reason, "refused"))

    def test_secrets_absent_from_output_exception_chain_log_and_cache(self):
        out, err = StringIO(), StringIO()
        metadata = PngImagePlugin.PngInfo()
        metadata.add_text("Comment", self.key)
        self.http.side_effect = [self.http_error(403),
                                 response({"promptFeedback": {"blockReason": "SAFETY " + self.key}}),
                                 response(candidate(self.result, "STOP " + self.key, metadata))]
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
            for _ in range(2):
                try:
                    self.generate()
                except NB3Error as exc:
                    self.assertNotIn(self.key, "".join(traceback.format_exception(exc)))
                else:
                    self.fail("Expected a sanitized failure")
            self.generate().save(self.root / "result.png")
        self.assertNotIn(self.key, out.getvalue() + err.getvalue())
        for path in self.root.rglob("*"):
            if path.is_file():
                self.assertNotIn(self.key, path.name)
                self.assertNotIn(self.key.encode(), path.read_bytes())
        with self.assertRaisesRegex(NB3Error, "Invalid NB3_MODEL"):
            Client(self.key, "echo-" + self.key)

    def test_list_models_paginates_and_uses_header(self):
        self.http.side_effect = [response({"models": [{"name": "models/a"}], "nextPageToken": "next token"}),
                                 response({"models": [{"name": "models/b"}]})]
        self.assertEqual(self.client.models(), ["models/a", "models/b"])
        for call in self.http.call_args_list:
            self.assertEqual(call.args[0].get_method(), "GET")
            self.assertEqual(call.args[0].get_header("X-goog-api-key"), self.key)
        self.assertIn("pageToken=next+token", self.http.call_args.args[0].full_url)

    def test_dotenv_and_environment_precedence(self):
        path = self.root / ".env"
        path.write_text("export GEMINI_API_KEY='from file' # private\nNB3_MODEL=models/example\n")
        with patch.dict(os.environ, {}, clear=True):
            self.assertEqual(settings(path), ("from file", "example"))
            os.environ["GEMINI_API_KEY"] = "from shell"
            self.assertEqual(settings(path), ("from shell", "example"))
