"""Crop Instagram grid tiles out of the screenshots, upscale and enhance."""
import os, sys
from PIL import Image, ImageEnhance, ImageFilter, ImageDraw

UP = "/home/antigravity/upload/8400c728-bf94-4b7c-bd77-615f610b075d/"
OUT = os.path.join(os.path.dirname(__file__), "..", "assets", "img")
os.makedirs(OUT, exist_ok=True)

COLS = [(133, 317), (320, 504), (507, 691), (694, 878)]
TRIM_TOP = 20  # removes the reel/carousel icon in each tile's corner

# (screenshot, name, col, y0, y1)
TILES = [
    ("27", "buffet-verde", 0, 77, 323),
    ("27", "buffet-rustico", 1, 77, 323),
    ("27", "brie-amendoas", 2, 77, 323),
    ("27", "talheres", 3, 77, 323),
    ("27", "figos", 1, 326, 538),
    ("27", "frutas-tropicais", 3, 326, 478),
    ("28", "buffet-jardim", 0, 70, 309),
    ("28", "doces-canapes", 1, 70, 309),
    ("28", "pormade", 2, 70, 309),
    ("28", "corporativo-sonora", 3, 70, 309),
    ("28", "mesa-posta", 0, 313, 538),
    ("28", "canapes", 1, 313, 538),
    ("28", "flores-doces", 2, 313, 538),
    ("28", "equipe-salao", 3, 313, 478),
    ("29", "sobremesas-flores", 0, 75, 321),
    ("29", "bolo-60", 1, 75, 321),
    ("29", "frios-board", 2, 75, 321),
    ("29", "ilha-quente", 3, 75, 321),
    ("30", "fondue", 0, 70, 315),
    ("30", "mesa-queijos", 1, 70, 315),
    ("30", "cristais", 2, 70, 315),
    ("30", "folhado-damasco", 3, 70, 315),
    ("30", "salmao", 0, 319, 538),
    ("30", "casamento-luzes", 1, 319, 538),
    ("30", "convidados", 2, 319, 538),
    ("30", "charcutaria", 3, 319, 478),
    ("31", "nachos-guacamole", 0, 70, 301),
    ("31", "espetos-frutas", 1, 70, 301),
    ("31", "jorge-bischoff", 3, 70, 301),
    ("31", "sucos", 0, 305, 538),
    ("31", "petiscos-rusticos", 1, 345, 520),
    ("31", "tabua-queijos", 2, 305, 538),
    ("31", "ceviche-rosbife", 3, 305, 478),
]

sr = None
sr_logo = None
try:
    import cv2, numpy as np
    fsrcnn = os.path.expanduser("~/models/FSRCNN_x3.pb")
    if os.path.exists(fsrcnn) and os.path.getsize(fsrcnn) > 10_000:
        sr = cv2.dnn_superres.DnnSuperResImpl_create()
        sr.readModel(fsrcnn)
        sr.setModel("fsrcnn", 3)
    edsr = os.path.expanduser("~/models/EDSR_x3.pb")
    if os.path.exists(edsr) and os.path.getsize(edsr) > 1_000_000:
        sr_logo = cv2.dnn_superres.DnnSuperResImpl_create()
        sr_logo.readModel(edsr)
        sr_logo.setModel("edsr", 3)
except Exception as e:
    print("DNN superres unavailable:", e)


def upscale(im, model=None):
    m = model or sr
    if m is not None:
        arr = cv2.cvtColor(np.array(im), cv2.COLOR_RGB2BGR)
        arr = m.upsample(arr)
        im = Image.fromarray(cv2.cvtColor(arr, cv2.COLOR_BGR2RGB))
    else:
        im = im.resize((im.width * 3, im.height * 3), Image.LANCZOS)
    return im


def enhance(im):
    im = im.filter(ImageFilter.UnsharpMask(radius=1.8, percent=75, threshold=2))
    im = ImageEnhance.Color(im).enhance(1.12)
    im = ImageEnhance.Contrast(im).enhance(1.06)
    return im


shots = {}
for shot, name, col, y0, y1 in TILES:
    dest = os.path.join(OUT, f"{name}.jpg")
    if os.path.exists(dest) and os.path.getsize(dest) > 15_000:
        continue
    if shot not in shots:
        shots[shot] = Image.open(f"{UP}Captura_de_Tela_({shot}).png").convert("RGB")
    x0, x1 = COLS[col]
    tile = shots[shot].crop((x0, y0 + TRIM_TOP, x1, y1))
    out = enhance(upscale(tile))
    out.save(dest, quality=90, optimize=True, progressive=True)
    print(name, out.size)

# Real WhatsApp feedback post from screenshot 27 col 0 row 2 (avoiding play icon on top right)
s27 = Image.open(f"{UP}Captura_de_Tela_(27).png").convert("RGB")
wa_tile = s27.crop((133, 326, 294, 536))
wa_out = enhance(upscale(wa_tile))
wa_out.save(os.path.join(OUT, "depoimento-whatsapp.jpg"), quality=90, optimize=True, progressive=True)
print("depoimento-whatsapp", wa_out.size)

# Real wedding welcome sign "Caio e Isabel" from screenshot 27 col 2 row 2
wed_tile = s27.crop((507, 346, 650, 536))
wed_out = enhance(upscale(wed_tile))
wed_out.save(os.path.join(OUT, "casamento-caio-isabel.jpg"), quality=90, optimize=True, progressive=True)
print("casamento-caio-isabel", wed_out.size)

# Logo (circle in profile header)
s = Image.open(f"{UP}Captura_de_Tela_(26).png").convert("RGB")
logo = upscale(s.crop((289, 114, 383, 208)), model=sr_logo)
logo = enhance(logo)
mask = Image.new("L", logo.size, 0)
ImageDraw.Draw(mask).ellipse((3, 3, logo.width - 4, logo.height - 4), fill=255)
logo.putalpha(mask)
logo.save(os.path.join(OUT, "logo-gaia.png"))
print("logo", logo.size)
