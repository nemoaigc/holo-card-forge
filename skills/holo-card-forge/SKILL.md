---
name: holo-card-forge
description: Turn a printed trading card (scan or official image) into an interactive 2.5D holographic web card — AI layer split with Nano Banana 3 (transparent monster, inpainted background, contour lines, depth), pixel-exact frame/text kept from the original, rarity finishes (gold, starlight, ultimate relief, quarter-century glitter...), 3D tilt, gyroscope, card back and a collection gallery. Use when the user wants a "2.5D 视差卡 / 闪卡 / 光栅卡 / holo card / parallax card" for any card theme (Yu-Gi-Oh!, Pokémon, MTG, tarot, original designs), or wants to extend this repository to a new theme.
---

# Holo Card Forge

Reference implementation: this repository (Yu-Gi-Oh! OCG theme). Read `SPEC.md` first — it is the interface contract
between the pipeline and the viewer. This skill is the reusable *process*; `references/theme-adaptation.md` explains what
to change for a new card theme, `references/lessons-learned.md` lists the traps we already fell into.

## 0. Ground rules

- **Only ask the AI to split what must be split.** Card frames, names and rules text are kept from the original pixels
  (cut out, never regenerated). Regenerated lettering is the #1 source of visible defects.
- **Card art is usually copyrighted.** Keep scans, generated layers and caches out of git (`.gitignore` already does);
  share code and prompts, not the art. Low-res screenshots for documentation only, with attribution.
- **Never bypass a safety refusal** by rewording prompts or switching providers. Record it (`status: refused`) and move on.
- **Never serve the repo root over HTTP.** Use `python3 pipeline/serve.py` (whitelists viewer + card outputs). `.env` holds the key.
- **Verify visually.** Every stage writes `review/` images; look at them. "Script finished" ≠ "looks right".

## 1. Source images (the quality ceiling)

1. Prefer **real high-resolution scans of the printed card** (for YGO: Yugipedia scans ≥1000 px wide). Avoid fan
   re-renders (e.g. ygoprodeck images say "Replica") and different-publisher editions with another layout (e.g. 1998 Bandai YGO).
2. Pick clean prints: common/ultra rare scans beat foil-heavy rarities (glitter and gold foil get baked into the scan).
   Check for scan glare vs. original art highlights by comparing a second printing before rejecting a card.
3. Record every choice in `cards/manifest.json` (`source`, `rarity`, notes). Also list the official card back (`back`).
4. `python3 pipeline/fetch.py` downloads with a polite UA and ≥1 s pacing; existing files are skipped.

## 2. Prepare (no AI)

`python3 pipeline/prepare.py [slug…]` normalises the scan (long side ≤ 2400 px, never upscaled), detects the
**art window inner edge** (`art_rect`) and the pop-out region (`pop_rect`), and writes `layers/ui.png` = original pixels
with only the art window made transparent. **Open `review/rect.png` for every card** — layouts differ between eras
(YGO 1999 "E" prints have a tall art window). Override with `art_rect` in the manifest if detection is off.

## 3. AI layers (Nano Banana 3 via Gemini API)

Requires `GEMINI_API_KEY` in `.env` (see `.env.example`). Check model availability with `python3 pipeline/nb3.py models`
(`gemini-nano-banana-3` must be listed). Use `--dry-run` first.

`python3 pipeline/split.py [slug…]` — per card, 3 calls:
- **monster** with `imageConfig.background = "TRANSPARENT"` → native RGBA cutout (no checkerboard matting needed);
- **background** (opaque) → scene with the subject removed and the hidden area inpainted;
- **structure** (from the final monster) → thin white contour lines for the glow.

`python3 pipeline/depth.py [slug…]` — 1 call → `layers/depth.png` (white = near) for volumetric parallax / breathing.
`python3 pipeline/depth.py --background [slug…]` — 1 call → `layers/bg_depth.png`, the scene's depth behind the art
window (window 3D: far/mid/near planes slide against each other, see SPEC).

The art is padded to the nearest supported aspect ratio, sent at 2K, then cropped back. Alignment is measured
(masked MAE + estimated bbox offset); cards beyond threshold get `needs_review`. Review `review/black.png`,
`review/white.png`, `review/difference.png`, then either regenerate or mark manual review in `card.json`
(`review.manual_review = "passed"` with the reason). Prompts live in `pipeline/prompts.py` and must match `SPEC.md`
verbatim (a unit test enforces it).

### 3b. Movable parts — make the monster actually move (1 call per card)

Micro-motion (breathing, sway, parallax) does not read as "alive". Real motion needs separable parts:

