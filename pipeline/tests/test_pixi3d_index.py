import json
import unittest

from pipeline.common import CARDS, ROOT


class Pixi3dIndexTest(unittest.TestCase):
    def test_index_lists_every_rig_config(self):
        """The v3 viewer shows the summon button only for cards listed in viewer/pixi3d/cards.json."""
        listed = json.loads((ROOT / "viewer/pixi3d/cards.json").read_text(encoding="utf-8"))["cards"]
        configs = sorted(p.stem for p in (CARDS / "pixi3d").glob("*.json"))
        self.assertEqual(sorted(listed), configs)


if __name__ == "__main__":
    unittest.main()
