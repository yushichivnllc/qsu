"""Tỷ lệ diện tích theo nhóm màu của ảnh phong cách (xấp xỉ vì ảnh JPEG).

Cách dùng: python areas.py <ảnh>   (cần Pillow và NumPy)
Mỗi điểm ảnh thuộc đúng một nhóm, xét theo thứ tự dưới đây.
"""
import sys

import numpy as np
from PIL import Image

a = np.asarray(Image.open(sys.argv[1]).convert("RGB")).astype(int)
r, g, b = a[..., 0], a[..., 1], a[..., 2]
mx, mn = a.max(axis=2), a.min(axis=2)

rules = [
    ("đen (kênh lớn nhất < 40)", mx < 40),
    ("trắng (kênh nhỏ nhất > 220)", mn > 220),
    ("tím, hồng (B > G + 20)", b > g + 20),
    ("lime, vàng sáng (G >= 200, B < 130)", (g >= 200) & (b < 130)),
    ("olive và vùng glow (còn lại)", np.ones(mx.shape, bool)),
]
taken = np.zeros(mx.shape, bool)
for name, mask in rules:
    pick = mask & ~taken
    taken |= pick
    print(f"{100 * pick.mean():5.1f}%  {name}")
