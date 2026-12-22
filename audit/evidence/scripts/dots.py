from PIL import Image
import numpy as np
a = np.asarray(Image.open(__import__('sys').argv[1]).convert('RGB')).astype(int)  # tham số: ảnh phong cách
from collections import deque
def comps(mask):
    seen=np.zeros(mask.shape,bool); out=[]
    H,W=mask.shape
    for y in range(H):
        for x in range(W):
            if mask[y,x] and not seen[y,x]:
                q=deque([(y,x)]); seen[y,x]=True; pts=[]
                while q:
                    cy,cx=q.popleft(); pts.append((cy,cx))
                    for dy,dx in ((1,0),(-1,0),(0,1),(0,-1)):
                        ny,nx=cy+dy,cx+dx
                        if 0<=ny<H and 0<=nx<W and mask[ny,nx] and not seen[ny,nx]:
                            seen[ny,nx]=True; q.append((ny,nx))
                out.append(pts)
    return out
def find(x0,y0,x1,y1,pred):
    reg=a[y0:y1,x0:x1]
    m=pred(reg)
    res=[]
    for pts in comps(m):
        ys=[p[0] for p in pts]; xs=[p[1] for p in pts]
        w=max(xs)-min(xs)+1; h=max(ys)-min(ys)+1
        if 8<=w<=18 and 8<=h<=18 and len(pts)>60:
            res.append((round(x0+sum(xs)/len(xs),1), round(y0+sum(ys)/len(ys),1), w, h))
    return res
black = lambda r: r.sum(axis=2) < 120
violet = lambda r: (r[:,:,2]>200)&(r[:,:,0]>120)&(r[:,:,1]<190)
yellow = lambda r: (r[:,:,0]>180)&(r[:,:,1]>200)&(r[:,:,2]<90)
dark = lambda r: (r[:,:,0]<120)&(r[:,:,1]<120)&(r[:,:,2]<60)
print('TL black dots', find(0,0,75,60,black))
print('mid violet dots', find(200,400,280,470,violet))
print('right yellow dots', find(650,545,736,610,yellow))
