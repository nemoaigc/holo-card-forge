# Adapting Holo Card Forge to a new card theme

The viewer only depends on the layer contract in `SPEC.md` (`card.json`, `layers/*.png`). Everything theme-specific
lives in the pipeline. Work through these in order; each has a review image you should look at.

| Concern | Where (YGO implementation) | What to change for a new theme |
|---|---|---|
| Card list & source | `cards/manifest.json`, `pipeline/fetch.py` (Yugipedia API) | Your own manifest; a fetcher for the theme's archive (respect its terms, rate-limit, cache). For original art, skip fetching. |
| Card back | `manifest.back` | The theme's official back (or your own design). |
| Art window | `pipeline/prepare.py` (prior box + bevel gradient search) | New priors per layout era. **Full-art cards** (Pokémon SAR, MTG borderless): art window = whole card; then the "ui" layer is only the text/symbol overlay and must be produced by AI extraction or a mask, not by cutting a rectangle. |
| Pop-out region | `pop_rect` in `prepare.py` | Areas the subject may spill over without hiding the name/rules text. |
| Name lettering | `NAME_BAND` + `name_mask()` in `pipeline/fx_masks.py` | Band position; ink polarity (dark ink on light plate here — invert for light-on-dark frames). |
| Text boxes | `text_box()` in `fx_masks.py` (parchment rows) | Colour model of the rules box. |
| Text peel | `split_text()` in `fx_masks.py` | Same ink rules; check `layers/ui_clean.png` for ghost glyphs. |
| Prompts | `pipeline/prompts.py` + `SPEC.md` | Name the subject type ("Pokémon", "planeswalker"), list what counts as attached (weapons, wings, energy). Keep the "same canvas, position, scale" constraints. |
| Finishes | `FINISHES` in `viewer/holo.js`, `DEFAULT_FINISH` in `viewer/app.js` | Map to the game's real rarities (Pokémon: holo, reverse holo, full art, rainbow rare, gold; MTG: foil, etched, galaxy...). Reuse the masks; most finishes are 10–30 lines of GLSL. |
| Background animation | (planned) per-card preset | Magic circles spin, nebulae flow, fire flickers — choose per art. |

## Full-art themes

When the illustration covers the whole card (most modern Pokémon chase cards), the YGO shortcut "cut a rectangle"
does not apply. Ask NB3 for an additional **text/symbol overlay layer on transparent background** and accept that
lettering is regenerated, or build the overlay mask locally from colour/edge rules and keep original pixels. The
original LerSent holo-card (vendor/holo-card) shows the full-art approach.

## Checklist for a new theme PR

1. 3–6 cards with clean sources, manifest committed, art not committed.
2. `review/rect.png`, `review/fx.png`, `review/black.png` checked for every card.
3. Screenshots at fixed poses for every finish you add.
4. Unit tests for any new detector (synthetic images, like `pipeline/tests/test_pipeline.py`).
