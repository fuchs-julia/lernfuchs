# Fuchs: Körper aus Kegeln, Fell aus einzelnen Haaren, 12 Bilder Galopp + 3 Sprungbilder; dazu der Schatten je Bild.
from basis import *
from PIL import Image
OUT=sys.argv[1]; NUR=[int(x) for x in sys.argv[2].split(',')] if len(sys.argv)>2 else range(19); HN=int(os.environ.get('HAARE','90000'))
rs=np.random.default_rng(7)
# Gelenke (x,z) in Ruhe
J=dict(mitte=(-.05,.97),huefte=(-.52,.98),brust=(.36,.98),kopf=(.78,1.27))
B={} # Knochen: (Eltern, Drehpunkt xz, Formen)
Y=.13
def add(n,e,p,*f): B[n]=(e,np.array(p,float),f)
add('brust',None,(-.05,.97),((-.08,0,.99),(.36,0,.98),.205,.25,.9))
add('becken',None,(-.05,.97),((-.08,0,.99),(-.5,0,.97),.205,.22,.88))
add('hals','brust',(.42,1.02),((.42,0,1.02),(.76,0,1.28),.2,.15,.9))
add('kopf','hals',(.76,1.28),((.82,0,1.33),(.86,0,1.32),.17,.17,1),((.80,-.09,1.26),(.80,.09,1.26),.12,.12,1),((.92,0,1.27),(1.2,0,1.205),.095,.043,1),((.95,0,1.33),(1.02,0,1.29),.075,.05,1))
for s,n in((-1,'l'),(1,'r')):
    add('ohr'+n,'kopf',(.75,1.45),((.78,s*.1,1.43),(.735,s*.145,1.68),.085,.012,.5),((.70,s*.1,1.43),(.73,s*.145,1.66),.06,.012,.5))
    add('va'+n,'brust',(.36,.9),((.34,s*Y,.92),(.27,s*Y,.6),.135,.075,.75))
    add('vb'+n,'va'+n,(.27,.6),((.27,s*Y,.6),(.33,s*Y,.27),.07,.045,.9))
    add('vc'+n,'vb'+n,(.33,.27),((.33,s*Y,.27),(.35,s*Y,.08),.045,.045,1),((.35,s*Y,.05),(.43,s*Y,.045),.052,.045,1))
    add('ha'+n,'becken',(-.5,.95),((-.48,s*Y,.92),(-.36,s*Y,.6),.19,.095,.7))
    add('hb'+n,'ha'+n,(-.36,.6),((-.36,s*Y,.6),(-.63,s*Y,.36),.09,.05,.9))
    add('hc'+n,'hb'+n,(-.63,.36),((-.63,s*Y,.36),(-.57,s*Y,.08),.046,.044,1),((-.57,s*Y,.05),(-.48,s*Y,.045),.052,.045,1))
T=[(-.66,1.04),(-.98,1.03),(-1.3,1.02),(-1.6,1.05),(-1.92,1.12)]; TR=[.08,.15,.195,.15,.02]
for i in range(4): add(f's{i}','becken' if i==0 else f's{i-1}',T[i],((T[i][0],0,T[i][1]),(T[i+1][0],0,T[i+1][1]),TR[i],TR[i+1],1))
N=list(B)
def je(P): return np.stack([np.min([kegel(P,*f) for f in B[n][2]],0) for n in N])
v,f=huelle(lambda P:weich(list(je(P)),.022),(-2.05,-.42,-.06),(1.32,.42,1.78),.017)
D=je(v); W=np.exp(-(D-D.min(0))/.035); W/=W.sum(0); W=W.T
no,ar=normalen(v,f); wer=D.argmin(0)
# ---- Farben ----
O=np.array([.62,.155,.022]); OD=np.array([.40,.075,.012]); WS=np.array([.86,.80,.70]); SW=np.array([.028,.018,.015])
def mischf(a,b,t): t=np.clip(t,0,1)[:,None]; return a*(1-t)+b*t
def farbe(P,n,w):
    x,y,z=P.T; nm=np.array(N)[w]; c=np.tile(O,(len(P),1)); c=mischf(c,OD,(z-1.08)*3*(x<.5)*(x>-.7))
    bein=np.char.startswith(nm,'v')|np.char.startswith(nm,'h')&(nm!='hals'); r=rs.normal(0,.02,len(P))
    c=mischf(c,WS,((.86+r-z)*14)*(~bein)*(x>-.4)*(x<.55))                       # Bauch
    c=mischf(c,WS,((x-.34)*7+(1.02+r-z)*9)*(~bein)*(x>.3)*(z<1.2)*(nm!='kopf')) # Brust
    kp=(nm=='kopf'); c=mischf(c,WS,((1.255+r*.5-(x-.95)*.12-z)*28)*kp)              # Schnauze unten, Wangen
    ohr=np.char.startswith(nm,'ohr'); c=mischf(c,SW,((z-1.55)*14)*ohr); c=mischf(c,WS*.8,(np.abs(y)<.105)*(n[:,1]*np.sign(y)<-.2)*ohr*.6)
    c=mischf(c,SW,((.42+r-z)*12)*bein)                                           # dunkle Strümpfe
    c=mischf(c,WS,((-1.6+r*2-x)*12)); c=mischf(c,OD*.8,(1-np.abs(x+1.5)*8)*.6)   # Schwanzspitze
    return c
