import base64
from contextlib import redirect_stderr, redirect_stdout
from io import BytesIO, StringIO
import json
from pathlib import Path
import re
from tempfile import TemporaryDirectory
from threading import Barrier
import unittest
from unittest.mock import patch

from PIL import Image, ImageDraw

from pipeline.build_index import build_index
from pipeline.common import read_json, ROOT
from pipeline.fetch import Fetcher
from pipeline.nb3 import Client, Refused, png_bytes
from pipeline.prepare import EARLY, MODERN, bbox, detect_art, make_ui, prepare
from pipeline.prompts import PROMPTS
from pipeline.run_all import run_all
from pipeline.split import alignment, split


class ArtifactTests(unittest.TestCase):
    def setUp(self):
        self.cards = Path(self.enterContext(TemporaryDirectory()))
        self.enterContext(redirect_stdout(StringIO()))
        (self.cards / "source-hd").mkdir()
        self.entry = {"slug": "fixture", "source": "Fixture-E-JP-C.png", "name_ja": "A", "name_zh": "甲",
                      "rarity": "C", "attribute": "DARK", "art_rect": [9, 12, 35, 37]}
        self.job = self.cards / "jobs" / "fixture"
        self.client = Client("offline-only", "offline-model", self.cards / "cache")
        self.enterContext(patch("pipeline.split.settings", return_value=("", "offline-model")))
        self.http = self.enterContext(patch("pipeline.nb3.request.urlopen", side_effect=AssertionError("unmocked HTTP")))
        self.fetch_http = self.enterContext(patch("pipeline.fetch.urlopen", side_effect=AssertionError("unmocked HTTP")))
        scan = Image.new("RGBA", (54, 68), "#cd9081")
        art = Image.new("RGB", (35, 37), "#164220")
        ImageDraw.Draw(art).rectangle((4, 7, 28, 31), fill="#9a2014")
        scan.paste(art, (9, 12))
        scan.putpixel((0, 0), (89, 73, 12, 0))
        scan.save(self.cards / "source-hd" / self.entry["source"])
        (self.cards / "manifest.json").write_text(json.dumps({"cards": [self.entry]}))

    def test_prepare_preserves_every_rgb_and_external_alpha(self):
        data = prepare(self.entry, self.cards)
        self.assertEqual(data["art_rect"], self.entry["art_rect"])
        with Image.open(self.job / "source.png") as source, Image.open(self.job / "layers/ui.png") as ui:
            self.assertEqual((source.mode, ui.mode), ("RGBA", "RGBA"))
            self.assertEqual(source.convert("RGB").tobytes(), ui.convert("RGB").tobytes())
            expected = source.getchannel("A")
            x, y, r, b = bbox(data["art_rect"])
            ImageDraw.Draw(expected).rectangle((x, y, r - 1, b - 1), fill=0, outline=128, width=1)
            self.assertEqual(ui.getchannel("A").tobytes(), expected.tobytes())
            with Image.open(self.job / "art.png") as art:
                self.assertEqual(source.crop((x, y, r, b)).convert("RGB").tobytes(), art.tobytes())
        self.assertTrue((self.job / "review/rect.png").is_file())

    def test_ui_antialias_multiplies_existing_alpha(self):
        ui = make_ui(Image.new("RGBA", (5, 5), (12, 15, 32, 102)), [1, 1, 3, 3])
        self.assertEqual(ui.getpixel((1, 1)), (12, 15, 32, 51))
        self.assertEqual(ui.getpixel((2, 2)), (12, 15, 32, 0))

    def test_detector_follows_shifted_inner_edge_of_bevel(self):
        for layout in (EARLY, MODERN):
            w, h = 700, 1000
            x, y, r, b = [round(a * n) + d for a, n, d in
                          zip(layout.window, (w, h, w, h), (3, 4, -2, -3))]
            card = Image.new("RGB", (w, h), "#996e4a")
            draw = ImageDraw.Draw(card)
            draw.rectangle((x - 14, y - 14, r + 13, b + 13), fill="#b3babf")
            draw.rectangle((x, y, r - 1, b - 1), fill="#235c88")
            self.assertEqual(detect_art(card, layout), [x, y, r - x, b - y])

    def test_dry_run_leaves_prepared_job_unmodified_and_avoids_http(self):
        prepare(self.entry, self.cards)
        original = (self.job / "card.json").read_bytes()
        out = StringIO()
        with redirect_stdout(out):
            split(self.entry, cards=self.cards, client=self.client, dry_run=True)
        rows = [json.loads(line) for line in out.getvalue().splitlines()]
        self.assertEqual([row["layer"] for row in rows], list(PROMPTS))
        for row in rows:
            self.assertEqual(row["prompt_prefix"], PROMPTS[row["layer"]][:80])
            self.assertEqual(row["padded_size"], [37, 37])
        self.http.assert_not_called()
        self.assertFalse((self.job / "calls.jsonl").exists())
        self.assertFalse((self.cards / "cache").exists())
        self.assertEqual((self.job / "card.json").read_bytes(), original)

    def test_parallel_split_uses_final_monster_reference_and_resumes_from_cache(self):
        prepare(self.entry, self.cards)
        barrier = Barrier(2, timeout=5)
        sent = []

        def transport(req, timeout):
            payload = json.loads(req.data)
            text, data = payload["contents"][0]["parts"]
            kind = next(k for k, v in PROMPTS.items() if v == text["text"])
            with Image.open(BytesIO(base64.b64decode(data["inline_data"]["data"]))) as supplied:
                image = supplied.copy()
            sent.append((kind, image.mode, image.size))
            if kind != "structure":
                barrier.wait()
            if kind == "background":
                image = Image.new("RGB", image.size, "#164220")
            elif kind == "monster":
                image = Image.new("RGBA", image.size)
                ImageDraw.Draw(image).rectangle((5, 7, 29, 31), fill="#9a2014")
            else:
                self.assertEqual(image.getpixel((0, 0)), (0, 0, 0, 0))
                self.assertEqual(image.getpixel((5, 7)), (154, 32, 20, 255))
                image = image.getchannel("A")
            inline = {"mimeType": "image/png", "data": base64.b64encode(png_bytes(image)).decode()}
            return BytesIO(json.dumps({"candidates": [{"content": {"parts": [{"inlineData": inline}]},
                                                        "finishReason": "STOP"}]}).encode())

        self.http.side_effect = transport
        status = split(self.entry, cards=self.cards, client=self.client)
        self.assertEqual(status["status"], "layered")
        self.assertEqual(status["review"]["alignment_mae"], 0.0)
        self.assertEqual(sent[-1], ("structure", "RGBA", (37, 37)))
        for filename, mode in (("layers/background.png", "RGB"), ("layers/monster.png", "RGBA"),
                               ("layers/structure.png", "L"), ("review/black.png", "RGB"),
                               ("review/white.png", "RGB"), ("review/difference.png", "RGB")):
            with Image.open(self.job / filename) as image:
                self.assertEqual((image.mode, image.size), (mode, (35, 37)))
        self.assertEqual(prepare(self.entry, self.cards)["status"], "layered")
        self.assertEqual(build_index(self.cards)[0]["status"], "layered")
        split(self.entry, cards=self.cards, client=self.client)
        self.assertEqual(self.http.call_count, 3)
        logs = [json.loads(line) for line in (self.job / "calls.jsonl").read_text().splitlines()]
        self.assertEqual(sum(line["cache_hit"] for line in logs), 3)
        # A changed crop invalidates the old generated/review set.
        prepare(dict(self.entry, art_rect=[9, 12, 34, 36]), self.cards)
        self.assertFalse((self.job / "layers/monster.png").exists())
        self.assertEqual(read_json(self.job / "card.json")["status"], "prepared")

    def test_refusal_persists_card_state_and_skips_structure(self):
        prepare(self.entry, self.cards)
        self.http.side_effect = lambda *a, **k: BytesIO(b'{"promptFeedback":{"blockReason":"SAFETY"}}')
        with self.assertRaises(Refused):
            split(self.entry, cards=self.cards, client=self.client)
        self.assertEqual(self.http.call_count, 2)
        meta = read_json(self.job / "card.json")
        self.assertEqual(meta["status"], "refused")
        self.assertIn("SAFETY", meta["review"]["notes"][0])
        self.assertFalse((self.job / "layers/structure.png").exists())

    def test_misaligned_layer_is_saved_without_repair_and_flagged_for_review(self):
        prepare(self.entry, self.cards)
        bg = Image.new("RGB", (35, 37), "#164220")
        monster = Image.new("RGBA", bg.size)
        ImageDraw.Draw(monster).rectangle((7, 7, 31, 31), fill="#9a2014")
        layers = {"background": bg, "monster": monster, "structure": monster.getchannel("A")}
        with patch.object(self.client, "generate", side_effect=lambda kind, *_: layers[kind]):
            meta = split(self.entry, cards=self.cards, client=self.client)
        self.assertEqual(meta["status"], "needs_review")
        self.assertAlmostEqual(meta["review"]["bbox_offset"], 3 / 35)
        with Image.open(self.job / "layers/monster.png") as saved:
            self.assertEqual(saved.tobytes(), monster.tobytes())

    def test_fetch_downloads_exact_file_and_spaces_requests(self):
        path = self.cards / "source-hd" / self.entry["source"]
        expected = path.read_bytes()
        path.unlink()
        metadata = {"query": {"pages": {"17": {"imageinfo": [{"url": "https://example.invalid/file.png"}]}}}}
        self.fetch_http.side_effect = [BytesIO(json.dumps(metadata).encode()), BytesIO(expected)]
        with patch("pipeline.fetch.time.monotonic", side_effect=[42., 42.25, 43.]), patch("pipeline.fetch.time.sleep") as sleep:
            Fetcher().fetch(self.entry, self.cards)
        sleep.assert_called_once_with(.75)
        self.assertIn("card-research", self.fetch_http.call_args_list[0].args[0].get_header("User-agent"))
        self.assertEqual(path.read_bytes(), expected)
        Fetcher().fetch(self.entry, self.cards)
        self.assertEqual(self.fetch_http.call_count, 2)

    def test_run_all_continues_after_bad_scan(self):
        broken = dict(self.entry, slug="bad", source="Bad.png")
        (self.cards / "source-hd" / "Bad.png").write_bytes(b"not an image")
        (self.cards / "manifest.json").write_text(json.dumps({"cards": [broken, self.entry]}))
        with redirect_stderr(StringIO()):
            self.assertEqual(run_all(cards=self.cards, dry_run=True), 1)
        self.assertEqual([c["status"] for c in read_json(self.cards / "jobs/index.json")], ["failed", "prepared"])
        self.http.assert_not_called()


