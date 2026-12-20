#!/usr/bin/env python3
"""Images de partage (og:image) 1200 x 630 du site, en FR et EN.

Usage : python3 scripts/make-og-images.py
Lit les cartes rendues par le code de l'app (public/img/cards/) et le logo,
ecrit public/og-fr.jpg et public/og-en.jpg. Les polices viennent des paquets
@fontsource (npm install) converties en TTF a la volee (pip install fonttools brotli pillow).
"""
import io
from pathlib import Path

from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / "node_modules/@fontsource"
W, H = 1200, 630
NIGHT = (5, 10, 21)
INK = (234, 242, 255)
DIM = (160, 178, 204)
BRAND = (56, 182, 255)

TEXT = {
    "fr": ("Scanne le ciel,", "capture chaque avion.", "Gratuit sur iPhone et Android"),
    "en": ("Scan the sky,", "unlock every aircraft.", "Free on iPhone and Android"),
}


def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    f = TTFont(FONTS / path)
    f.flavor = None
    buf = io.BytesIO()
    f.save(buf)
    buf.seek(0)
    return ImageFont.truetype(buf, size)


def card(rarity: str, lang: str, height: int, angle: float) -> Image.Image:
    img = Image.open(ROOT / f"public/img/cards/{rarity}-{lang}.webp").convert("RGBA")
    img = img.resize((round(img.width * height / img.height), height), Image.LANCZOS)
    return img.rotate(angle, resample=Image.BICUBIC, expand=True)


def make(lang: str) -> None:
    l1, l2, l3 = TEXT[lang]
    img = Image.new("RGB", (W, H), NIGHT)
    draw = ImageDraw.Draw(img)
    # Eventail de vraies cartes, a droite : la rare, l'epique, la legendaire devant.
    for rarity, x, y, angle in (("rare", 735, 150, 12), ("epic", 945, 140, -10), ("legendary", 815, 95, 0)):
        c = card(rarity, lang, 440, angle)
        img.paste(c, (x, y), c)
    logo = Image.open(ROOT / "public/logo-horizontal.webp").convert("RGBA")
    logo = logo.resize((round(logo.width * 96 / logo.height), 96), Image.LANCZOS)
    img.paste(logo, (52, 60), logo)
    title = font("montserrat/files/montserrat-latin-800-normal.woff2", 54)
    draw.text((64, 230), l1, font=title, fill=INK)
    draw.text((64, 296), l2, font=title, fill=INK)
    sub = font("ibm-plex-sans/files/ibm-plex-sans-latin-500-normal.woff2", 30)
    draw.text((64, 410), l3, font=sub, fill=DIM)
    draw.rectangle((64, 470, 64 + 96, 474), fill=BRAND)
    out = ROOT / f"public/og-{lang}.jpg"
    img.save(out, "JPEG", quality=86, optimize=True, progressive=True)
    print(out.relative_to(ROOT), out.stat().st_size // 1024, "Ko")


if __name__ == "__main__":
    for lang in TEXT:
        make(lang)
