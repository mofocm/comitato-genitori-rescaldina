"""Genera favicon-16.png (marchio bianco su blu) e le tessere per favicon.ico."""
import numpy as np
from PIL import Image
from scipy import ndimage

K = 12                       # erosione, in px di lavoro: allarga vuoti e distanze
GAMMA = 0.65                 # recupera il peso che il tratto perde nel downsampling
NAV = (0x12, 0x35, 0x5B)
OUT = "fav/favicon-16.png"

masks = [np.array(Image.open(f"fav/shape{i}.png").convert("L")) > 128 for i in range(3)]
eroded = [ndimage.binary_erosion(m, ndimage.generate_binary_structure(2, 1), iterations=K)
          for m in masks]
union = eroded[0] | eroded[1] | eroded[2]

ys, xs = np.nonzero(union)
box = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
side = max(box[2] - box[0], box[3] - box[1])

size, margin = 16, 1
work = int(round(side * size / (size - 2 * margin)))
canvas = np.zeros((work, work), bool)
crop = union[box[1]:box[3], box[0]:box[2]]
oy, ox = (work - crop.shape[0]) // 2, (work - crop.shape[1]) // 2
canvas[oy:oy + crop.shape[0], ox:ox + crop.shape[1]] = crop

a = np.asarray(Image.fromarray((canvas * 255).astype(np.uint8))
               .resize((size, size), Image.LANCZOS)).astype(np.float32) / 255.0
a = np.clip(a, 0, 1) ** GAMMA
rgb = np.stack([NAV[c] + (255 - NAV[c]) * a for c in range(3)], axis=-1)
img = Image.fromarray(rgb.round().astype(np.uint8))
img.save(OUT)

lum = np.asarray(img.convert("L")).astype(int)
print("16px  min/max luminanza:", lum.min(), lum.max())
print("16px  pixel di puro blu:", int((lum <= 48).sum()), "su 256")
print("16px  pixel quasi bianchi (>=200):", int((lum >= 200).sum()))
scale = side / (size - 2 * margin)
print("16px  erosione applicata:", round(K / scale, 2), "px del target")
