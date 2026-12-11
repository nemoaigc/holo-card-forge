import unittest

import numpy as np

from pipeline import full_character as F


class MergeTest(unittest.TestCase):
    def test_window_pixels_are_exact_and_outpaint_kept_outside(self):
        H, W = 120, 160
        win = np.zeros((H, W), np.float32)
        win[30:90, 40:120] = 1
        orig = np.zeros((H, W, 4), np.float32)
        orig[40:80, 40:100] = (100, 150, 200, 255)          # body cut by the window's left edge
        gen = np.zeros((H, W, 4), np.float32)
        gen[40:80, 10:100] = (110, 140, 190, 255)           # outpaint drifts a little in colour
        out, mae, prov = F.merge(gen, orig, win)
        inside = win > .5
        self.assertTrue((out[inside] == orig[inside]).all())
        self.assertTrue((out[50, 15, 3] == 255))             # generated extension kept outside the window
        self.assertLessEqual(mae["after"], mae["before"])
        self.assertEqual(prov[50, 50, 0], 255)
        self.assertEqual(prov[50, 15, 1], 255)

    def test_correction_has_no_edge_and_faint_noise_is_dropped(self):
        H, W = 200, 260
        win = np.zeros((H, W), np.float32)
        win[50:150, 100:220] = 1
        orig = np.zeros((H, W, 4), np.float32)
        orig[60:140, 100:200] = (120, 160, 200, 255)
        gen = np.zeros((H, W, 4), np.float32)
        gen[60:140, 10:200] = (100, 140, 180, 255)          # outpaint 20 darker than the original
        gen[5:8, 240:243] = (90, 90, 90, 3)                 # faint alpha noise far from the body
        out, _, _ = F.merge(gen, orig, win)
        row = out[100, 10:100, :3].mean(-1)
        self.assertLess(float(np.abs(np.diff(row)).max()), 6)   # correction fades out smoothly, no ghost frame edge
        self.assertGreater(row[-1], row[0] + 10)                # and it does lift the outpaint toward the original at the cut
        self.assertEqual(out[6, 241, 3], 0)

    def test_score_prefers_faithful_variant(self):
        H, W = 80, 80
        win = np.zeros((H, W), np.float32)
        win[20:60, 20:60] = 1
        orig = np.zeros((H, W, 4), np.float32)
        orig[25:55, 20:55] = (100, 150, 200, 255)
        good = orig.copy()
        good[25:55, 5:20] = (100, 150, 200, 255)
        bad = good.copy()
        bad[..., :3] *= .5
        self.assertLess(F.score(good, orig, win)["score"], F.score(bad, orig, win)["score"])


if __name__ == "__main__":
    unittest.main()


class SeamTest(unittest.TestCase):
    def test_strong_mirror_only_on_listed_edge_and_span(self):
        H, W = 120, 120
        win = np.zeros((H, W), np.float32)
        win[20:80, 20:100] = 1
        orig = np.zeros((H, W, 4), np.float32)
        orig[20:80, 20:100] = (200, 200, 200, 255)
        orig[77:80, 20:100, :3] = 40                          # darkened rim rows just inside the bottom edge
        gen = np.zeros((H, W, 4), np.float32)
        gen[:, :] = (100, 100, 100, 255)
        out, _, _ = F.merge(gen, orig, win, {"edges": ["bottom"], "span": [10, 50], "px": 20, "w0": 1.0, "skip": 3,
                                              "power": 1.5})
        self.assertTrue((out[win > .5] == orig[win > .5]).all())
        self.assertGreater(out[81, 45, 0], 180)               # mirrored from above the rim, inside the span
        self.assertLess(out[81, 90, 0], 150)                  # outside the span only the default short mirror
        self.assertGreater(out[90, 45, 0], out[99, 45, 0])    # fades with distance


class ConfigTest(unittest.TestCase):
    def test_cards_without_config_get_defaults(self):
        scale, offset, prompt, variants = F.settings_for("no-such-card")
        self.assertEqual((scale, offset), (F.SCALE, F.OFFSET))
        self.assertIn("{variant}", prompt)

    def test_committed_configs_parse_and_roundtrip(self):
        import json
        from pipeline import rig_config
        for path in sorted(rig_config.RIGS.glob("*.json")):
            cfg = json.loads(path.read_text(encoding="utf-8"))
            self.assertEqual(json.loads(rig_config.dumps(cfg)), cfg, path.name)
            v = cfg["viewer"]
            ids = [b[0] for b in v["bones"]]
            for b in v["bones"]:
                self.assertTrue(b[1] is None or ids.index(b[1]) < ids.index(b[0]), (path.name, b[0]))   # parents first
            for p in v["planes"]:
                self.assertTrue(set(p["bones"]) <= set(ids), (path.name, p["id"]))
            for r in v.get("weights", {}).get("regions", []):
                self.assertIn(r["bone"], ids, path.name)
            if "rig" in cfg:
                rig = cfg["rig"]
                self.assertEqual(set(rig["order"]), set(rig["layers"]), path.name)
