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
