"""Rebuild the CJK font subsets from the text the viewer can show (UI strings + card names).

Usage: python3 viewer/fonts/subset.py <dir with full fonts>
Needs fonttools + brotli. Source fonts (OFL, not committed):
  ShipporiMinchoB1-Medium.ttf, ShipporiMinchoB1-Bold.ttf   github.com/google/fonts/tree/main/ofl/shipporiminchob1
  NotoSerifSC[wght].ttf (variable)                            github.com/google/fonts/tree/main/ofl/notoserifsc
Latin subsets (Cinzel, Newsreader, JetBrains Mono) only carry Basic Latin and are not rebuilt here.
Run again after adding cards or UI text.
"""
import json
from pathlib import Path
import sys

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
TEXT_FILES = ["viewer/index.html", "viewer/app.js", "viewer/holo.js", "viewer/skins/*.json",
              "cards/manifest.json", "cards/originals/manifest.json"]


def page_text():
    chars = set(chr(c) for c in range(0x20, 0x7F)) | set("、。，：；（）「」・ー…·›→×")
    for pattern in TEXT_FILES:
        for path in ROOT.glob(pattern):
            text = path.read_text(encoding="utf-8")
            if path.suffix == ".json":
                text = json.dumps(json.loads(text), ensure_ascii=False)
            chars |= {c for c in text if ord(c) > 0x2E7F}
    return "".join(sorted(chars))


def build(font, out, text):
    options = subset.Options()
    options.flavor = "woff2"
    options.layout_features = ["*"]
    options.name_IDs = ["*"]
    sub = subset.Subsetter(options)
    sub.populate(text=text)
    sub.subset(font)
    font.flavor = "woff2"
    font.save(out)
    print(f"{out.name}: {out.stat().st_size // 1024} KB")


def main():
    src = Path(sys.argv[1]) if len(sys.argv) > 1 else Path.cwd()
    text = page_text()
    build(TTFont(src / "ShipporiMinchoB1-Medium.ttf"), HERE / "shippori-500.woff2", text)
    build(TTFont(src / "ShipporiMinchoB1-Bold.ttf"), HERE / "shippori-700.woff2", text)
    noto = TTFont(src / "NotoSerifSC[wght].ttf")
    build(instancer.instantiateVariableFont(noto, {"wght": 500}), HERE / "notoserifsc-500.woff2", text)


if __name__ == "__main__":
    main()
