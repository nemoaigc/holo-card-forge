import unittest

import numpy as np

from pipeline import rig_parts as R


def blob(H=160, W=200):
    img = np.zeros((H, W, 4), np.float32)
    yy, xx = np.mgrid[0:H, 0:W]
    m = ((xx - 100) / 70) ** 2 + ((yy - 80) / 45) ** 2 < 1
    img[m] = (90, 130, 200, 255)
    img[..., :3] += (np.sin(xx * .7) * 20 + np.cos(yy * .45 + xx * .1) * 15)[..., None] * m[..., None]
    return img, m


class FitTest(unittest.TestCase):
    def test_align_recovers_shift(self):
        ref, m = blob()
        gen = np.roll(np.roll(ref, 5, 0), -7, 1)
        out, a = R.align(gen, ref, m & (R.blur(m.astype(np.float32), 2) > .99))
        self.assertEqual((a["dx"], a["dy"]), (7, -5))
        self.assertGreater(a["ncc"], .99)

    def test_hist_match_moves_colours(self):
        ref, m = blob()
        gen = ref.copy()
        gen[..., :3] = gen[..., :3] * .8 + 10
        out = R.hist_match(gen, ref, m, m)
        self.assertLess(float(np.abs(out[m][:, :3] - ref[m][:, :3]).mean()), 2)


class LayerTest(unittest.TestCase):
    def test_rest_composite_is_exact_and_caps_hide(self):
        H, W = 120, 160
        body = np.zeros((H, W, 4), np.float32)
        body[30:90, 20:140] = (100, 120, 140, 255)
        body[30:90, 80:140, :3] = (160, 170, 180)        # the "limb" half looks different
        spec = {"order": ["limb", "torso"], "own": ["limb"], "cap": 20, "chain": {},
                "layers": {"limb": {"poly": [(80, 0), (200, 0), (200, 200), (80, 200)], "group": "g", "pivot": (80, 60)},
                           "torso": {}}}
        src = {"body": body, "size": (W, H), "offset": (0, 0), "spec": spec}
        own = {"limb": np.zeros((H, W), bool), "torso": np.zeros((H, W), bool)}
        solid = body[..., 3] > 0
        own["limb"][:, 80:] = True
        own["limb"] &= solid
        own["torso"] = solid & ~own["limb"]
        gen = np.zeros_like(body)
        gen[30:90, 40:140] = (150, 160, 170, 255)        # generated limb continuing under the torso
        layers = R.build_layers(src, own, {"g": gen})
        comp = R.composite(layers, spec["order"])
        self.assertEqual(float(np.abs(comp - body)[solid].max()), 0.)   # rest = source, pixel for pixel
        self.assertTrue((layers["limb"][50, 65, 3] == 255))             # cap under the torso exists
        self.assertEqual(tuple(layers["limb"][50, 65, :3]), (150, 160, 170))
        self.assertEqual(layers["limb"][50, 30, 3], 0)                  # but only within the cap reach


if __name__ == "__main__":
    unittest.main()
