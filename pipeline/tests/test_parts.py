import base64
from contextlib import redirect_stdout
from io import BytesIO, StringIO
import json
from pathlib import Path
import re
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch

import numpy as np
from PIL import Image, ImageDraw

from pipeline.common import ROOT, read_json
from pipeline.nb3 import Client, Geometry, Refused, config_for, pad_clear, png_bytes
from pipeline.parts import body_prompt, derive, load_rig, part_prompt, parts, premul
from pipeline.prompts import PART_PROMPTS

SIZE = (64, 60)
BODY_COLOR, WING_COLOR, CLAW_COLOR = (200, 40, 40, 255), (40, 60, 220, 255), (250, 220, 30, 255)
RIG = {"subject": "a test creature", "remove": "the wing", "reveal": "the body",
       "parts": [{"id": "wing", "region": [[0, 0], [1, 0], [1, .55], [0, .55]], "close": .15}]}


def figure():
    """Body (red) with a wing (blue) above it; a claw (yellow, part of the body) covers the middle of the wing."""
    monster = Image.new("RGBA", SIZE)
    draw = ImageDraw.Draw(monster)
    draw.rectangle((20, 30, 44, 56), fill=BODY_COLOR)
    for y in range(32, 56, 4):
        draw.line((20, y, 44, y), fill=(90, 10, 10, 255), width=2)   # texture, so a shifted body is detectable
    draw.rectangle((4, 6, 56, 28), fill=WING_COLOR)
    draw.rectangle((28, 12, 34, 22), fill=CLAW_COLOR)
    body = Image.new("RGBA", SIZE)
    draw = ImageDraw.Draw(body)
    draw.rectangle((20, 24, 44, 56), fill=BODY_COLOR)   # reconstructed shoulder behind the wing
    for y in range(32, 56, 4):
        draw.line((20, y, 44, y), fill=(90, 10, 10, 255), width=2)
    draw.rectangle((28, 12, 34, 22), fill=CLAW_COLOR)
    return monster, body


class DeriveTests(unittest.TestCase):
    def test_parts_are_exact_scan_pixels_and_rest_pose_reproduces_monster(self):
        monster, body = figure()
        body_final, derived, review, comp = derive(monster, body, json.loads(json.dumps(RIG)))
        (part, filled, core, holes), = derived
        self.assertEqual(part["id"], "wing")
        wing = np.asarray(monster)[..., 2] == 220
        self.assertTrue((core[wing] > .5).all())
        # Visible wing pixels are the original pixels, not a regenerated copy.
        np.testing.assert_allclose(filled[wing][:, :3] * 255, np.asarray(monster)[wing][:, :3], atol=1)
        # The claw occluding the wing is not part of the wing's front pass but is filled behind the body.
        claw = np.asarray(monster)[..., 0] == 250
        self.assertTrue((core[claw] == 0).all())
        self.assertTrue((holes[claw] > 0).all())
        np.testing.assert_allclose(filled[claw][:, :3] * 255, np.array(WING_COLOR[:3]) * np.ones((claw.sum(), 1)), atol=2)
        self.assertLess(review["rest_mae"], 1e-3)
        self.assertLess(review["body_mae"], 1e-3)
        self.assertEqual(review["notes"], [])
        # The final body keeps the claw and the generated shoulder hidden behind the wing.
        self.assertGreater(body_final[26, 30, 3], .99)
        np.testing.assert_allclose(premul(np.asarray(monster, np.float32) / 255)[~wing], comp[~wing], atol=2e-3)

    def test_region_limits_the_part_and_empty_regions_are_reported(self):
        monster, body = figure()
        rig = dict(RIG, parts=[{"id": "wing", "region": [[0, 0], [.5, 0], [.5, .55], [0, .55]]},
                               {"id": "tail", "region": [[0, .9], [1, .9], [1, 1], [0, 1]]}])
        _, derived, review, _ = derive(monster, body, rig)
        wing_core = derived[0][2]
        self.assertTrue((wing_core[:, 34:] == 0).all())
        self.assertGreater(wing_core[:, :30].sum(), 100)
        self.assertTrue(any("tail" in note for note in review["notes"]))

    def test_body_drift_outside_parts_needs_review(self):
        monster, body = figure()
        shifted = Image.new("RGBA", SIZE)
        shifted.paste(body, (0, 2))                           # generator moved the body down
        _, _, review, _ = derive(monster, shifted, RIG)
        self.assertGreater(review["body_mae"], .12)
        self.assertTrue(review["notes"])

    def test_keep_colors_leave_matching_pixels_on_the_body(self):
        monster, body = figure()
        rig = dict(RIG, parts=[dict(RIG["parts"][0], keep_colors=[[list(WING_COLOR[:3]), 30]])])
        _, derived, _, _ = derive(monster, body, rig)
        self.assertEqual(derived[0][2].sum(), 0)


