def L(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    c=[x/12.92 if x<=0.04045 else ((x+0.055)/1.055)**2.4 for x in c]
    return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]
def cr(a,b):
    x,y=sorted([L(a),L(b)],reverse=True); return (x+0.05)/(y+0.05)
pairs=[
 ('white text / black','#FFFFFF','#000000'),('lime / black','#C8F401','#000000'),('black / lime','#000000','#C8F401'),
 ('yellow / black','#FFFF00','#000000'),('black / yellow','#000000','#FFFF00'),
 ('violet #9D62FF / black','#9D62FF','#000000'),('black / violet #9D62FF','#000000','#9D62FF'),('white / violet #9D62FF','#FFFFFF','#9D62FF'),
 ('violet #B47DFF / black','#B47DFF','#000000'),('lavender #CB98FF / black','#CB98FF','#000000'),
 ('body ink #D5DEAB / #364001','#D5DEAB','#364001'),('dim left paragraph','#303224','#020201'),('dim "systematic"','#849B19','#414E01'),
 ('dim "mission" tiny','#26291C','#040401'),('date stamp top','#272724','#060701'),('date stamp bottom','#F9FF73','#A7CB00'),
 ('tag border (non-text)','#ABABA9','#020202'),('grid line (decorative)','#181818','#010101'),
 ('white / olive mid #536501','#FFFFFF','#536501'),('white / olive #7B9501','#FFFFFF','#7B9501'),('white / lime-glow #CEFD00','#FFFFFF','#CEFD00'),
 ('black / olive #7B9501','#000000','#7B9501'),
 # proposed accessible muted text & semantic
 ('muted-proposed #A3A89A / black','#A3A89A','#000000'),('muted-proposed #A3A89A / surface #0E1006','#A3A89A','#0E1006'),
 ('error-proposed #FF6B8B / black','#FF6B8B','#000000'),('black / error-proposed','#000000','#FF6B8B'),
 ('current app ink #073b8f / #fff','#073B8F','#FFFFFF'),
]
for n,f,b in pairs:
    r=cr(f,b); v='AAA' if r>=7 else 'AA' if r>=4.5 else 'AA-large/UI' if r>=3 else 'FAIL'
    print(f'{n:40s} {f} on {b}: {r:5.2f}:1  {v}')
print('--- extra')
for n,f,b in [('white / lime','#FFFFFF','#C8F401'),('body ink #D5DEAB / black','#D5DEAB','#000000'),('dim #849B19 / black','#849B19','#000000'),('black / violet #CB98FF','#000000','#CB98FF'),('lime / violet #9D62FF','#C8F401','#9D62FF'),('black / olive #A5C700','#000000','#A5C700'),('black / lime-glow #CEFD00','#000000','#CEFD00'),('tag border #ABABA9 / #0E1006','#ABABA9','#0E1006'),('border-proposed #6F745F / black','#6F745F','#000000'),('border-proposed #7A8066 / #0E1006','#7A8066','#0E1006'),('success lime / error pink (CVD check)','#C8F401','#FF6B8B')]:
    r=cr(f,b); v='AAA' if r>=7 else 'AA' if r>=4.5 else 'AA-large/UI' if r>=3 else 'FAIL'
    print(f'{n:40s} {f} on {b}: {r:5.2f}:1  {v}')