class AlignmentTests(unittest.TestCase):
    def layers(self, color=160, shift=0):
        bg = Image.new("RGB", (100, 100), "black")
        art = bg.copy()
        ImageDraw.Draw(art).rectangle((20, 20, 79, 79), fill=(160, 160, 160))
        monster = Image.new("RGBA", art.size)
        ImageDraw.Draw(monster).rectangle((20 + shift, 20, 79 + shift, 79), fill=(color, color, color, 255))
        return art, bg, monster

    def test_mae_uses_only_alpha_above_half_and_strict_limit(self):
        for delta, above in ((30, False), (31, True)):
            art, bg, monster = self.layers(160 + delta)
            monster.putpixel((0, 0), (255, 255, 255, 127))
            review, _ = alignment(art, bg, monster)
            self.assertAlmostEqual(review["alignment_mae"], delta / 255)
            self.assertEqual(bool(review["notes"]), above)

    def test_bbox_uses_each_axis_and_strict_two_percent(self):
        for shift, above in ((0, False), (2, False), (3, True)):
            review, _ = alignment(*self.layers(shift=shift))
            self.assertEqual(review["bbox_offset"], shift / 100)
            self.assertLess(review["alignment_mae"], .12)
            self.assertEqual(bool(review["notes"]), above)

    def test_empty_alpha_requires_review(self):
        art, bg, monster = self.layers()
        monster.putalpha(10)
        review, _ = alignment(art, bg, monster)
        self.assertIsNone(review["alignment_mae"])
        self.assertTrue(review["notes"])

    def test_prompts_match_spec_soft_wrapping(self):
        spec = (ROOT / "SPEC.md").read_text()
        for kind, actual in PROMPTS.items():
            match = re.search(r"^- \*\*" + kind + r"\*\*：(.*(?:\n  [^\n]+)*)", spec, flags=re.M)
            self.assertEqual(" ".join(match[1].split()), actual)
