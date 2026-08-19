import numpy as np
from PIL import Image
from scipy import ndimage

R = 640                      # risoluzione di lavoro
NAV = (0x12, 0x35, 0x5B)     # blu del sito

masks = [np.array(Image.open(f"fav/shape{i}.png").convert("L")) > 128 for i in range(3)]


def holes(mask):
    """Pixel di sfondo racchiusi dalla forma."""
    filled = ndimage.binary_fill_holes(mask)
    return filled & ~mask


def erode(mask, k):
    if k == 0:
        return mask
    return ndimage.binary_erosion(mask, ndimage.generate_binary_structure(2, 1), iterations=k)


def build(k, size, margin_px):
    eroded = [erode(m, k) for m in masks]
    union = eroded[0] | eroded[1] | eroded[2]
    ys, xs = np.nonzero(union)
    box = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
    side = max(box[2] - box[0], box[3] - box[1])

    # il marchio deve stare in (size - 2*margin) px del canvas finale
    target = size - 2 * margin_px
    work = int(round(side * size / target))          # canvas quadrato ad alta risoluzione
    canvas = np.zeros((work, work), bool)
    off = (work - side) // 2
    crop = union[box[1]:box[3], box[0]:box[2]]
    canvas[off:off + crop.shape[0], off:off + crop.shape[1]] = crop

    alpha = Image.fromarray((canvas * 255).astype(np.uint8)).resize((size, size), Image.LANCZOS)
    a = np.asarray(alpha).astype(np.float32) / 255.0
    rgb = np.zeros((size, size, 3), np.float32)
    for c in range(3):
        rgb[:, :, c] = NAV[c] + (255 - NAV[c]) * a
    return Image.fromarray(rgb.round().astype(np.uint8)), eroded, union, box, side


def report(k):
    img, eroded, union, box, side = build(k, 16, 1)
    scale = side / 14.0                              # px di lavoro per ogni px del target
    lum = np.asarray(img.convert("L")).astype(int)

    hole_px = []
    for m in eroded:
        h = holes(m)
        lab, n = ndimage.label(h)
        biggest = max((lab == i).sum() for i in range(1, n + 1)) if n else 0
        hole_px.append(round(biggest / scale ** 2, 2))

    # distanza minima fra forme diverse, in px del target
    gaps = []
    for i in range(3):
        for j in range(i + 1, 3):
            d = ndimage.distance_transform_edt(~eroded[i])
            gaps.append(round(d[eroded[j]].min() / scale, 2))

    inside = lum[1:15, 1:15]
    return dict(k=k, erosione_px_target=round(k / scale, 2), fori=hole_px, gap=gaps,
                lum_min=int(inside.min()), lum_max=int(inside.max())), img


for k in (0, 4, 8, 12, 16, 20):
    stats, img = report(k)
    print(stats)
    img.resize((256, 256), Image.NEAREST).save(f"fav/preview-k{k}.png")
