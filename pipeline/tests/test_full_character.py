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
