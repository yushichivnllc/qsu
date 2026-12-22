from PIL import Image
import numpy as np
a=np.asarray(Image.open(__import__('sys').argv[1]).convert('RGB')).astype(int)  # tham số: ảnh phong cách
def inkbox(x0,y0,x1,y1,thr):
    reg=a[y0:y1,x0:x1]; m=(reg.min(axis=2)>thr)
    ys,xs=np.where(m)
    return (x0+xs.min(), y0+ys.min(), x0+xs.max()+1, y0+ys.max()+1) if len(xs) else None
def rows(x0,y0,x1,y1,thr):
    reg=a[y0:y1,x0:x1]; m=(reg.min(axis=2)>thr).sum(axis=1)
    runs=[];s=None
    for i,v in enumerate(m):
        if v>0 and s is None: s=i
        if v==0 and s is not None: runs.append((y0+s,y0+i)); s=None
    if s is not None: runs.append((y0+s,y1))
    return runs
print('heading box', inkbox(35,470,300,590,200))
print('heading rows', rows(35,470,300,590,200))
print('F glyph', inkbox(43,470,56,530,200), ' l ascender', rows(43,478,260,530,200))
print('26.03', inkbox(415,35,520,95,200))
print('body rows', rows(420,420,560,495,150))
print('body box', inkbox(420,420,560,495,150))
print('tags', rows(615,208,700,290,150))
