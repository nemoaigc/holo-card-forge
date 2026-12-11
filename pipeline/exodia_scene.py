"""Exodia "unsealed" scene assets: complete body from the five Forbidden One cards (NB3), then riggable parts.

Steps (each reads the previous step's output under cards/jobs/exodia-scene/, never committed):
  refs   art windows of the five cards → ref/<part>.png
  full   NB3 full-body variants from the five references → full/variant_<k>.png
  (choose a variant by eye, then: python3 pipeline/exodia_scene.py pick <k>)
  parts  NB3 body-part colour map + completed torso / arms / legs → parts/nb3_<step>.png
  then   python3 pipeline/exodia_rig.py (local layers, bone labels, segments)

NB3 calls are logged in cards/jobs/exodia-scene/calls.jsonl; cached requests cost nothing.
"""
import argparse
import json
from pathlib import Path
import sys

from PIL import Image

if not __package__:
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from pipeline.common import CARDS, read_json, save_json
from pipeline.nb3 import Client, settings

JOB = CARDS / "jobs" / "exodia-scene"
CARDS_BY_PART = {   # reference order is the order the prompt describes them in
    "head": "exodia-the-forbidden-one",
    "right-arm": "right-arm-of-the-forbidden-one",
    "left-arm": "left-arm-of-the-forbidden-one",
    "right-leg": "right-leg-of-the-forbidden-one",
    "left-leg": "left-leg-of-the-forbidden-one",
}
# The head card's automatic art_rect is inset ~40-60 px into the art; this is the measured window of its scan.
HEAD_WINDOW = [163, 372, 1056, 1059]

FULL = (
    "These five images are the artworks of five Yu-Gi-Oh! cards that together show one sealed giant. "
    "Image 1: his head and upper body (a wide purple-and-gold striped headdress with a gold cobra crest, a dark blue grinning "
    "face with white teeth, enormous rounded golden shoulders, a gold spiral ornament on the chest, a blue cylindrical neck "
    "piece and glowing white cloth below). Image 2: his right arm. Image 3: his left arm (muscular golden arms with riveted "
    "brown shackles around the wrists, open hands with golden fingers). Image 4: his right leg. Image 5: his left leg (golden "
    "legs with pointed brown boots and riveted brown shackles around the ankles). "
    "Paint this complete giant, freed from the seal, as one full-body character: {pose} "
    "Keep exactly the same character design and colours as the cards: the same headdress, face, chest ornament, cloth, "
    "golden skin, muscles, shackles and boots, the same massive heroic proportions with very broad shoulders. Use the same "
    "1990s hand-painted card illustration style, black line art, gold airbrush shading and fine halftone print texture. "
    "The broken shackles stay on the wrists and ankles; no chains. The whole figure from the top of the headdress to the "
    "soles of the feet must be inside the canvas with a margin, nothing cropped. Arms, hands and legs separated from the "
    "body by clear gaps. Transparent background: no scenery, no magic circle, no ground, no shadow, no glow, no text, no frame."
)
POSES = [
    "standing upright, symmetric front view facing the viewer, head up, both arms spread wide out to the sides and angled "
    "slightly downward with open hands, legs apart, feet planted.",
    "standing upright, symmetric front view facing the viewer, chin raised, both arms stretched out to the sides almost "
    "horizontally with open palms, legs apart in a wide stance, feet turned slightly outward.",
    "standing upright, front view facing the viewer, powerful stance, both arms held out from the body at about forty-five "
    "degrees with the hands open and fingers spread, legs apart, feet planted; the torso is complete down to the hips with "
    "the white cloth hanging between the legs.",
]


SUBJECT = ("a golden muscular giant from a Yu-Gi-Oh! card illustration (striped purple-and-gold headdress, huge rounded "
           "shoulder domes, gold chest ornament, belt with a round buckle and a hanging cloth, riveted wrist and ankle shackles)")
