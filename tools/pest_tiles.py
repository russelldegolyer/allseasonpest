"""Pest pictures for the season card's "Most active" tiles.

Sources: _build/pests/<name>.webp (1536x1024 studio shots on a dark background, made with Figma's image
generator, Dec 31 2026). Each one is cropped to a 2:1 frame with the same margins around the pest, then saved
as img/pests/<name>-400 and -720 in AVIF and WebP.

usage: python3 tools/pest_tiles.py [name ...]
"""
import os, sys
import numpy as np
import cv2
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "_build", "pests")
OUT = os.path.join(ROOT, "img", "pests")
A = 2 / 1
WIDTHS = (400, 720)
# per-picture tweaks: frame on the body and let the long antennae run off the edge (kernel size that removes
# them), and lift a dark pest off the dark background (gain on everything brighter than the background)
CORE = {"cricket": 13, "roach": 11}
ZOOM = {"tick": 0.8, "spider": 0.9, "gnat": 0.88, "mouse": 0.94}  # tighter than the box: the tick's leg tips may touch the edges
GAIN = {"cricket": 1.35}


def subject(rgb, core=0):
    """Background color (median of the border) and the box around everything that isn't background
    (with core, only the thick parts: antennae and thin leg tips don't count)."""
    a = rgb.astype(np.float32)
    border = np.concatenate([a[:16].reshape(-1, 3), a[-16:].reshape(-1, 3), a[:, :16].reshape(-1, 3), a[:, -16:].reshape(-1, 3)])
    bg = np.median(border, axis=0)
    d = np.abs(cv2.GaussianBlur(a, (0, 0), 2.0) - bg).max(axis=2)
    m = cv2.morphologyEx((d > 16).astype(np.uint8), cv2.MORPH_OPEN, np.ones((core or 3, core or 3), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(m, 8)
    keep = np.isin(lab, [i for i in range(1, n) if st[i, cv2.CC_STAT_AREA] >= 60])
    ys, xs = np.nonzero(keep)
    return bg, (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)


def frame(rgb, core=0, gain=1.0, zoom=1.0):
    """2:1 crop with the pest filling it: 5% margin at the sides, 8% above and below, whichever limits."""
    bg, (x0, y0, x1, y1) = subject(rgb, core)
    if gain != 1.0:
        a = rgb.astype(np.float32)
        rgb = np.clip(bg + np.maximum(a - bg, 0) * gain + np.minimum(a - bg, 0), 0, 255).astype(np.uint8)
    cw = max((x1 - x0) / 0.90, (y1 - y0) / 0.84 * A) * zoom
    ch = cw / A
    left, top = int(round((x0 + x1 - cw) / 2)), int(round((y0 + y1 - ch) / 2))
    cw, ch = int(round(cw)), int(round(ch))
    H, W = rgb.shape[:2]
    pad = max(0, -left, -top, left + cw - W, top + ch - H)
    if pad:  # the frame runs past the picture: extend it with the background color
        big = np.empty((H + 2 * pad, W + 2 * pad, 3), np.uint8)
        big[:] = bg.astype(np.uint8)
        big[pad:pad + H, pad:pad + W] = rgb
        rgb, left, top = big, left + pad, top + pad
    return Image.fromarray(rgb[top:top + ch, left:left + cw])


def main(names):
    os.makedirs(OUT, exist_ok=True)
    for nm in names:
        im = frame(np.asarray(Image.open(os.path.join(SRC, nm + ".webp")).convert("RGB")), CORE.get(nm, 0), GAIN.get(nm, 1.0), ZOOM.get(nm, 1.0))
        for w in WIDTHS:
            r = im.resize((w, round(w / A)), Image.LANCZOS)
            base = os.path.join(OUT, f"{nm}-{w}")
            r.save(base + ".avif", quality=52, speed=4)
            r.save(base + ".webp", quality=80, method=6)
        print("wrote", nm)


if __name__ == "__main__":
    main(sys.argv[1:] or sorted(f[:-5] for f in os.listdir(SRC) if f.endswith(".webp")))
