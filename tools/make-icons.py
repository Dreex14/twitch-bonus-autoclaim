"""Genera icons/icon.svg e icons/icon{16,32,48,128}.png (diseño propio de Twitch Pro, propuesta B «Relieve»).
Una sola fuente de verdad: la lista de polígonos de abajo produce el SVG y los PNG.
Uso: python tools/make-icons.py   (requiere Pillow solo para los PNG)"""
from PIL import Image, ImageDraw
import os

VIEW = (2, 3, 60, 60)  # x, y, ancho, alto del viewBox
BUBBLE = [(6, 6), (46, 6), (58, 18), (58, 46), (46, 46), (35, 57), (35, 46), (6, 46)]
SHADOW = [(x, y + 4) for x, y in BUBBLE]
BARS = [[(16, 26), (24, 26), (24, 38), (16, 38)],
        [(28, 20), (36, 20), (36, 38), (28, 38)],
        [(40, 14), (48, 14), (48, 38), (40, 38)]]
C_SHADOW, C_BUBBLE, C_BAR = "#4c1596", "#8b3dff", "#e4d7ff"
LAYERS = [(SHADOW, C_SHADOW), (BUBBLE, C_BUBBLE)] + [(b, C_BAR) for b in BARS]

def pts(p): return " ".join(f"{x} {y}" for x, y in p)

def svg():
    body = "\n".join(f'  <path d="M{pts(p)}Z" fill="{c}"/>' for p, c in LAYERS)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{VIEW[0]} {VIEW[1]} {VIEW[2]} {VIEW[3]}" width="128" height="128">\n'
            f'  <title>Twitch Pro</title>\n{body}\n</svg>\n')

def png(size, ss=16):
    S = size * ss
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    k = S / VIEW[2]
    for p, c in LAYERS:
        d.polygon([((x - VIEW[0]) * k, (y - VIEW[1]) * k) for x, y in p], fill=c)
    return img.resize((size, size), Image.LANCZOS)

os.makedirs("icons", exist_ok=True)
open("icons/icon.svg", "w", encoding="utf8", newline="\n").write(svg())
for size in (16, 32, 48, 128):
    png(size).save(f"icons/icon{size}.png", optimize=True)
print("icons/icon.svg + PNG 16/32/48/128")
