# Macht aus den gerenderten Bildern die WebP-Dateien fürs Spiel und gibt die Positionen (Konstante LA in spiele.js) aus.
import sys,os,json,numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
I,O=sys.argv[1:3]; os.makedirs(O,exist_ok=True); WE=sys.argv[3].split(',') if len(sys.argv)>3 else ['sommer','herbst','abend','winter','nacht']
def lade(n,rest=12):
    a=np.asarray(Image.open(f'{I}/{n}.png').convert('RGBA')).astype(np.float32); a[...,3]=np.clip((a[...,3]-rest)*255/(255-rest),0,255)
    if n.startswith('nacht'): a[...,:3]=255*(a[...,:3]/255)**.72*1.12       # Nacht aufhellen, damit man Hindernisse gut sieht
    if n.startswith('abend'): g=a[...,:3].mean(-1,keepdims=True); a[...,:3]=g+(a[...,:3]-g)*.74
    return a
def bild(a): return Image.fromarray(np.clip(a,0,255).astype(np.uint8),'RGBA')
def sp(i,n,q=82): i.save(f'{O}/{n}.webp',quality=q,method=6,alpha_quality=88); print(n,i.size,os.path.getsize(f'{O}/{n}.webp')//1024,'KB')
def bogen(L,breit):
    """einfaches Regal: Bilder nebeneinander, dann nächste Reihe"""
    x=y=h=0; P={}
    for n,i in sorted(L.items(),key=lambda t:-t[1].height):
        if x+i.width>breit: x=0; y+=h+2; h=0
        P[n]=(x,y,i.width,i.height); x+=i.width+2; h=max(h,i.height)
    s=Image.new('RGBA',(breit,y+h)); [s.paste(i,P[n][:2]) for n,i in L.items()]; return s,P
def rauschen(w,h,rs,sx,sy,ok=6):
    z=np.zeros((h,w),np.float32); g=0
    for o in range(ok):
        n=rs.random((max(2,int(h/sy*2**o))+1,max(2,int(w/sx*2**o))+1)).astype(np.float32); z+=np.asarray(Image.fromarray(n).resize((w,h),Image.BICUBIC))*.55**o; g+=.55**o
    return z/g
# Himmel: Verlauf (oben, Mitte, unten), Wolken-Licht, Wolken-Schatten, Menge, Sonne/Mond (x,y,Größe,Farbe)
HI=dict(sommer=((66,134,205),(136,190,228),(214,232,236),(255,252,244),(176,196,216),.50,(.80,.16,.020,(255,246,214))),
 herbst=((98,140,184),(188,196,196),(246,222,180),(255,240,214),(186,172,168),.50,(.78,.26,.022,(255,232,178))),
 abend=((62,60,124),(196,104,112),(255,176,102),(255,170,120),(128,76,116),.52,(.72,.50,.034,(255,226,160))),
 winter=((120,160,198),(182,206,224),(234,238,240),(250,250,252),(182,196,212),.44,(.76,.24,.020,(255,246,228))),
 nacht=((8,14,40),(18,32,74),(46,66,116),(74,90,136),(18,26,56),.56,(.76,.17,.036,(236,240,250))))
DUNST=dict(sommer=(176,208,222),herbst=(236,206,164),abend=(226,138,112),winter=(214,226,236),nacht=(34,52,98))
def himmel(w):
    a,b,c,hl,sch,me,(sx,sy,sg,sf)=HI[w]; W,H=900,1100; rs=np.random.default_rng(len(w)*7); y=np.linspace(0,1,H)[:,None,None]; a,b,c=[np.array(q,np.float32) for q in(a,b,c)]
    z=np.where(y<.5,a+(b-a)*y*2,b+(c-b)*(y*2-1))*np.ones((1,W,1)); X,Y=np.meshgrid(np.arange(W)/W,np.arange(H)/W); r=np.hypot(X-sx,Y-sy*H/W)
    if w=='nacht':
        n=420; px,py=rs.integers(2,W-2,n),(rs.random(n)**1.4*H*.7).astype(int); st=np.zeros((H,W),np.float32); st[py,px]=rs.random(n)**3*900+90; st=gaussian_filter(st,.8); z+=st[...,None]*np.array([.9,.95,1])
    f=np.array(sf,np.float32); z+=(f-z)*(np.exp(-r/.05)*.55+np.exp(-r/.22)*.38)[...,None]*(1 if w!='nacht' else .55)
    sb=np.clip((sg-r)*W/1.6,0,1)[...,None]
    if w=='nacht': m=rauschen(W,H,rs,60,60,4); f=f*(1-.55*np.clip((m-.46)*5,0,1)[...,None]*.6)
    z=z*(1-sb)+f*sb
    n=rauschen(W,H,rs,420,130,7); n2=np.roll(n,(-16,14),(0,1)); d=np.clip((n-me)*7,0,1); d=d*d*(3-2*d)*np.clip(1.25-Y*W/H*1.2,.15,1); li=np.clip(.62+(n-n2)*9,0,1)[...,None]; wo=np.array(sch,np.float32)*(1-li)+np.array(hl,np.float32)*li
    z=z*(1-d[...,None]*.88)+wo*d[...,None]*.88; z+=rs.normal(0,1.1,z.shape); Image.fromarray(np.clip(z,0,255).astype(np.uint8)).save(f'{O}/{w}_himmel.webp',quality=80,method=6)
# linke und obere Kante jedes Bildes in Einheiten (wie in wald.py)
KA=dict(stumpf=(-.95,.95),pilze=(-.85,.95),fels=(-1.05,1.0),turm=(-1.05,2.35),holz=(-1.05,1.15),igel0=(-.75,.75),igel1=(-.75,.75),bau=(-2.4,2.5),feder=(-1.,1.),**{f'schnee{i}':(-.75,1.3) for i in range(8)},stufe3=(-3.3,2.5),stufe4=(-4.7,2.5),stufeh=(-3.9,4.2),hoch=(-2.5,3.9),dornen=(-1.5,1.),tor=(-1.3,5.7),stamm=(-1.45,.25),steg3=(-1.9,2.1),steg4=(-2.5,2.1),traube=(-.3,.32),stern=(-.42,.42),herz=(-.36,.4),**{f'rabe{i}':(-.8,.9) for i in range(4)},**{'bach1.9':(-1.95,1.0),'bach2.8':(-2.4,1.0)})
LA={}
# ---- Fuchs ----
if len(sys.argv)<=3 or 'fuchs' in WE:
    WE=[w for w in WE if w!='fuchs']; F=[bild(lade(f'f{i:02}',4)) for i in range(19)]; w,h=F[0].size; s=Image.new('RGBA',(w*5,h*4)); [s.paste(f,(i%5*w,i//5*h)) for i,f in enumerate(F)]; sp(s,'fuchs',86)
    w=w*5//4; s=Image.new('RGBA',(w//2*5,h//2*4))
    for i in range(19): a=lade(f's{i:02}',10); a[...,:3]=(10,12,24); s.paste(bild(a).resize((w//2,h//2),Image.LANCZOS),(i%5*(w//2),i//5*(h//2)))
    sp(s,'schatten',60)
    G,PG=bogen({n:bild(lade('sommer_'+n)) for n in('traube','stern','herz','rabe0','rabe1','rabe2','rabe3','feder')}|{f'schnee{i}':bild(lade(f'winter_schnee{i}')) for i in range(8)},840); sp(G,'dinge',86); LA.update({n:[p,*KA[n],1] for n,p in PG.items()})
for w in WE:
    himmel(w)
    L={n:bild(lade(f'{w}_{n}')) for n in('stumpf','pilze','fels','turm','holz','igel0','igel1','bau','steg3','steg4')}
    for n in('bach1.9','bach2.8'):
        a=lade(f'{w}_{n}',0); b=a.shape[1]; r=np.minimum(np.arange(b),np.arange(b)[::-1]); a[...,3]*=np.clip((r-6)/50,0,1)[None]; L[n]=bild(a)
    s,PT=bogen(L,1500); sp(s,w+'_teile'); LA.update({n:[p,*KA[n]] for n,p in PT.items()})
    s,PM=bogen({n:bild(lade(f'{w}_{n}')) for n in('stufe3','stufe4','stufeh','hoch','dornen','tor','stamm')},1740); sp(s,w+'_mehr',78); LA.update({n:[p,*KA[n],2] for n,p in PM.items()})
    sp(bild(lade(w+'_boden',0)),w+'_boden',80)
    if w in('herbst','winter','nacht'): sp(bild(lade(w+'_see',0)),w+'_see',80)
    for n,k,un,bl in(('nah',.08,.10,0),('mitte',.24,.22,1.0),('fern',.50,.3,1.3)):
        a=lade(f'{w}_{n}',4); k2=(k+un*np.linspace(0,1,a.shape[0])[:,None,None]**2); a[...,:3]=a[...,:3]*(1-k2)+np.array(DUNST[w])*k2; i=bild(a)
        if bl:  # leichte Tiefen-Unschärfe, seitlich nahtlos
            q=np.asarray(i).astype(np.float32); q[...,:3]*=q[...,3:]/255; q=gaussian_filter(q,(bl,bl,0),mode=('nearest','wrap','nearest')); q[...,:3]/=np.maximum(q[...,3:]/255,1e-3); i=bild(q)
        if n=='fern': i=i.resize((i.width*3//4,i.height*3//4),Image.LANCZOS)
        sp(i,f'{w}_{n}',74)
print('LA='+json.dumps(LA,separators=(',',':')))
