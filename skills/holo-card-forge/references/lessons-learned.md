# Lessons learned (Yu-Gi-Oh! theme, Dec 2026)

Each entry: what happened → why → what we do now.

## Sources
- **ygoprodeck images are fan re-renders** (813×1185, "Replica – Not For Use in Sanctioned Tournaments" printed at the
  bottom) → not original prints → use Yugipedia scans of real cards.
- **"BAN1" Exodia is the 1998 Bandai card game**, a different layout from Konami OCG → filter set codes; compare to the
  other cards before accepting.
- **Highest resolution ≠ best**: 2797×4058 UR/UPR scans carry foil glitter and halftone; a clean 1400 px common print
  splits better. Some cards (Exodia, Dark Magician Girl) have no clean HD Japanese scan → English LDK2 reprint used
  (same artwork), decision recorded in the manifest.
- A bright flash on Red-Eyes' chest looked like scan glare but is in the original art (same on other printings) —
  compare printings before "fixing" art.

## Generation
- **Headless Antigravity (`agy -p`) never returned an image** within 10 min → use the Gemini API directly.
- **NB3 native transparency works** (`imageConfig.background: "TRANSPARENT"`), so the checkerboard-to-alpha stage of the
  original holo-card is unnecessary. ~25–35 s per 2K call; 0 refusals on these 6 YGO cards.
- NB3 inpaints backgrounds creatively (Exodia got an invented stone disc). Acceptable when the monster covers most of
  the window; review backgrounds that show a lot under parallax.
- bbox-based alignment checks can false-alarm when the background inpainting changes areas the monster never covered
  (e.g. a magic-circle ring that was correctly excluded). Review, then record `manual_review` with the reason.

- **Asking NB3 to extract a single part is unreliable** (left wing came with a forearm, right wing only half). Asking it to
  *remove* the parts and reconstruct the body is clean → derive the parts locally as monster − body.
- Pad transparent cutouts with transparency, not mirroring: a mirrored limb at the padding edge confuses "remove X".

## Detection & masks
- Relative saturation `(max-min)/max` explodes on dark pixels → black ink was classified as "colourful". Use absolute
  chroma `max-min` for ink vs. coloured medallions.
- An absolute "plate must be brighter than 150" rule silently dropped Dark Magician's gold plate (L≈140) → use ratios.
- Clamp text-box masks away from the outer border, otherwise a feathered mask edge draws a seam across the whole frame.
- Repair the plate under peeled text with a *more lenient* mask than the one used to lift glyphs, or faint strokes ghost.
- Pillow `GaussianBlur` does not support float images; use a separable box-blur (3 passes) in numpy.

## Viewer
- Mock layers (ellipse alpha, blurred background) make the effect look terrible — never judge the renderer on mocks.
- The depth illusion mostly comes from the **background moving behind the window** plus a real CSS 3D tilt, not from
  moving the monster a lot. YGO art windows are ~35–40 % of the card, so the effect is inherently weaker than on
  full-art Pokémon cards — compensate with finishes, text float and pop-out.
- Monsters cut by the art window edge must stay anchored there, or the cut line becomes visible when they move.
- Fine-line holo patterns at ~1 px period alias into flat grey; keep periods ≥ 3–4 device pixels.
- Gold lettering on a gold plate disappears; use banded metal or engraved (dark) lettering.
- Halftone scans downscaled by the browser produce moiré; de-screen (blur ∝ scale) before downsampling thumbnails.
- `DeviceOrientationEvent` needs a secure context; detect "no events within 1.5 s" instead of claiming motion is on.
- A plain `python -m http.server` at the repo root exposes `.env`. Use `pipeline/serve.py` (whitelist).
- `translateZ` of the metallic edge must sit between front and back faces or it covers the card back when flipped.

- Rotating a background in UV space of a non-square window stretches it (circles become ellipses), and a feathered
  rotation (`angle × falloff`) shears more every second — after a minute the magic-circle lettering was concentric
  streaks. Rotate in isotropic pixel space, keep motions bounded (rock, flow maps), and put boundaries on
  rotation-invariant features (the circle's own gold border lines).
- A global sine wobble on a background makes rigid objects (planets, moons, signatures) ripple; use a flow map with
  protected discs and fade it near the texture edge.
- Blur-threshold morphology is fine for slivers but a closing with a large radius erases thin structures (a staff);
  use real min/max filters at reduced scale.
- Opening a mask also removes thin wing bones and spikes that must move with the wing → reconstruct geodesically
  from the opened mask.
- GLSL ES 1.0 only allows loop indices into uniform arrays at the call site — pass `uP[i]` values into helpers.

- Users read "3D" as depth behind a window (naked-eye 3D billboards), not as a background that animates itself, and
  they notice when a still image is rotated/warped to fake motion. Ask what "dynamic" means before building it.
- A raw monster depth map used for iterative parallax folds over at depth steps (duplicated neck outline at 22° tilt);
  smooth it (we downsample to ~96 px and upscale) before using it for displacement.
- Gemini Omni image-to-video loops by construction when the same image is passed as first and last frame; the body
  still drifts/zooms mid-clip and fine print detail softens (first-frame MAE 0.064 vs 0.014 for NB3 frames).

## Process
- Dispatching sub-agents (Cursor/Antigravity/Codex) for the renderer produced work far from the target; the renderer
  needed tight visual iteration with screenshots at fixed poses (`?pose=`). Keep visual work in one loop.
