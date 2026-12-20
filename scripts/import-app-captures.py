#!/usr/bin/env python3
"""Importe les captures de l'app rendues par le depot ScanHorizon_Frontend.

Usage : python3 scripts/import-app-captures.py <dossier des PNG>

Le test test/site_captures/site_captures_test.dart (workflow « Site captures »)
produit des PNG nommes <nom>-<langue>.png (390 x 844 points, densite 3) pour
les ecrans, et card-<rarete>-<langue>.png pour les cartes du carrousel.
Ce script les ecrit en WebP, aux tailles servies par le site :
  - ecrans : public/img/app/<nom>-<langue>-360.webp et -720.webp
  - cartes : public/img/cards/<rarete>-<langue>.webp (560 px de large)
Il faut Pillow (pip install pillow).
"""

import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SCREENS = {"scan", "hangar", "tour"}
LANGS = {"fr", "en"}


def save_webp(img: Image.Image, width: int, out: Path) -> None:
    height = round(img.height * width / img.width)
    resized = img.resize((width, height), Image.LANCZOS)
    out.parent.mkdir(parents=True, exist_ok=True)
    resized.save(out, "WEBP", quality=82, method=6)
    print(f"{out.relative_to(ROOT)}  {width}x{height}  {out.stat().st_size // 1024} Ko")


def main() -> int:
    if len(sys.argv) != 2:
        print(__doc__)
        return 1
    src = Path(sys.argv[1])
    done = 0
    for png in sorted(src.glob("*.png")):
        parts = png.stem.split("-")
        if len(parts) == 2 and parts[0] in SCREENS and parts[1] in LANGS:
            img = Image.open(png).convert("RGB")
            for width in (360, 720):
                save_webp(img, width, ROOT / f"public/img/app/{parts[0]}-{parts[1]}-{width}.webp")
            done += 1
        elif len(parts) == 3 and parts[0] == "card" and parts[2] in LANGS:
            img = Image.open(png).convert("RGBA")
            save_webp(img, 560, ROOT / f"public/img/cards/{parts[1]}-{parts[2]}.webp")
            done += 1
    print(f"{done} capture(s) importee(s)")
    return 0 if done else 1


if __name__ == "__main__":
    sys.exit(main())
