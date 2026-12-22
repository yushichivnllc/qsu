import numpy as np
M = {'deutan': np.array([[0.367322,0.860646,-0.227968],[0.280085,0.672501,0.047413],[-0.011820,0.042940,0.968881]]),
     'protan': np.array([[0.152286,1.052583,-0.204868],[0.114503,0.786281,0.099216],[-0.003882,-0.048116,1.051998]]),
     'tritan': np.array([[1.255528,-0.076749,-0.178779],[-0.078411,0.930809,0.147602],[0.004733,0.691367,0.303900]])}
def lin(h):
    c=np.array([int(h[i:i+2],16)/255 for i in (1,3,5)]); return np.where(c<=0.04045,c/12.92,((c+0.055)/1.055)**2.4)
def lab(rgb):
    X=np.array([[0.4124,0.3576,0.1805],[0.2126,0.7152,0.0722],[0.0193,0.1192,0.9505]])@np.clip(rgb,0,1)
    X=X/np.array([0.95047,1.0,1.08883]); f=np.where(X>0.008856,np.cbrt(X),7.787*X+16/116)
    return np.array([116*f[1]-16,500*(f[0]-f[1]),200*(f[1]-f[2])])
pairs={'success lime vs warning yellow':('#C8F401','#FFFF01'),'success lime vs error pink':('#C8F401','#FF6B8B'),'info lavender vs error pink':('#CB98FF','#FF6B8B'),'violet vs lime':('#9D62FF','#C8F401')}
for n,(a,b) in pairs.items():
    base=np.linalg.norm(lab(lin(a))-lab(lin(b)))
    print(f"{n:34s} normal dE76={base:6.1f} "+' '.join(f"{k}={np.linalg.norm(lab(m@lin(a))-lab(m@lin(b))):6.1f}" for k,m in M.items()))
