from PIL import Image
import numpy as np
a=np.asarray(Image.open(__import__('sys').argv[1]).convert('RGB')).astype(int)  # tham số: ảnh phong cách
def med(x0,y0,x1,y1):
    v=np.median(a[y0:y1,x0:x1].reshape(-1,3),axis=0).astype(int); return '#%02X%02X%02X'%tuple(v)
def pct(x0,y0,x1,y1,q,key):
    px=a[y0:y1,x0:x1].reshape(-1,3); s=px.sum(axis=1) if key=='lum' else px[:,0]
    sel=px[s>=np.quantile(s,q)]; v=np.median(sel,axis=0).astype(int); return '#%02X%02X%02X'%tuple(v)
pts={
 'lime block TL (10,70)':(5,65,45,95),'lime block TL2 (160,170)':(160,165,195,195),'lime block TR (650,120)':(640,100,700,150),
 'black bg top (260,100)':(236,90,258,112),'black bg (500,150)':(470,100,495,140),
 'violet (220,220) top-left px':(208,208,248,248),'violet mid (230,380)':(210,360,250,395),'violet low (380,390)':(370,385,400,400),
 'violet left-bottom (20,700)':(10,690,40,720),'violet-pink (180,780)':(160,770,195,800),'white-pink (185,785)':(175,790,200,808),
 'yellow (520,640)':(500,630,560,680),'yellow (660,700)':(670,690,720,720),'yellow bottom (300,900)':(280,880,330,915),'yellow (50,850)':(20,820,80,860),
 'tags area bg':(690,250,720,270),
 'dot black TL':(2,3,10,10),'dot olive (8,765)':(3,760,11,768),'dot violet (210,412)':(205,408,212,415),'dot yellow (668,556)':(664,555,671,561),
}
for k,b in pts.items(): print(f'{k:32s}', med(*b))
print('white heading ink', pct(46,481,289,585,0.97,'lum'))
print('26.03 ink', pct(425,50,495,79,0.9,'lum'))
print('body ink', pct(422,426,544,489,0.93,'lum'))
print('dim-paragraph ink (left objective)', pct(60,300,196,400,0.93,'lum'), 'bg', med(10,300,40,400))
print('dim systematic ink', pct(420,528,560,595,0.93,'lum'), 'bg', med(565,528,600,595))
print('tiny mission ink', pct(615,352,712,398,0.93,'lum'), 'bg', med(720,352,735,398))
print('date top ink', pct(499,160,598,190,0.93,'lum'), 'bg', med(420,160,480,190))
print('date bottom ink', pct(416,824,515,855,0.93,'lum'), 'bg', med(540,824,600,855))
print('tag border', pct(618,211,680,233,0.9,'lum'), 'bg', med(682,212,700,232))
print('gridline top tile', med(232,100,233,110), 'cell bg', med(240,100,250,110))
print('gridline mid tile', med(436,250,437,260), 'cell bg', med(442,250,452,260))
print('major line', med(202,300,204,310))
for x in (300, 510, 420):
    print('gradient column x=',x, [ (y, med(x-2,y-2,x+3,y+3)) for y in (5,100,200,300,400,500,600,640,700,760,800,850,900,915) ])