class RigTests(unittest.TestCase):
    def setUp(self):
        self.dir = Path(self.enterContext(TemporaryDirectory()))

    def write(self, rig):
        (self.dir / "x.json").write_text(json.dumps(rig))

    def test_validation(self):
        bad = [dict(RIG, parts=[]),
               dict(RIG, parts=[RIG["parts"][0], RIG["parts"][0]]),
               dict(RIG, parts=[dict(RIG["parts"][0], id=f"p{i}") for i in range(5)]),
               dict(RIG, parts=[dict(RIG["parts"][0], region=[[0, 0], [1, 1]])]),
               dict(RIG, parts=[dict(RIG["parts"][0], fill="magic")]),
               dict(RIG, parts=[dict(RIG["parts"][0], fill="nb3")]),
               {k: v for k, v in RIG.items() if k != "reveal"}]
        for rig in bad:
            with self.subTest(rig=rig):
                self.write(rig)
                with self.assertRaises(ValueError):
                    load_rig("x", self.dir)
        self.write(RIG)
        self.assertEqual(load_rig("x", self.dir)["parts"][0]["id"], "wing")
        self.assertIsNone(load_rig("missing", self.dir))

    def test_committed_rigs_are_valid(self):
        rigs = sorted((ROOT / "cards/rigs").glob("*.json"))
        self.assertTrue(rigs)
        for path in rigs:
            with self.subTest(rig=path.name):
                self.assertTrue(load_rig(path.stem, path.parent))

    def test_prompt_templates_match_spec(self):
        spec = (ROOT / "SPEC.md").read_text()
        for kind, actual in PART_PROMPTS.items():
            match = re.search(r"^- \*\*" + kind + r"\*\*：(.*(?:\n  [^\n]+)*)", spec, flags=re.M)
            self.assertIsNotNone(match, kind)
            self.assertEqual(" ".join(match[1].split()), actual)
        prompt = body_prompt(RIG)
        self.assertIn("Remove the wing completely", prompt)
        self.assertNotIn("{", prompt)
        self.assertNotIn("{", part_prompt(RIG, {"part": "the wing", "exclude": "the claw"}))


class PipelineTests(unittest.TestCase):
    def setUp(self):
        self.cards = Path(self.enterContext(TemporaryDirectory()))
        self.enterContext(redirect_stdout(StringIO()))
        self.job = self.cards / "jobs" / "fixture"
        (self.job / "layers").mkdir(parents=True)
        (self.cards / "rigs").mkdir()
        (self.cards / "rigs" / "fixture.json").write_text(json.dumps(RIG))
        self.monster, self.body = figure()
        self.monster.save(self.job / "layers/monster.png")
        (self.job / "card.json").write_text(json.dumps({"slug": "fixture", "status": "layered", "layers": {}}))
        self.client = Client("offline-only", "offline-model", self.cards / "cache")
        self.http = self.enterContext(patch("pipeline.nb3.request.urlopen", side_effect=AssertionError("unmocked HTTP")))

    def test_body_call_uses_transparent_padding_and_publishes_parts(self):
        sent = []

        def transport(req, timeout):
            payload = json.loads(req.data)
            text, data = payload["contents"][0]["parts"]
            with Image.open(BytesIO(base64.b64decode(data["inline_data"]["data"]))) as supplied:
                sent.append((text["text"], supplied.convert("RGBA"), payload["generationConfig"]))
            geometry = Geometry.for_size(SIZE)
            out = pad_clear(self.body, geometry)
            inline = {"mimeType": "image/png", "data": base64.b64encode(png_bytes(out)).decode()}
            return BytesIO(json.dumps({"candidates": [{"content": {"parts": [{"inlineData": inline}]},
                                                        "finishReason": "STOP"}]}).encode())

        self.http.side_effect = transport
        result = parts({"slug": "fixture"}, cards=self.cards, client=self.client)
        (prompt, image, config), = sent
        self.assertEqual(prompt, body_prompt(RIG))
        self.assertEqual(config["imageConfig"]["background"], "TRANSPARENT")
        self.assertEqual(image.size, (64, 64))
        self.assertEqual(image.getpixel((0, 1))[3], 0)          # padding is transparent, not mirrored
        self.assertEqual(result["status"], "ok")
        meta = read_json(self.job / "card.json")
        self.assertEqual(meta["status"], "layered")              # the card's own status is untouched
        item, = meta["parts"]["items"]
        self.assertEqual((item["id"], item["image"], item["core"]), ("wing", "layers/parts/wing.png", "layers/parts/wing_core.png"))
        for name in ("body.png", "body_raw.png", "wing.png", "wing_core.png"):
            self.assertTrue((self.job / "layers/parts" / name).is_file())
        self.assertTrue((self.job / "review/parts.jpg").is_file())
        log, = [json.loads(line) for line in (self.job / "calls.jsonl").read_text().splitlines()]
        self.assertEqual((log["layer"], log["result"]), ("parts:body", "ok"))

    def test_refusal_is_recorded_without_retrying_another_prompt(self):
        self.http.side_effect = lambda *a, **k: BytesIO(b'{"promptFeedback":{"blockReason":"SAFETY"}}')
        with self.assertRaises(Refused):
            parts({"slug": "fixture"}, cards=self.cards, client=self.client)
        self.assertEqual(self.http.call_count, 1)
        self.assertEqual(read_json(self.job / "card.json")["parts"]["status"], "refused")
        self.assertFalse((self.job / "layers/parts").exists())

    def test_cards_without_rig_are_skipped_and_dry_run_is_offline(self):
        self.assertIsNone(parts({"slug": "other"}, cards=self.cards, client=self.client))
        out = StringIO()
        with redirect_stdout(out):
            parts({"slug": "fixture"}, cards=self.cards, client=self.client, dry_run=True)
        self.assertEqual(json.loads(out.getvalue())["prompt"], body_prompt(RIG))
        self.http.assert_not_called()

    def test_transparent_kinds(self):
        geometry = Geometry.for_size(SIZE)
        for kind, transparent in (("monster", True), ("body", True), ("part", True), ("background", False)):
            self.assertEqual("background" in config_for(kind, geometry)["imageConfig"], transparent)


if __name__ == "__main__":
    unittest.main()
