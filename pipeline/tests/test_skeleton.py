import math
import unittest

import numpy as np

from pipeline.common import CARDS, read_json
from pipeline.skeleton import build_part, check_skeleton, delaunay, drop_specks, poisson

CURVES = {"flap": [[0, -1, "inout"], [.3, 1, "out"], [1, -1, "inout"]]}


def wing_alpha(w=200, h=160):
    """A fan-shaped wing cut by the left image edge, with two fingers separated by a notch."""
    yy, xx = np.mgrid[0:h, 0:w]
    a = ((xx - 150) ** 2 + (yy - 175) ** 2 < 170 ** 2) & (yy < 120) & (xx < 160)
    a &= ~((xx > 40) & (xx < 70) & (yy > 70))          # notch between two fingers
    a[5, 190] = True                                    # stray speck
    return a.astype(np.float32)


class MeshTests(unittest.TestCase):
    def test_delaunay_square_grid(self):
        pts = [(x, y) for x in range(4) for y in range(4)]
        tris = delaunay(np.array(pts, float) + np.random.default_rng(0).normal(0, 1e-3, (16, 2)))
        self.assertEqual(len(tris), 18)                 # 2·n − 2 − hull = 32 − 2 − 12
        def tri_area(a, b, c):
            (x1, y1), (x2, y2) = np.subtract(pts[b], pts[a]), np.subtract(pts[c], pts[a])
            return abs(x1 * y2 - y1 * x2) / 2
        area = sum(tri_area(*t) for t in tris)
        self.assertAlmostEqual(area, 9, places=2)

    def test_poisson_spacing(self):
        rng = np.random.default_rng(1)
        pts = np.array(poisson(rng.uniform(0, 100, (2000, 2)), 10, rng))
        d = np.linalg.norm(pts[:, None] - pts[None], axis=-1) + np.eye(len(pts)) * 99
        self.assertGreaterEqual(d.min(), 10)

    def test_drop_specks(self):
        m = np.zeros((20, 20), bool)
        m[2:12, 2:12] = True
        m[16, 16] = m[16, 17] = True
        out = drop_specks(m, 5)
        self.assertTrue(out[2:12, 2:12].all())
        self.assertFalse(out[16, 16] or out[16, 17])

    def test_part_mesh_covers_alpha_weights_and_pins(self):
        alpha = wing_alpha()
        bones = [{"id": "arm", "head": [150, 115], "tail": [90, 40]},
                 {"id": "f1", "head": [90, 40], "tail": [5, 30]},
                 {"id": "f2", "head": [90, 40], "tail": [30, 110]}]
        m = build_part(alpha, bones, .15, np.random.default_rng(3))
        st = m["stats"]
        self.assertEqual(st["uncovered_px"], 0)
        self.assertGreater(st["speck_px"], 0)
        self.assertEqual(st["cut_edges"], [1, 0, 0, 0])
        np.testing.assert_allclose(m["weights"].sum(1), 1, atol=1e-6)
        self.assertTrue((m["weights"] >= 0).all())
        # vertices on the cut (left) edge keep x; nothing pins y; far vertices are free
        left = m["verts"][:, 0] < 1
        self.assertTrue(left.any())
        np.testing.assert_allclose(m["pin"][left, 0], 1)
        np.testing.assert_allclose(m["pin"][:, 1], 0)
        self.assertTrue((m["pin"][m["verts"][:, 0] > .15 * 200, 0] == 0).all())
        # a vertex near a finger tip belongs mostly to that finger
        tip = np.argmin(np.linalg.norm(m["verts"] - [30, 105], axis=1))
        self.assertEqual(m["bones"][tip, 0], 2)
        # triangles are non-degenerate
        V, T = m["verts"], m["tris"]
        e1, e2 = V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]]
        areas = np.abs(e1[:, 0] * e2[:, 1] - e1[:, 1] * e2[:, 0]) / 2
        self.assertGreater(areas.min(), 1e-6)


class RigTests(unittest.TestCase):
    def test_validation(self):
        part = {"bones": [{"id": "a", "head": [0, 0], "tail": [1, 1]}]}
        check_skeleton({"cycle": 1.5, "curves": CURVES, "parts": {"wing": part}}, {"wing"})
        bad = [
            {"cycle": 1.5, "curves": {"flap": [[0, -1, "inout"], [1, 0, "inout"]]}, "parts": {"wing": part}},  # no loop
            {"cycle": 1.5, "curves": {"flap": [[0, 0, "bounce"], [1, 0, "in"]]}, "parts": {"wing": part}},
            {"cycle": 9, "curves": CURVES, "parts": {"wing": part}},
            {"cycle": 1.5, "curves": CURVES, "parts": {"tail": part}},
            {"cycle": 1.5, "curves": CURVES, "parts": {"wing": {"bones": [{"id": "b", "parent": "zz", "head": [0, 0], "tail": [1, 1]}]}}},
        ]
        for sk in bad:
            with self.assertRaises(ValueError):
                check_skeleton(sk, {"wing"})

    def test_committed_skeleton_rigs_are_valid(self):
        for path in sorted((CARDS / "rigs").glob("*.json")):
            rig = read_json(path)
            if "skeleton" in rig:
                check_skeleton(rig["skeleton"], {p["id"] for p in rig["parts"]})
                cycle = rig["skeleton"]["cycle"]
                self.assertTrue(1.2 <= cycle <= 1.8, path.name)


if __name__ == "__main__":
    unittest.main()
