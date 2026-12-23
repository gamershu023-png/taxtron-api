"""Turn the open Gelasio font (same letter widths as Georgia) into the files engine/fonts.py embeds.

    npm pack @fontsource/gelasio && tar xzf fontsource-gelasio-*.tgz
    python -m engine.georgia package/files <font folder>      # then set BELVOID_FONT_DIR3 to that folder
"""
import os
import sys
from fontTools.ttLib import TTFont

STYLES = {"400-normal": "Regular", "700-normal": "Bold", "400-italic": "Italic", "700-italic": "BoldItalic"}

if __name__ == "__main__":
    src, dst = sys.argv[1:3]
    os.makedirs(dst, exist_ok=True)
    for a, b in STYLES.items():
        font = TTFont(f"{src}/gelasio-latin-{a}.woff")
        font.flavor = None
        font.save(f"{dst}/Gelasio-{b}.ttf")