SEGMENT = (
    "This is a transparent cutout of " + SUBJECT + ". Repaint it as a flat-colour body-part map with exactly the same "
    "silhouette, position and scale: the head (face, cobra crest, striped headdress flaps and the golden fan-shaped crest "
    "above the face) pure red #FF0000; the torso (both huge shoulder domes, chest, chest ornament, abdomen, belt, buckle, "
    "hanging cloth) pure green #00FF00; the figure's right arm (on the viewer's left) from where it emerges below the "
    "shoulder dome to the fingertips, shackle included, pure blue #0000FF; the figure's left arm (viewer's right) pure "
    "yellow #FFFF00; the figure's right leg (viewer's left) from the hip to the toe, shackle included, pure cyan #00FFFF; "
    "the figure's left leg (viewer's right) pure magenta #FF00FF. Everything outside the figure pure black. Flat fills "
    "only: no outlines, no shading, no texture, no text."
)
COMPLETE = {
    "torso": ("body", {"subject": SUBJECT, "remove": "the head with its striped headdress and cobra crest, both arms "
              "(everything below the shoulder domes) and both legs (everything below the belt and the hanging cloth)",
              "reveal": "the chest, the neck area, the undersides of the shoulder domes and the hips"}),
    "arms": ("part", {"subject": SUBJECT, "part": "both arms, each complete from the shoulder joint hidden under the "
             "shoulder dome to the fingertips, with the wrist shackles",
             "exclude": "the shoulder domes, the torso, the head or the legs"}),
    "legs": ("part", {"subject": SUBJECT, "part": "both legs, each complete from the hip joint (the upper thigh hidden "
             "behind the belt and the hanging cloth) to the toe of the boot, with the ankle shackles",
             "exclude": "the belt, the hanging cloth, the torso or the arms"}),
}


def parts(steps):
    """NB3: a body-part colour map and three completed layers (torso without limbs/head, both arms, both legs)."""
    from pipeline.prompts import PART_PROMPTS
    client = Client(*settings())
    out = JOB / "parts"
    out.mkdir(parents=True, exist_ok=True)
    with Image.open(JOB / "full" / "full.png") as image:
        figure = image.convert("RGBA")
    for step in steps:
        if step == "segment":
            result = client.generate("structure", figure, JOB, prompt=SEGMENT, label="parts:segment")
        else:
            kind, fields = COMPLETE[step]
            result = client.generate(kind, figure, JOB, prompt=PART_PROMPTS[kind].format(**fields), label=f"parts:{step}")
        result.save(out / f"nb3_{step}.png")
        print(f"parts: {step} {result.size} {result.mode}")


def refs():
    out = JOB / "ref"
    out.mkdir(parents=True, exist_ok=True)
    for part, slug in CARDS_BY_PART.items():
        job = CARDS / "jobs" / slug
        rect = HEAD_WINDOW if part == "head" else read_json(job / "card.json")["art_rect"]
        x, y, w, h = rect
        with Image.open(job / "source.png") as source:
            source.convert("RGB").crop((x, y, x + w, y + h)).save(out / f"{part}.png")
    print(f"refs → {out}")


def full(variants):
    client = Client(*settings())
    images = [Image.open(JOB / "ref" / f"{part}.png").convert("RGB") for part in CARDS_BY_PART]
    out = JOB / "full"
    out.mkdir(parents=True, exist_ok=True)
    for k in variants:
        result = client.compose(images, FULL.format(pose=POSES[k]), JOB, label=f"full:{k}", ratio="4:5")
        result.save(out / f"variant_{k}.png")
        print(f"full: variant {k} {result.size} {result.mode}")


def pick(k):
    out = JOB / "full"
    with Image.open(out / f"variant_{k}.png") as chosen:
        chosen.save(out / "full.png")
    save_json(out / "full.json", {"chosen": k, "pose": POSES[k]})
    print(f"full.png ← variant {k}")


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = parser.add_subparsers(dest="step", required=True)
    sub.add_parser("refs")
    p = sub.add_parser("full")
    p.add_argument("variants", type=int, nargs="*", default=list(range(len(POSES))))
    p = sub.add_parser("parts")
    p.add_argument("steps", nargs="*", default=["segment", *COMPLETE], choices=["segment", *COMPLETE])
    p = sub.add_parser("pick")
    p.add_argument("k", type=int)
    args = parser.parse_args()
    if args.step == "refs":
        refs()
    elif args.step == "parts":
        parts(args.steps)
    elif args.step == "full":
        full(args.variants)
    else:
        pick(args.k)


if __name__ == "__main__":
    main()
