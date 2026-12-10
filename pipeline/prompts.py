MONSTER = (
    "Extract only the main monster (with everything physically attached: weapons, staff, cape, wings, tail, flames that "
    "belong to the body) from this Yu-Gi-Oh! card artwork onto a transparent background. Keep the exact original position, scale, pose, "
    "colors, line art and print texture. Do not redraw, restyle, recenter or crop. Do not include background scenery, magic circles, "
    "sky, ground, or any frame. Clear the gaps between limbs."
)
BACKGROUND = (
    "Remove the main monster and everything attached to it from this card artwork, and reconstruct the hidden scenery "
    "seamlessly in the same painting style (continue patterns, magic circles, sky, swirls). Keep exact framing and all remaining scenery "
    "pixels unchanged. No monster silhouette, ghost, blur or duplicate. Output a complete opaque image."
)
STRUCTURE = (
    "From this transparent monster cutout, draw thin white structural contour lines (silhouette and major internal shape "
    "boundaries: armor plates, wing ribs, hair masses, face outline) on a pure black background, at the identical canvas, position and "
    "scale. No fills, no texture hatching, no background, no text."
)
PROMPTS = {"background": BACKGROUND, "monster": MONSTER, "structure": STRUCTURE}
DEPTH = (
    "Convert this transparent monster cutout into a grayscale depth map of the creature itself: nearest parts to the viewer "
    "pure white, farthest parts dark gray, smooth continuous gradients that follow the 3D volume (rounded limbs, chest, head, "
    "wing membranes, folds of cloth). Everything outside the creature is pure black. Identical canvas, position, scale and "
    "silhouette. No outlines, no texture, no shading from lighting, no text."
)
PROMPTS["depth"] = DEPTH

# Templated prompts for movable-part rigs (pipeline/parts.py). Fields come from cards/rigs/<slug>.json.
BODY = (
    "This is a transparent cutout of {subject}. Remove {remove} completely and reconstruct the parts of {reveal} "
    "that they were covering, continuing the same colors, line art and shading, so the figure is complete without them. "
    "Keep the identical canvas, exact original position, scale, pose, colors and line art of everything else. "
    "Do not redraw, restyle, recenter or crop. Transparent background."
)
PART = (
    "From this transparent cutout of {subject}, extract ONLY {part}. Do not include {exclude}. Reconstruct the portions "
    "of it that are hidden behind other body parts, in the same style. Keep the identical canvas, exact original position, "
    "scale, pose, colors and line art. Do not redraw, restyle, recenter or crop. Everything else transparent."
)
PART_PROMPTS = {"body": BODY, "part": PART}
BGDEPTH = (
    "Convert this painted scene into a grayscale depth map: the parts of the scene nearest to the viewer pure white, "
    "the farthest distance (sky, space, far backdrop) black, with smooth continuous gradients that follow the 3D layout "
    "of the scene (floors, walls, rings, clouds, planets). Separate foreground objects from what lies behind them with "
    "clear depth steps. Identical canvas, framing and scale. No outlines, no texture, no lighting, no text."
)
PROMPTS["bgdepth"] = BGDEPTH
