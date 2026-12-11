import unittest

from pipeline.serve import allowed_paths, is_allowed


class ServeWhitelistTest(unittest.TestCase):
    def test_only_viewer_data_is_served(self):
        prefixes, files = allowed_paths()
        ok = lambda p: is_allowed(p, prefixes, files)
        for path in ("/viewer/", "/viewer/app.js", "/cards/jobs/index.json", "/cards/manifest.json",
                     "/cards/originals/manifest.json", "/cards/originals/vesperlynx/card.png",
                     "/cards/pixi3d/obelisk-the-tormentor.json"):
            self.assertTrue(ok(path), path)
        for path in ("/.env", "/cards/source-hd/DarkMagician-E-JP-UR.png", "/pipeline/serve.py",
                     "/cards/rigs/dark-magician.json", "/viewer/../.env", "/cards/originals/../../.env",
                     "/cards/manifest.json.bak"):
            self.assertFalse(ok(path), path)


if __name__ == "__main__":
    unittest.main()
