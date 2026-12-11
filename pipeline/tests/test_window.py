import unittest

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

from pipeline.prepare import MODERN, detect_window, make_ui
from pipeline.window_check import ring_check


def printed_card(w=700, h=1000, shift=(-6, -9, 5, 4), art_ring=False):
    """A card with a warm frame, a soft dark shadow ring, a cool grey bevel and busy art inside the window.
    The window is offset from the layout template by `shift` (l, t, r, b). With art_ring the art also runs
    6 px out over the bevel's inner part (what an old, too-small art_rect left in the ui layer)."""
    l, t, r, b = [round(a * n) + d for a, n, d in zip(MODERN.window, (w, h, w, h), shift)]
    card = Image.new("RGB", (w, h), (176, 128, 60))
    d = ImageDraw.Draw(card)
    d.rectangle((l - 30, t - 30, r + 29, b + 29), fill=(90, 70, 40))
    card = card.filter(ImageFilter.GaussianBlur(6))
    d = ImageDraw.Draw(card)
    d.rectangle((l - 16, t - 16, r + 15, b + 15), fill=(92, 102, 126))
    rng = np.random.default_rng(1)
    art = (rng.random((b - t, r - l, 3)) * 255).astype(np.uint8)
    art = np.asarray(Image.fromarray(art).filter(ImageFilter.GaussianBlur(3)))
    art = np.clip((art.astype(int) - 128) * 3 + 128, 0, 255).astype(np.uint8)
    card.paste(Image.fromarray(art), (l, t))
    if art_ring:
        big = Image.fromarray(art).resize((r - l + 12, b - t + 12))
        card.paste(big, (l - 6, t - 6))
        card.paste(Image.fromarray(art), (l, t))
    return card, (l, t, r, b)


class WindowTests(unittest.TestCase):
    def test_inner_bevel_edge_four_sides_subpixel(self):
        card, (l, t, r, b) = printed_card()
        win, info = detect_window(card, MODERN)
        for got, want in zip(win, (l, t, r, b)):
            self.assertAlmostEqual(got, want, delta=.6)
        self.assertTrue(all(info[s]["method"] == "bevel" for s in ("left", "top", "right", "bottom")))

    def test_ui_hole_keeps_bevel_and_ramps_edge(self):
        card, (l, t, r, b) = printed_card()
        ui = make_ui(card.convert("RGBA"), [l, t, r - l, b - t], [l + .5, t, r, b])
        a = np.asarray(ui.getchannel("A"))
        y = (t + b) // 2
        self.assertEqual(a[y, l - 3], 255)          # bevel stays
        self.assertEqual(a[y, l + 4], 0)            # window open
        self.assertTrue(0 < a[y, l] < 255)          # coverage ramp across the sub-pixel edge

    def test_ring_check_flags_art_left_in_the_frame(self):
        card, win = printed_card()
        self.assertLessEqual(max(ring_check(card, win).values()), .05)
        leaky, win = printed_card(art_ring=True)
        self.assertGreater(min(ring_check(leaky, win).values()), .5)


if __name__ == "__main__":
    unittest.main()
