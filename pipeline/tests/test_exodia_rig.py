import unittest

import numpy as np

from pipeline.exodia_rig import BONE_INDEX, BONES, LAYERS, MID, bone_labels, region_map, seg_distance


class ExodiaRigTests(unittest.TestCase):
    def test_bones_are_ordered_and_mirrored(self):
        seen = set()
        for id_, parent, _, _ in BONES:
            self.assertTrue(parent is None or parent in seen, id_)
            seen.add(id_)
        for id_, _, head, tail in BONES:
            if id_.endswith("_r"):
                _, _, mh, mt = BONES[BONE_INDEX[id_[:-2] + "_l"]]
                self.assertEqual((MID - head[0], head[1]), tuple(mh))
                self.assertEqual((MID - tail[0], tail[1]), tuple(mt))
        self.assertEqual(sorted(b for _, bones in LAYERS.values() for b in bones), sorted(BONE_INDEX))

    def test_segment_distance(self):
        d = seg_distance(np.array([0, 5, 15]), np.array([3, 3, 0]), (0, 0), (10, 0))
        self.assertEqual(d.tolist(), [3, 3, 5])

    def test_bone_labels_pick_the_nearest_segment(self):
        alpha = np.zeros((2300, 1817), np.uint8)
        alpha[900, 450] = alpha[1150, 150] = 255          # near forearm_r, near hand_r
        lab = bone_labels(alpha, ["upper_arm_r", "forearm_r", "hand_r"])
        self.assertEqual(lab[900, 450], BONE_INDEX["forearm_r"] + 1)
        self.assertEqual(lab[1150, 150], BONE_INDEX["hand_r"] + 1)
        self.assertEqual(int((lab > 0).sum()), 2)

    def test_region_map_fills_rim_and_clears_outside(self):
        seg = np.zeros((6, 6, 3), np.uint8)
        seg[:, :3] = (255, 0, 0)
        seg[:, 3:] = (0, 255, 0)
        seg[2, 2] = (0, 0, 0)                                # unlabeled pixel inside the figure
        alpha = np.full((6, 6), 255, np.uint8)
        alpha[:, 5] = 0
        names, lab = region_map(seg, alpha)
        self.assertEqual(names[lab[0, 0]], "head")
        self.assertGreaterEqual(lab[2, 2], 0)
        self.assertTrue((lab[:, 5] == -1).all())


if __name__ == "__main__":
    unittest.main()