1. Write `cards/rigs/<slug>.json`: `subject`, `remove`, `reveal` (fill the body template) and up to 4 `parts`, each with
   a generous `region` polygon in art-window UV. Pick parts that hinge on a joint and are not mostly cut by the window
   (wings, staff, head, tail, hair). Rigid things cut by the window (a staff) still work if the motion slides the cut
   end *along* the edge.
2. `python3 pipeline/parts.py [slug…]` asks NB3 for **one** thing: the monster with those parts removed and the body
   behind them reconstructed (`TRANSPARENT`, transparent padding). Each part is derived locally as "pixels the body no
   longer has" inside its region, so visible part pixels are the original scan; occluded parts of it (a claw over a
   wing, fingers on a staff) are filled locally and drawn behind the body. Asking NB3 to extract each part instead is
   unreliable (extra limbs, half a wing). Review `review/parts.jpg`; MAE numbers land in `card.json → parts.review`.
3. Tune per-region quirks in the rig, not in code: `close` (bridge occlusions such as a hand across a staff),
   `keep_colors` (leave e.g. wing membrane behind horns on the body), `changed` (lower the colour threshold for dark
   parts on dark clothes).
4. Motion presets live in `viewer/rigs.js` (pivot, rotation, tip lag, foreshortening scale, wave shape, edge pins).
   Pivot at the joint where the part meets static pixels keeps the seam closed. Check with fixed-`t` frame sequences.

## 4. Local finish masks & text layer (no AI)

`python3 pipeline/fx_masks.py` → `layers/fx.png` (R name lettering, G frame, B text boxes), `layers/text.png`
(peeled ink) and `layers/ui_clean.png` (frame with the text area inpainted). Check `review/fx.png`. Ink detection
uses *relative* darkness + *absolute* chroma — relative saturation fails on dark pixels (see lessons).

`python3 pipeline/build_index.py` → `cards/jobs/index.json` + de-screened `thumb.jpg` per card.

## 5. Viewer

`python3 pipeline/serve.py` → `http://127.0.0.1:8795/viewer/`. Static ES modules, WebGL1, no build step.

- Layer order: background (window only, deep parallax) → frame/text → monster (depth parallax, anchored on window
  edges it touches, may pop over the frame when depth > 0) → rarity finish → contour glow → glare.
- Finishes are independent of the card: `FINISHES` in `viewer/holo.js`; defaults per card in `viewer/app.js`.
- Depth reads best as a **window**, not as a moving background: recessed walls, a lip shadow, a height-field ray march
  through the scene depth and the monster's shadow (`viewer/window3d.js`). Self-animated backgrounds were rejected by the user.
- Motion without video: rigged parts (`viewer/rigs.js`, see 3b) + depth-map parallax + breathing + extremity sway +
  spring inertia for the monster; per-card background presets (`viewer/bganim.js`: ring / flow / radial / glow — all
  bounded in time, see SPEC); a peeled text layer that floats, casts a shadow, lags with a
  spring and plays an intro effect (float, grimoire, rune burn, levitate, radiance). All of it is toggled by "动态".
- `?pose=rotX,rotY,depth,flipped&finish=<id>&text=<id>&t=<s>&intro=<s>#<slug>` freezes pose, clock and intro progress
  for frame-exact screenshots / GIFs / visual regression. Crop screenshots using the canvas' `getBoundingClientRect()`
  from the same run — estimated crop boxes drift between runs.
- Judge effects on faces separately: strong emboss/relief on a monster face reads as a grimace; damp it on `monA`.
- Gyroscope needs HTTPS (secure context) and an iOS permission prompt inside a user gesture; desktop has no sensor.

## 6. Acceptance checklist

- [ ] `python3 -m unittest discover -s pipeline/tests` passes.
- [ ] Every `review/rect.png` frame is on the inner edge of the art window.
- [ ] Monster cutouts: no background, no checkerboard, gaps between limbs cleared (black and white composites).
- [ ] Backgrounds: no ghost of the subject.
- [ ] Viewer at `pose=8,-22,3` and `pose=-8,22,3`: background shifts against the subject, no cut line where the
      monster meets the window edge, text unchanged, back face shows the official back.
- [ ] Each finish visibly differs from "common"; names stay readable; no seam across the frame.
- [ ] Rigged cards: a fixed-`t` sequence over one cycle shows the action; no tear where a part meets the body, no
      straight cut line travelling into the window, background stays crisp at `t=200` (no accumulated swirl).
- [ ] `curl` of `/.env` through the dev server returns 404.

## 7. Adding a new theme

Follow `references/theme-adaptation.md`. In short: new manifest + fetch source, a layout profile (art window prior,
name band, text-box detector), prompts tuned to the subject type, finish presets that match that game's real rarities,
and a card back. Keep the layer contract in `SPEC.md` unchanged so the viewer works as-is.
