import json
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch

import numpy as np
from PIL import Image

from pipeline import pixi3d_layers as P


class NormalMapTest(unittest.TestCase):
    def test_slope_up_tilts_normal_up(self):
        # height grows toward the bottom of the image: the surface faces up (+Y, glTF green up)
        h = np.tile(np.linspace(0, 1, 32, dtype=np.float32)[:, None], (1, 32))
        n = P.normal_map(h, 20.0).astype(np.float32) / 255 * 2 - 1
        self.assertGreater(n[16, 16, 1], .2)
        self.assertAlmostEqual(float(n[16, 16, 0]), 0, delta=.02)

    def test_flat_is_straight_out(self):
        n = P.normal_map(np.zeros((8, 8), np.float32), 20.0)
        self.assertEqual(tuple(n[4, 4]), (127, 127, 255))


class BuildTest(unittest.TestCase):
    def test_planes_split_and_overlap(self):
        with TemporaryDirectory() as d:
            jobs = Path(d) / "jobs"
            L = jobs / "toy" / "layers"
            (L / "parts").mkdir(parents=True)
            size = (200, 200)
            body = np.zeros((200, 200, 4), np.uint8)
            body[40:180, 40:160] = (200, 210, 230, 255)
            Image.fromarray(body, "RGBA").save(L / "parts" / "body.png")
            wing = np.zeros((200, 200, 4), np.uint8)
            wing[0:60, 0:60] = (150, 180, 220, 255)
            Image.fromarray(wing, "RGBA").save(L / "parts" / "wing.png")
            Image.new("L", size, 180).save(L / "depth.png")
            Image.new("L", size, 90).save(L / "bg_depth.png")
            Image.new("RGB", size, (20, 30, 60)).save(L / "background.png")
            Image.new("RGBA", (300, 400), (200, 160, 80, 255)).save(L / "ui.png")
            Image.new("RGB", size, (100, 100, 255)).save(L / "monster.png")
            (jobs / "toy" / "card.json").write_text(json.dumps({"art_rect": [50, 80, 200, 200], "width": 300, "height": 400}))
            planes = {"toy": [
                {"id": "wing", "src": "parts/wing.png"},
                {"id": "torso", "src": "parts/body.png", "rest": True},
                {"id": "head", "src": "parts/body.png", "poly": [(25, 25), (175, 25), (175, 100), (25, 100)]},
            ]}
            with patch.object(P, "JOBS", jobs), patch.object(P, "OVERLAP", 40), patch.dict(P.PLANES, planes):
                meta = P.build("toy")
            out = L / "pixi3d"
            self.assertEqual([p["id"] for p in meta["planes"]], ["wing", "torso", "head"])
            torso = np.asarray(Image.open(out / "torso.png"))
            head = np.asarray(Image.open(out / "head.png"))
            tb, hb = meta["planes"][1]["box"], meta["planes"][2]["box"]
            # the torso keeps a band under the front plane's cut (overlap), but not the whole head region
            self.assertLess(tb[1], 100)
            self.assertGreater(tb[1], 50)
            self.assertLessEqual(hb[3], 100 + 8 + P.FEATHER * 3)
            self.assertTrue((head[..., 3] > 200).any() and (torso[..., 3] > 200).any())
            # torso + head together stay opaque across the head's feathered cut (no see-through band at the joint)
            ox, oy = meta["offset"]
            cov = np.zeros((200, 200), np.float32)
            for img, (x0, y0, x1, y1) in ((torso, tb), (head, hb)):
                a = img[..., 3] / 255.
                cov[y0 - oy:y1 - oy, x0 - ox:x1 - ox] = a + cov[y0 - oy:y1 - oy, x0 - ox:x1 - ox] * (1 - a)
            self.assertGreater(cov[60:140, 60:140].min(), .97)
            face = np.asarray(Image.open(out / "face.png"))
            self.assertEqual(face[180, 150, 3], 0)     # art window cut out
            self.assertEqual(face[10, 10, 3], 255)
            for f in ("torso_n.png", "torso_d.png", "bg_n.png", "layers.json"):
                self.assertTrue((out / f).exists(), f)


if __name__ == "__main__":
    unittest.main()
