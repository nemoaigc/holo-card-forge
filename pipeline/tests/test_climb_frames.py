import unittest

import numpy as np

from pipeline.climb_frames import MAGENTA, ORANGE, Canvas, edge_dist, matte, z_field

CARD = {"art_rect": [10, 20, 40, 30], "width": 60, "height": 80}
CFG = {"canvas": [-20, -30, 60, 70], "relief": .2, "front_eps": .03, "front_ramp": .001, "pin_px": 8, "edge_z": -.05}


class ClimbFramesTest(unittest.TestCase):
    def setUp(self):
        self.cv = Canvas(CFG, CARD)

    def test_z_outside_window_is_in_front_of_card(self):
        sd, Y = edge_dist(self.cv)
        dn = np.full(sd.shape, .5, np.float32)
        z = z_field(dn, np.ones_like(dn), Y, sd, {"top": -.3, "bottom": -.3}, CFG)
        self.assertTrue((z[sd < 0] >= .03).all())
        deep = sd >= 8
        self.assertTrue(np.allclose(z[deep], -.3))
        edge = (sd > 0) & (sd < 1)
        self.assertTrue((z[edge] > -.1).all())          # tucked toward the card plane at the window edge

    def test_z_keeps_parts_already_in_front(self):
        sd, Y = edge_dist(self.cv)
        dn = np.full(sd.shape, .5, np.float32)
        z = z_field(dn, np.ones_like(dn), Y, sd, {"top": .4, "bottom": .4}, CFG)
        self.assertTrue(np.allclose(z[sd >= 0], .4))

    def test_matte_keys_slab_and_window(self):
        img = self.cv.proxy()
        img[40:60, 25:45] = (60, 100, 140)               # a blue figure patch
        out = matte(img, self.cv, min_area=16)
        a = out[..., 3]
        self.assertGreater(a[45:55, 30:40].min(), 250)
        self.assertEqual(a[5, 5], 0)                       # magenta surroundings
        self.assertEqual(a[self.cv.px(-5, -5)[1], self.cv.px(-5, -5)[0]], 0)   # orange slab
        self.assertTrue(np.allclose(MAGENTA, img[0, 0]) and not np.allclose(ORANGE, img[0, 0]))


if __name__ == "__main__":
    unittest.main()
