"""Надпись на этикетке бутылки поверх готовой обложки: изгиб по цилиндру, свет этикетки и капли воды остаются поверх букв.
python3 episodes/L02-cola/cover_label.py <вход.jpg> <выход.png> [Cola]"""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
src, out, word = sys.argv[1], sys.argv[2], (sys.argv[3] if len(sys.argv) > 3 else 'Cola')
X0, Y0, K = 640, 540, 3                                             # вырез вокруг этикетки, внутри считаем ×3
im = Image.open(src).convert('RGB'); box = (X0, Y0, X0 + 560, Y0 + 420); a0 = im.crop(box)
a = np.asarray(a0.resize((560 * K, 420 * K), Image.LANCZOS)).astype(float)
TX, TY = [290, 500, 700, 900, 1100, 1300, 1490], [250, 242, 250, 268, 295, 332, 378]      # верхний край этикетки
BX, BY = [210, 400, 600, 800, 1000, 1200, 1430], [840, 848, 865, 890, 912, 940, 970]      # нижний
Y, X = np.mgrid[0:420 * K, 0:560 * K].astype(float); v = np.full_like(X, 0.5)
for _ in range(8):                                                  # обратная развёртка: пиксель → место на этикетке
    L, R = 290 + (210 - 290) * v, 1490 + (1430 - 1490) * v; s = (X - L) / (R - L)
    t = np.interp(290 + s * 1200, TX, TY); b = np.interp(210 + s * 1220, BX, BY); v = np.clip((Y - t) / (b - t), -0.5, 1.5)
u = np.arcsin(np.clip(2 * s - 1, -1, 1)) / np.pi + 0.5
TW, TH = 2400, 1000; m = Image.new('L', (TW, TH)); d = ImageDraw.Draw(m); f = ImageFont.truetype('assets/fonts/Pacifico.ttf', 770)
bb = d.textbbox((0, 0), word, font=f); d.text(((TW - bb[2] - bb[0]) / 2 - 40, (TH - bb[3] - bb[1]) / 2 - 10), word, font=f, fill=255)
M = np.asarray(m).astype(float) / 255; ix, iy = np.clip(u * TW, 0, TW - 1).astype(int), np.clip(v * TH, 0, TH - 1).astype(int)
k = np.where((s > 0) & (s < 1) & (v > 0) & (v < 1), M[iy, ix], 0)
bl = lambda q, r: np.asarray(Image.fromarray(np.uint8(np.clip(q, 0, 255))).filter(ImageFilter.GaussianBlur(r))).astype(float)
k = bl(k * 255, 1.6) / 255; lum = a @ [0.3, 0.59, 0.11]; low = bl(lum, 26); sh = np.clip(low / 82, 0.5, 1.35)
base = np.array([255, 246, 228]) * (0.66 + 0.34 * sh)[..., None]     # кремовая краска в свете этикетки
det = (lum - bl(lum, 9))[..., None]                                 # капли и блики — поверх краски
txt = np.clip(base + np.where(det > 0, det * 0.7, det * 1.7), 0, 255)
sd = np.roll(np.roll(bl(k * 255, 7) / 255, 7, 0), 5, 1)[..., None]; res = a * (1 - 0.45 * sd)
res = res * (1 - 0.95 * k[..., None]) + txt * 0.95 * k[..., None]
r = Image.fromarray(np.uint8(np.clip(res, 0, 255))).resize((560, 420), Image.LANCZOS)
mk = Image.fromarray(np.uint8(np.clip(np.maximum(k, sd[..., 0]) * 900, 0, 255))).resize((560, 420)).filter(ImageFilter.GaussianBlur(1.5)); im.paste(r, box[:2], mk); im.save(out)