vc=farbe(v,no,wer)
# ---- Haare in Ruhelage ----
pr=ar*(.6+.4*(np.abs(v[f[:,0],1])>0)); fi=rs.choice(len(f),HN,p=pr/pr.sum()); u=rs.random((HN,2)); u=np.where(u.sum(1,keepdims=True)>1,1-u,u); bw=np.c_[1-u.sum(1),u]
hp=(v[f[fi]]*bw[...,None]).sum(1); hn=(no[f[fi]]*bw[...,None]).sum(1); hn/=np.linalg.norm(hn,axis=1)[:,None]; hW=(W[f[fi]]*bw[...,None]).sum(1); hw=je(hp).argmin(0); hnm=np.array(N)[hw]
st=np.tile([-1.,0,-.35],(HN,1)); L=np.full(HN,.10)
def setz(m,d,l): st[m]=d; L[m]=l
b=np.char.startswith
setz(b(hnm,'v')|(b(hnm,'h')&(hnm!='hals')),(-.25,0,-1),.035); setz((hnm=='val')|(hnm=='var'),(-.5,0,-1),.08); setz((hnm=='hal')|(hnm=='har'),(-.6,0,-.8),.09)
setz(b(hnm,'s'),(-1,0,.08),.21); setz(hnm=='s0',(-1,0,.05),.14); setz(hnm=='s3',(-1,0,.22),.20)
setz(hnm=='hals',(-.75,0,-.7),.14); setz(hnm=='kopf',(-1,0,.02),.032); m=(hnm=='kopf')&(hp[:,0]>.95); L[m]=.014; m=(hnm=='kopf')&(hp[:,0]<.84)&(hp[:,2]<1.3); setz(m,(-.8,0,-.5),.12); setz(b(hnm,'ohr'),(-.1,0,1),.022)
setz((hnm=='brust')&(hp[:,0]>.4),(-.5,0,-1),.15)
L*=rs.uniform(.65,1.15,HN); st+=rs.normal(0,.13,st.shape); st-=hn*(st*hn).sum(1)[:,None]; st/=np.maximum(1e-6,np.linalg.norm(st,axis=1))[:,None]
from scipy.spatial import cKDTree
bi=rs.choice(HN,HN//22,replace=False); nb=bi[cKDTree(hp[bi]).query(hp)[1]]; gl=(hw==hw[nb])
K=4; q=np.linspace(0,1,K); H=np.stack([hp-hn*.004+(st*(t*.93)+hn*(.42*t-.22*t*t))*L[:,None] for t in q],1); H[:,:,2]-=(q**2)[None]*L[:,None]*.12
H+=np.where(gl[:,None,None],(H[nb]-H)*(q**1.6)[None,:,None]*.62,0)
hc=farbe(hp,hn,hw)*rs.uniform(.8,1.15,(HN,1))*rs.uniform(.78,1.2,HN)[nb][:,None]; hr=np.where(b(hnm,'s'),.0042,.0034)
# ---- Haltung ----
def dreh(a): a=math.radians(a); return np.array([[math.cos(a),0,-math.sin(a)],[0,1,0],[math.sin(a),0,math.cos(a)]])
def matrizen(w,hoch):
    M={}
    for n in N:
        e,p,_=B[n]; p3=np.array([p[0],0,p[1]]); A=dreh(w.get(n,0)); t=p3-A@p3
        if e is None: G=dreh(w.get('alles',0)); c=np.array([0,0,.95]); PA,Pt=G,c-G@c+np.array([0,0,hoch])
        else: PA,Pt=M[e]
        M[n]=(PA@A,PA@t+Pt)
    return M
def haltung(i):
    w={}
    if i<12 or i>14:  # 15–18: geduckt laufen
        t=2*math.pi*(i/12 if i<12 else (i-15)/4); si,co=math.sin,math.cos
        for n,ph in(('l',0),('r',-.55)):
            a=t+ph; s=max(0,co(a)); w['va'+n]=6+36*si(a); w['vb'+n]=6+42*s; w['vc'+n]=-88*s-10*max(0,-si(a))
            a=t+ph*.8+math.pi+.35; s=max(0,co(a)); w['ha'+n]=8+38*si(a); w['hb'+n]=-12-44*s+14*max(0,-si(a)); w['hc'+n]=6+40*s-16*max(0,-si(a))
        w['becken']=9*si(t+math.pi+.35); w['brust']=-5*si(t); w['hals']=-6+5*si(t+.6); w['kopf']=2-4*si(t+.4); w['alles']=3*si(t+.9); hoch=.03+.05*si(t+.2)
        for k in range(4): w[f's{k}']=(7 if k==0 else 0)+7*si(t-.8*k+.6)
        for n in'lr': w['ohr'+n]=10+4*si(t-.5)
        if i>14:
            for n in'lr': w['va'+n]=50+16*math.sin(t+(n=='r')*2); w['vb'+n]=-106; w['vc'+n]=84; w['ha'+n]=42+14*math.sin(t+3+(n=='r')*2); w['hb'+n]=-84; w['hc'+n]=72; w['ohr'+n]=62
            w.update(hals=-46,kopf=40,becken=0,brust=0,alles=0,s0=6,s1=4,s2=4,s3=4); hoch=-.5
    else:
        hoch=0; k=i-12
        w=[dict(alles=20,vb=62,va=34,vc=-80,ha=-30,hb=10,hc=-14,becken=-5,hals=-12,kopf=-6,s0=-14,s1=-6,s2=-6,s3=-4),
           dict(alles=4,va=48,vb=34,vc=-62,ha=-28,hb=-24,hc=16,hals=-6,s0=2,s1=4,s2=4,s3=4),
           dict(alles=-13,va=40,vb=8,vc=-14,ha=14,hb=-50,hc=40,hals=8,kopf=8,s0=20,s1=10,s2=8,s3=6)][k]
        w={**{a+n:(x-(9 if n=='r' and a in('va','ha') else 0)) for a,x in w.items() for n in'lr' if a in('va','vb','vc','ha','hb','hc')},**{a:x for a,x in w.items() if a not in('va','vb','vc','ha','hb','hc')}}
        for n in'lr': w['ohr'+n]=14
    return w,hoch
def biegen(P,W,M):
    A=np.stack([M[n][0] for n in N]); t=np.stack([M[n][1] for n in N]); return np.einsum('vb,bij,vj->vi',W,A,P)+W@t
def bild(i,schatten):
    s=neu(24 if schatten else 64); kamera(s,-1.95,2.3 if schatten else 1.45,-.35,1.95)
    w,h=haltung(i); M=matrizen(w,h); V=biegen(v,W,M)
    if i<12 or i>14:
        d=V[:,2].min(); 
        if d<0 or i>14: M=matrizen(w,h-d); V=biegen(v,W,M)
    haut=stoff('haut',rau=.8,attr='Col'); obj=[netz('koerper',V,f,haut,farbe=vc*.6)]
    fell=stoff('fell',rau=.55,attr='Col'); b_=fell.node_tree.nodes['Principled BSDF']; b_.inputs['Specular IOR Level'].default_value=.25
    Pk=np.stack([biegen(H[:,k],hW,M) for k in range(K)],1); obj.append(haare('fell',Pk,hc,hr,fell))
    A,t=M['kopf']; at=lambda p:tuple(A@np.array(p)+t)
    obj.append(kugel(at((1.235,0,1.222)),(.038,.036,.03),stoff('nase',(.012,.01,.01),.25)))
    for sy in(-1,1):
        obj.append(kugel(at((.972,sy*.104,1.352)),(.058,.026,.053),stoff('lid',(.02,.012,.01),.6)))
        obj.append(kugel(at((.976,sy*.114,1.352)),(.042,.026,.043),stoff('auge',(.30,.11,.015),.08,Coat_Weight=1.)))
        obj.append(kugel(at((.984,sy*.127,1.352)),(.021,.014,.026),stoff('pup',(.004,.003,.003),.05,Coat_Weight=1.)))
    if schatten:
        fang(s)
        for o in obj: o.visible_camera=False
    p=f'{OUT}/{"s" if schatten else "f"}{i:02}.png'; rendern(s,p)
if __name__=='__main__':
    os.makedirs(OUT,exist_ok=True)
    for i in NUR:
        if not os.environ.get('NURSCH'): bild(i,False)
        if os.environ.get('SCH'): bild(i,True)
