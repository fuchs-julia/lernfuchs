# Wald, Boden, Hindernisse je Welt. Aufruf: python wald.py <Ausgabe> <Welt> <Teil,...>
from basis import *
OUT,WELT,TEILE=sys.argv[1],sys.argv[2],sys.argv[3].split(','); P=16.  # P = Länge, nach der sich Boden/Wald wiederholt
rs=np.random.default_rng(11)
W=dict(
 sommer=dict(licht={},laub=[(.10,.26,.03),(.16,.33,.04),(.07,.20,.03)],gras=[(.10,.27,.025),(.19,.36,.04)],nadel=(.03,.11,.035),erde=(.20,.105,.05),mix=.55),
 herbst=dict(licht=dict(sonne=(1,.78,.5),ss=5.4,hoehe=40,himmel=(.7,.72,.85)),laub=[(.62,.20,.02),(.70,.36,.03),(.45,.08,.02)],gras=[(.26,.24,.04),(.40,.30,.05)],nadel=(.05,.10,.03),erde=(.17,.08,.035),mix=.8),
 abend=dict(licht=dict(sonne=(1,.50,.24),ss=6.2,hoehe=24,himmel=(.55,.45,.85),hs=.55),laub=[(.11,.20,.03),(.18,.24,.04),(.08,.15,.03)],gras=[(.13,.22,.03),(.25,.28,.05)],nadel=(.03,.09,.035),erde=(.19,.09,.05),mix=.35),
 winter=dict(licht=dict(sonne=(1,.90,.78),ss=3.3,hoehe=36,himmel=(.55,.72,1),hs=.75),laub=[(.2,.2,.2)],gras=[(.30,.26,.14),(.42,.36,.2)],nadel=(.025,.08,.045),erde=(.15,.09,.06),mix=0,schnee=1),
 nacht=dict(licht=dict(sonne=(.55,.70,1),ss=1.9,hoehe=55,himmel=(.16,.26,.62),hs=.42),laub=[(.07,.19,.06),(.10,.24,.08)],gras=[(.06,.20,.05),(.11,.27,.08)],nadel=(.03,.10,.05),erde=(.15,.09,.06),mix=.4))[WELT]
SCH=W.get('schnee')
def knoten(m): return m.node_tree.nodes,m.node_tree.links
def koord(n,l,mass,per):
    """Rausch-Koordinate, die sich nach P in x wiederholt"""
    g=n.new('ShaderNodeNewGeometry'); x=n.new('ShaderNodeSeparateXYZ'); l.new(g.outputs['Position'],x.inputs[0])
    if not per:
        o=n.new('ShaderNodeTexCoord'); return o.outputs['Object'],None
    def ma(op,a,b=None):
        q=n.new('ShaderNodeMath'); q.operation=op; (l.new(a,q.inputs[0]) if hasattr(a,'links') else setattr(q.inputs[0],'default_value',a))
        if b is not None: (l.new(b,q.inputs[1]) if hasattr(b,'links') else setattr(q.inputs[1],'default_value',b))
        return q.outputs[0]
    w=ma('MULTIPLY',x.outputs[0],2*math.pi/P); c=n.new('ShaderNodeCombineXYZ'); r=P/2/math.pi
    l.new(ma('MULTIPLY',ma('COSINE',w),r),c.inputs[0]); l.new(ma('MULTIPLY',ma('SINE',w),r),c.inputs[1]); l.new(x.outputs[2],c.inputs[2]); return c.outputs[0],x.outputs[1]
def material(name,f1,f2,gr=4,rau=.9,buckel=.4,per=False,schnee=None,fein=1.,obj=0):
    m=stoff(name,f1,rau); n,l=knoten(m); b=n['Principled BSDF']; v,wq=koord(n,l,gr,per)
    def ns(sc,det=8,rg=.6):
        q=n.new('ShaderNodeTexNoise'); q.noise_dimensions='4D' if per else '3D'; q.inputs['Scale'].default_value=sc; q.inputs['Detail'].default_value=det; q.inputs['Roughness'].default_value=rg; l.new(v,q.inputs['Vector'])
        if per: 
            k=n.new('ShaderNodeMath'); k.operation='MULTIPLY'; l.new(wq,k.inputs[0]); k.inputs[1].default_value=1.; l.new(k.outputs[0],q.inputs['W'])
        return q.outputs[0]
    a=ns(gr); r=n.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.33; r.color_ramp.elements[1].position=.67; r.color_ramp.elements[0].color=(*f1,1); r.color_ramp.elements[1].color=(*f2,1); l.new(a,r.inputs[0]); col=r.outputs[0]
    e=ns(gr*5*fein,6,.65); bu=n.new('ShaderNodeBump'); bu.inputs['Strength'].default_value=buckel; bu.inputs['Distance'].default_value=.08; l.new(e,bu.inputs['Height']); l.new(bu.outputs[0],b.inputs['Normal'])
    if schnee if schnee is not None else SCH:
        g=n.new('ShaderNodeNewGeometry'); s=n.new('ShaderNodeSeparateXYZ'); l.new(g.outputs['Normal'],s.inputs[0]); q=n.new('ShaderNodeMath'); q.operation='MULTIPLY_ADD'; l.new(a,q.inputs[0]); q.inputs[1].default_value=.7; l.new(s.outputs[2],q.inputs[2])
        r2=n.new('ShaderNodeValToRGB'); r2.color_ramp.elements[0].position=.72; r2.color_ramp.elements[1].position=.84; l.new(q.outputs[0],r2.inputs[0]); mx=n.new('ShaderNodeMix'); mx.data_type='RGBA'; l.new(r2.outputs[0],mx.inputs['Factor']); l.new(col,mx.inputs[6]); mx.inputs[7].default_value=(.82,.86,.93,1); col=mx.outputs[2]
    l.new(col,b.inputs['Base Color']); return m
def blattstoff(name,farben,durch=.35):
    m=stoff(name,rau=.55,attr='Col'); b=m.node_tree.nodes['Principled BSDF']; b.inputs['Specular IOR Level'].default_value=.25
    n,l=knoten(m); t=n.new('ShaderNodeBsdfTranslucent'); a=n.new('ShaderNodeAttribute'); a.attribute_name='Col'; l.new(a.outputs['Color'],t.inputs['Color']); mx=n.new('ShaderNodeMixShader'); mx.inputs[0].default_value=durch; l.new(b.outputs[0],mx.inputs[1]); l.new(t.outputs[0],mx.inputs[2]); l.new(mx.outputs[0],n['Material Output'].inputs[0]); return m
def karten(p,d,no,l,b,c,mat,name,link=False):
    """viele Blätter als kleine Rauten: Ort, Richtung, Normale, Länge, Breite, Farbe"""
    n=len(p); d=d/np.linalg.norm(d,axis=1)[:,None]; q=np.cross(d,no); q/=np.maximum(1e-6,np.linalg.norm(q,axis=1))[:,None]; l=np.broadcast_to(l,n)[:,None]; b=np.broadcast_to(b,n)[:,None]
    v=np.stack([p,p+d*l*.45+q*b/2,p+d*l,p+d*l*.45-q*b/2],1).reshape(-1,3); f=np.arange(4*n).reshape(-1,4); return netz(name,v,f,mat,False,link,np.repeat(c,4,0))
def wahl(F,n,s=.25): F=np.array(F); return F[rs.integers(0,len(F),n)]*rs.uniform(1-s,1+s,(n,1))
def kopie(o,p,s=1,r=0,per=True,neig=0):
    for k in((-2,-1,0,1,2) if per else (0,)):
        q=bpy.data.objects.new(o.name,o.data); q.location=(p[0]+k*P,p[1],p[2]); q.scale=(s,)*3 if not hasattr(s,'__len__') else s; q.rotation_euler=(0,neig,r); bpy.context.scene.collection.objects.link(q)
def verein(L,name):
    """mehrere Netze zu einem (für schnelle Kopien)"""
    for o in L:
        if o.name not in bpy.context.scene.collection.objects: bpy.context.scene.collection.objects.link(o)
    bpy.ops.object.select_all(action='DESELECT')
    for o in L: o.select_set(True)
    bpy.context.view_layer.objects.active=L[0]; bpy.ops.object.join(); o=bpy.context.object; o.name=name; bpy.context.scene.collection.objects.unlink(o); return o
def rohr(P_,r,mat,name='rohr',seg=14,wulst=.0):
    P_=np.array(P_,float); t=np.gradient(P_,axis=0); t/=np.linalg.norm(t,axis=1)[:,None]; a=np.cross(t,[.3,1,.1]); a/=np.linalg.norm(a,axis=1)[:,None]; b=np.cross(t,a); w=np.linspace(0,2*math.pi,seg,endpoint=False); r=np.broadcast_to(r,len(P_))
    rr=r[:,None]*(1+wulst*np.sin(w*5+1)[None]+wulst*.6*np.sin(w*8)[None]); v=(P_[:,None]+a[:,None]*(np.cos(w)*rr)[...,None]+b[:,None]*(np.sin(w)*rr)[...,None]).reshape(-1,3); n=len(P_)
    f=[(i*seg+j,i*seg+(j+1)%seg,(i+1)*seg+(j+1)%seg,(i+1)*seg+j) for i in range(n-1) for j in range(seg)]+[tuple(range(seg))[::-1],tuple(range((n-1)*seg,n*seg))]; return netz(name,v,f,mat,True,False)
def rinde(): return material('rinde',(.10,.058,.032),(.22,.14,.085),5,.95,1.,fein=1.4)
def laubbaum(h,k,mat):
    ri=rinde(); L=[rohr([(0,0,-.3),(.03,0,.1),(.05,.03,h*.3),(-.05,.05,h*.6),(.02,0,h*.85)],[.34*k,.2*k,.15*k,.11*k,.03],ri,wulst=.06)]; Z=[]
    for i in range(26):
        z=h*(.38+.54*i/26); w=i*2.4; e=np.array([math.cos(w),math.sin(w),0])*k*1.18*max(.12,1-((z/h-.60)/.36)**2)**.5*rs.uniform(.6,1.2)+[0,0,z+k*.35]; L.append(rohr([(0,.02,z-.25*k),(e*[.5,.5,0]+[0,0,z+.05]),e],[.055*k,.035*k,.012],ri,seg=6)); Z.append((e,rs.uniform(.28,.58)*k))
    Z.append((np.array([0,0,h*.98]),.5*k)); p=[];o=[]
    for e,r in Z:
        n=int(900*(r/k/.45)**2); d=rs.normal(size=(n,3)); d/=np.linalg.norm(d,axis=1)[:,None]; p.append(e+d*r*rs.uniform(.55,1.05,(n,1))*[1,1,.72]); o.append(d)
    p=np.concatenate(p); o=np.concatenate(o); d=o*.4+rs.normal(0,.6,p.shape)+[0,0,-.5]; c=wahl(W['laub'],len(p)); L.append(karten(p,d,o+rs.normal(0,.5,o.shape),rs.uniform(.08,.14,len(p))*k**.5,.062*k**.5,c,mat,'laub')); return verein(L,'laubbaum')
def tanne(h,k,mat,sm):
    L=[rohr([(0,0,-.3),(0,0,.1),(0,0,h*.5),(0,0,h)],[.24*k,.15*k,.09*k,.015],rinde(),wulst=.05)]; p=[];d=[];no=[];sp=[];sd=[]; ln=int(h/.17)
    for i in range(ln):
        z=h*.12+(h*.9)*i/ln; r=k*1.15*(1-(z/h)*.96)**.85*rs.uniform(.85,1.08); m=max(5,int(11*(1-z/h)+4))
        for j in range(m):
            w=2*math.pi*(j+rs.random()*.6)/m+i; e=np.array([math.cos(w),math.sin(w),0]); q=np.array([-e[1],e[0],0]); nn=max(5,int(r*34)); t=np.sort(rs.random(nn)); 
            a=e*(t*r)[:,None]+np.c_[np.zeros((nn,2)),z-.38*r*t+.16*r*t*t]
            for s in(-1,1): p.append(a); d.append(e*.9+q*s*rs.uniform(.5,1.1,(nn,1))+[0,0,-.28]+rs.normal(0,.14,(nn,3))); no.append(np.tile([0,0,1.],(nn,1))+rs.normal(0,.35,(nn,3)))
            if SCH: u=rs.random(nn)<.75; sp.append(a[u]+[0,0,.03]); 
    p=np.concatenate(p); d=np.concatenate(d); n=len(p); g=1-p[:,2]/h; l=rs.uniform(.16,.27,n)*k**.5*(.55+.6*g); c=np.array(W['nadel'])*rs.uniform(.6,1.7,(n,1)); L.append(karten(p,d,np.concatenate(no),l,.05*k**.5,c,mat,'nadeln'))
    if SCH:
        a=np.concatenate(sp); n=len(a); L.append(karten(a-[.0,0,0],rs.normal(0,1,(n,3))*[1,1,.12],np.tile([0,0,1.],(n,1))+rs.normal(0,.2,(n,3)),.2*k**.5,.17*k**.5,np.tile([.85,.89,.96],(n,1)),sm,'schnee'))
    return verein(L,'tanne')
def grasbueschel(p,l,mat,name='gras',breit=.011,ln=1,link=True):
    n=len(p); w=rs.uniform(0,6.28,n); ne=rs.uniform(.1,.55,n)[:,None]; s=np.c_[np.cos(w),np.sin(w),np.zeros(n)]; q=np.c_[-np.sin(w),np.cos(w),np.zeros(n)]*breit; l=l[:,None]; up=np.array([0,0,1.])
    v=np.stack([p-q,p+q,p+up*l*.55+s*l*ne*.35+q*.8,p+up*l*.55+s*l*ne*.35-q*.8,p+up*l*(1-ne*.35)+s*l*ne],1).reshape(-1,3); i=np.arange(n)[:,None]*5; f=[tuple(x) for x in np.concatenate([i+[0,1,2,3]]).tolist()]+[tuple(x) for x in (i+[3,2,4]).tolist()]
    c=wahl(W['gras'],n,.3); cc=np.repeat(c,5,0)*np.tile([.45,.45,.9,.9,1.25],n)[:,None]
    if SCH: cc=np.where((np.arange(5*n)%5>1)[:,None]&(np.repeat(rs.random(n)<.45,5)[:,None]),.8,cc)
    return netz(name,v,f,mat,False,link,cc)
def hoehe(x,y): u=2*math.pi/P*x; return .035*np.sin(3*u+1)*np.cos(y*1.7)+.03*np.sin(7*u+y*2)+.02*np.sin(13*u-y*3)
def mal3(p): return np.concatenate([p+[k*P,0,0] for k in(-1,0,1)])
def stein(r,seed,mat,p=(0,0,0),fl=(1,.85,.75)):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=5,radius=1); o=bpy.context.object; m=o.data; v=np.zeros(len(m.vertices)*3,np.float32); m.vertices.foreach_get('co',v); v=v.reshape(-1,3); q=np.random.default_rng(seed)
    for i in range(26): d=q.normal(size=3); d/=np.linalg.norm(d); h=q.uniform(.68,.92); t=v@d; v-=np.maximum(0,t-h)[:,None]*d*.93
    m.vertices.foreach_set('co',(v*r*np.array(fl)).ravel()); m.shade_smooth(); m.materials.append(mat); o.location=p; return o
def steinstoff(per=False): return material('stein',(.16,.155,.15),(.36,.34,.31),2.5,.85,.7,per=per)
def boden(bach=0):
    """Wegstück mit Grasnarbe und Erdschnitt; bach = Breite einer Lücke mit Wasser"""
    XY=np.stack(np.meshgrid(np.linspace(-P,P*1.0,1281),np.linspace(-.85,3.4,60),indexing='ij'),-1); x,y=XY[...,0],XY[...,1]; z=hoehe(x,y)-.0; 
    def kerbe(x): return np.clip((np.abs(x)-bach/2)/.16,-1,0) if bach else np.zeros_like(x)
    z=z+kerbe(x+.06*np.sin(y*4))*1.05; n,m=x.shape; v=np.stack([x,y,z],-1).reshape(-1,3); I=np.arange(n*m).reshape(n,m); f=np.stack([I[:-1,:-1],I[1:,:-1],I[1:,1:],I[:-1,1:]],-1).reshape(-1,4)
    pf=material('pfad',tuple(np.array(W['erde'])*.9),tuple(np.array(W['erde'])*1.7+.02),1.6,.95,.6,per=True); netz('oben',v,f,pf)
    # Schnittfläche vorn: nach unten dunkler
    zz=np.linspace(0,1,90); X=x[:,0][:,None]*np.ones(90); oben=z[:,0][:,None]; Z=oben-zz*7; ein=.05*np.sin(Z*5+np.sin(X*2*math.pi/P*5)*2)+.04*np.sin(X*2*math.pi/P*23+Z*3); Yv=-.85+np.minimum(zz*8,1)*(.10+ein); v=np.stack([X,Yv,Z],-1).reshape(-1,3); I=np.arange(n*90).reshape(n,90); f=np.stack([I[:-1,:-1],I[:-1,1:],I[1:,1:],I[1:,:-1]],-1).reshape(-1,4)
    e=np.array(W['erde']); er=material('erde',tuple(e*.45),tuple(e*1.05),1.1,.98,1.,per=True,schnee=0); netz('schnitt',v,f,er)
    st=steinstoff(); q=np.random.default_rng(5)
    for i in range(46):
        px,pz=q.uniform(0,P),-q.uniform(.35,5.5); r=q.uniform(.06,.24)
        if 0<bach<50 and abs((px+P/2)%P-P/2)<bach/2+.4 and pz>-1.5: continue
        o=stein(r,i,st,(0,0,0),(1.2,.7,.8)); 
        for k in(-1,0,1): c=bpy.data.objects.new('s',o.data); c.location=(px+k*P,-.80,pz); c.rotation_euler=(0,i,0); bpy.context.scene.collection.objects.link(c)
        bpy.data.objects.remove(o)
    wu=material('wurzel',(.10,.055,.03),(.2,.12,.07),4,.95,.5,schnee=0)
    for i in range(14):
        px=q.uniform(0,P); 
        if bach and abs((px+P/2)%P-P/2)<bach/2+.7: continue
        a=q.uniform(-1,1); o=rohr([(0,.1,-.02),(.1*a,-.02,-.3),(.35*a,-.03,-.65),(.5*a,.0,-1.0-q.random())],[.05,.04,.028,.006],wu,seg=8)
        for k in(-1,0,1): c=bpy.data.objects.new('w',o.data); c.location=(px+k*P,-.80,0); bpy.context.scene.collection.objects.link(c)
    gm=blattstoff('gras',0,.4)
    def gr(n,y0,y1,l0,l1,name):
        p=np.c_[rs.uniform(0,P,n),rs.uniform(y0,y1,n),np.zeros(n)]; p=mal3(p); p[:,2]=hoehe(p[:,0],p[:,1])-.02
        if bach: p=p[np.abs(p[:,0]+.06*np.sin(p[:,1]*4))>bach/2+.05]
        grasbueschel(p,rs.uniform(l0,l1,len(p)),gm,name)
    d=.4 if SCH else 1
    gr(int(8000*d),-.86,-.55,.10,.24,'vorn'); gr(int(1300*d),-.55,.5,.03,.10,'weg'); gr(int(9000*d),.55,1.3,.08,.22,'h1'); gr(int(15000*d),1.2,3.4,.16,.42,'h2')
    # überhängendes Gras an der Kante
    n=int(6500*d); p=mal3(np.c_[rs.uniform(0,P,n),np.full(n,-.86),np.zeros(n)]); p[:,2]=hoehe(p[:,0],p[:,1])-rs.uniform(0,.05,len(p))
    if bach: p=p[np.abs(p[:,0])>bach/2+.12]
    m=len(p); karten(p,np.c_[rs.normal(0,.35,m),-rs.uniform(.3,.7,m),-rs.uniform(.2,1.2,m)],np.tile([0,-1.,.4],(m,1))+rs.normal(0,.3,(m,3)),rs.uniform(.10,.28,m),.03,(wahl(W['gras'],m)*.8 if not SCH else np.where(rs.random((m,1))<.8,.82,wahl(W['gras'],m))),gm,'kante',True)
    if not SCH and WELT!='nacht':  # Blumen bzw. gefallenes Laub
        if WELT=='herbst': n=700; p=mal3(np.c_[rs.uniform(0,P,n),rs.uniform(-.8,2,n),np.zeros(n)]); p[:,2]=hoehe(p[:,0],p[:,1])+.03; p[:,2]=np.where(np.abs(p[:,0])<bach/2+.05,-.405,p[:,2]); m=len(p); karten(p,rs.normal(0,1,(m,3))*[1,1,.15],np.tile([0,0,1.],(m,1))+rs.normal(0,.35,(m,3)),.13,.10,wahl(W['laub'],m),gm,'blaetter',True)
        else:
            n=110; p=np.c_[rs.uniform(0,P,n),rs.uniform(.7,2.6,n),np.zeros(n)]; F=np.array([(.85,.82,.72),(.85,.55,.03),(.55,.25,.75)])[rs.integers(0,3,n)]; fa=np.repeat(F,6,0); w=np.tile(np.arange(6)*math.pi/3,n); q=np.repeat(p,6,0); q[:,2]=hoehe(q[:,0],q[:,1])+np.repeat(rs.uniform(.2,.4,n),6); q=mal3(q); w=np.tile(w,3); fa=np.tile(fa,(3,1)); m=len(q); karten(q,np.c_[np.cos(w),np.sin(w)*.6-.2,np.sin(w)*.6],np.tile([0,-.8,.6],(m,1)),.075,.05,fa,gm,'blumen',True)
    if bach:
        wa=stoff('wasser',(.02,.09,.10) if WELT!='winter' else (.10,.22,.30),.06); b=wa.node_tree.nodes['Principled BSDF']; b.inputs['Specular IOR Level'].default_value=1.; nn,l=knoten(wa); t=nn.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=5; bu=nn.new('ShaderNodeBump'); bu.inputs['Strength'].default_value=.25; l.new(t.outputs[0],bu.inputs['Height']); l.new(bu.outputs[0],b.inputs['Normal'])
        o=stoff('w2',(.02,.09,.10),.1); h=bach/2+.25; tief=bach>50; netz('wasser',[(-h,-.60,-.42),(h,-.60,-.42),(h,3.4,-.42),(-h,3.4,-.42),(-h,-.60,-1.3),(h,-.60,-1.3)],[(0,1,2,3),(4,5,1,0)],wa,False)
def pilz(p,s,mats,ne=0):
    st,hu,pu=mats; t=np.linspace(0,1,14); prof=[(.5*math.sin(a),.30*math.cos(a)) for a in np.linspace(.001,1.65,14)]+[(.40,.0),(.12,.05)]; seg=40; v=[];f=[]
    for r,z in prof: v+=[(r*math.cos(w),r*math.sin(w),z) for w in np.linspace(0,2*math.pi,seg,endpoint=False)]
    for i in range(len(prof)-1): f+=[(i*seg+j,(i+1)*seg+j,(i+1)*seg+(j+1)%seg,i*seg+(j+1)%seg) for j in range(seg)]
    L=[netz('hut',np.array(v)+[0,0,.42],f,hu,True,False),rohr([(0,0,-.03),(0,0,.12),(0,0,.44)],[.15,.10,.09],st,seg=20)]; q=np.random.default_rng(3)
    for i in range(17):
        a,w=math.acos(1-q.uniform(.02,.92)),i*2.4; r=q.uniform(.03,.065); k=kugel((.5*math.sin(a)*math.cos(w),.5*math.sin(a)*math.sin(w),.42+.30*math.cos(a)),(r,r,r*.55),pu); k.rotation_euler=(0,a*.8*math.cos(w),0); bpy.context.view_layer.update(); L.append(k)
    o=verein(L,'pilz'); o.location=p; o.scale=(s,)*3; o.rotation_euler=(0,ne,0); bpy.context.scene.collection.objects.link(o)
def fussgras(x0,x1,n,y0=-.35,y1=.4): p=np.c_[rs.uniform(x0,x1,n),rs.uniform(y0,y1,n),np.full(n,-.01)]; grasbueschel(p,rs.uniform(.06,.2,n),blattstoff('fg',0,.4),'fg')
def szene(n,x0,x1,u,o,bau,sch=True):
    s=neu(32 if n in('boden',) or n[:4]=='bach' else 64,W['licht']); kamera(s,x0,x1,u,o); 
    if sch: fang(s)
    bau(); rendern(s,f'{OUT}/{WELT}_{n}.png')
def stumpf():
    ri=rinde(); a=np.linspace(0,1,9); L=rohr([(0,0,z) for z in(-.05,.04,.15,.3,.58,.60)],[.52,.44,.37,.34,.33,.315],ri,seg=60,wulst=.07); bpy.context.scene.collection.objects.link(L)
    h=stoff('schnittholz',(.55,.36,.19),.8); n,l=knoten(h); t=n.new('ShaderNodeTexWave'); t.wave_type='RINGS'; t.rings_direction='Z'; t.inputs['Scale'].default_value=4.5; t.inputs['Distortion'].default_value=2.5; c=n.new('ShaderNodeTexCoord'); l.new(c.outputs['Object'],t.inputs['Vector']); r=n.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color=(.34,.19,.085,1); r.color_ramp.elements[1].color=(.66,.46,.26,1); l.new(t.outputs[0],r.inputs[0]); l.new(r.outputs[0],n['Principled BSDF'].inputs['Base Color'])
    if SCH: h=stoff('sn',(.82,.86,.93),.6)
    o=rohr([(0,0,.585),(0,0,.612+.05*bool(SCH))],[.30,.29],h,seg=60,wulst=.05); bpy.context.scene.collection.objects.link(o)
    for w in(.4,2.6,3.7,5.4): bpy.context.scene.collection.objects.link(rohr([(.25*math.cos(w),.25*math.sin(w),.16),(.5*math.cos(w),.45*math.sin(w),.05),(.72*math.cos(w),.6*math.sin(w),-.05)],[.13,.09,.03],ri,seg=12))
    fussgras(-.6,.6,150)
def pilze():
    st=material('stiel',(.62,.56,.45),(.8,.75,.65),4,.8,.2,schnee=0); hu=material('hut',(.50,.022,.012),(.62,.05,.02),2,.28,.05); pu=stoff('punkt',(.85,.8,.7),.7); m=(st,hu,pu); pilz((0,0,0),.82,m,.05); pilz((.36,-.2,0),.46,m,.25); pilz((-.33,-.12,0),.36,m,-.25); fussgras(-.6,.6,130)
def fels(g=1):
    m=steinstoff()
    if g==1: stein(.62,3,m,(0,0,.22),(1,.8,.86)); stein(.3,8,m,(.55,-.15,.08)); stein(.2,9,m,(-.6,-.2,.06)); fussgras(-.8,.8,170)
    else: stein(.60,3,m,(0,0,.3),(1,.85,.9)); stein(.52,14,m,(.03,.05,1.05),(.95,.85,1)); stein(.36,21,m,(-.05,.0,1.72),(1,.9,.95)); stein(.28,8,m,(.55,-.15,.1)); fussgras(-.8,.8,170)
def igel(i):
    b=stoff('ig',rau=.8,attr='Col'); v,f=huelle(lambda p:weich([kegel(p,(.12,0,.27),(-.12,0,.29),.22,.25,.95),kegel(p,(-.2,0,.24),(-.42,0,.15),.15,.05),kegel(p,(-.2,-.1,.1),(-.22+.05*i,-.1,.02),.05,.045),kegel(p,(.15,-.1,.1),(.17-.05*i,-.1,.02),.05,.045),kegel(p,(-.2,.1,.1),(-.18-.05*i,.1,.02),.05,.045),kegel(p,(.15,.1,.1),(.13+.05*i,.1,.02),.05,.045)],.03),(-.55,-.35,-.05),(.45,.35,.62),.015)
    netz('k',v,f,b,farbe=np.tile([.36,.22,.12],(len(v),1))); no,ar=normalen(v,f); q=np.random.default_rng(1); n=14000; c=q.choice(len(f),n,p=ar/ar.sum()); p=v[f[c,0]]; d=no[f[c,0]]; k=(p[:,2]>.16)&(p[:,0]>-.27+.1*(.4-p[:,2])); p=p[k];d=d[k]+[.75,0,.12]+q.normal(0,.16,(k.sum(),3)); d/=np.linalg.norm(d,axis=1)[:,None]; t=np.linspace(0,1,3); H=p[:,None]+d[:,None]*(t[None,:,None]*q.uniform(.12,.2,(len(p),1,1))); haare('st',H,np.array([(.10,.06,.035),(.34,.24,.14),(.05,.03,.02)])[q.integers(0,3,len(p))],.0065,stoff('sta',rau=.5,attr='Col'))
    kugel((-.47,0,.155),.034,stoff('n',(.01,.01,.01),.2)); [kugel((-.33,y,.235),.022,stoff('a',(.006,.005,.004),.08)) for y in(-.095,.095)]; [kugel((-.24,y,.31),(.03,.04,.045),stoff('o',(.3,.17,.09),.8)) for y in(-.12,.12)]
def holz():
    ri=rinde(); h=material('sh',(.40,.24,.12),(.62,.43,.24),9,.8,.2,schnee=0)
    for x,z in((-.52,.25),(0,.26),(.52,.25),(-.26,.70),(.27,.71)):
        r=rs.uniform(.24,.27); q=[rohr([(0,-.55,0),(0,-.2,.01),(0,.2,0),(0,.7,0)],r,ri,seg=40,wulst=.03),rohr([(0,-.562,0),(0,-.54,0)],r*.9,h,seg=40,wulst=.03)]
        for i,rr in enumerate((.72,.5,.26)): q.append(rohr([(0,-.565-.001*i,0),(0,-.54,0)],r*rr,stoff('ring',(.36,.2,.09) if i%2==0 else (.58,.4,.22),.8),seg=40,wulst=.03))
        for o in q: o.location=(x,0,z); bpy.context.scene.collection.objects.link(o)
    fussgras(-.9,.9,150,-.7,-.5)
def rabe(i):
    m=stoff('ra',rau=.45,attr='Col'); w=[50,18,-22,14][i]; C=lambda n:np.tile([.028,.03,.045],(n,1))*rs.uniform(.6,1.8,(n,1)); v,f=huelle(lambda p:weich([kegel(p,(-.2,0,0),(.2,0,.02),.15,.12),kegel(p,(-.34,0,.09),(-.36,0,.09),.105,.10)],.03),(-.55,-.3,-.25),(.4,.3,.3),.016); netz('k',v,f,m,farbe=C(len(v)))
    sn=stoff('schn',(.75,.36,.03),.4); netz('schn',[(-.44,-.05,.10),(-.44,.05,.10),(-.44,0,.14),(-.44,0,.03),(-.66,0,.055)],[(0,2,4),(2,1,4),(1,3,4),(3,0,4)],sn,False)
    for y in(-.085,.085): kugel((-.405,y,.13),.026,stoff('w',(.8,.75,.5),.2)); kugel((-.418,y*1.18,.132),.014,stoff('p',(.005,.005,.005),.1))
    n=9; p=np.zeros((n,3))+[.24,0,.02]; a=np.linspace(-.5,.5,n); karten(p,np.c_[np.cos(a),np.sin(a),np.full(n,-.05)],np.tile([0,0,1.],(n,1)),.42,.09,C(n),m,'schwanz',True)
    for s in(-1,1):
        for lage,(ln,k) in enumerate(((1.,16),(.6,16),(.35,14))):
            t=np.linspace(0,1,k); W1=math.radians(w); r=.1+t*.72; kn=np.where(t>.5,(t-.5)*.35*(-1 if w>0 else .6),0); p=np.c_[-.1-.04*t+.1*t**2,s*r*math.cos(W1),.06+r*math.sin(W1)+kn*.8+.012*lage]; d=np.c_[1-.75*t,s*(.05+1.1*t**1.5)*math.cos(W1),(.05+1.1*t**1.5)*math.sin(W1)-.05]; karten(p,d,np.tile([0,-s*math.sin(W1),math.cos(W1)],(k,1)),.52*ln,.12,C(k),m,'fl',True)
def steg(b,H=1.76):  # H = Oberkante, Höhe des Stegs im Spiel (88 bzw. 176 Pixel)
    def f():
        steg_(b)
        for o in list(bpy.context.scene.collection.objects):
            if o.type=='MESH' and o.name!='fang' and not o.name.startswith('fang'): o.location.z+=H
        ri=rinde()
        for s in(-1,1):
            x=s*(b/2-.42)
            for dx in(-.2,.2): bpy.context.scene.collection.objects.link(rohr([(x+dx*2.1,.3,-.1),(x+dx,.24,H*.5),(x-dx*.55,.2,H-.12)],[.085,.075,.065],ri,seg=16,wulst=.06))
        p=np.concatenate([np.c_[rs.normal(s*(b/2-.42)+d,.13,45),rs.normal(.3,.1,45),np.full(45,-.01)] for s in(-1,1) for d in(-.42,.42)]); grasbueschel(p,rs.uniform(.06,.22,len(p)),blattstoff('fg',0,.4),'fg')
    return f
def steg_(b):
    if 1:
        ri=rinde(); o=rohr([(x,0,.02*math.sin(x*5)-.17) for x in np.linspace(-b/2,b/2,14)],[.17]*14,ri,seg=40,wulst=.05); bpy.context.scene.collection.objects.link(o); h=material('sh',(.40,.24,.12),(.62,.43,.24),9,.8,.2,schnee=0)
        for s in(-1,1): o=rohr([(s*(b/2+.006),0,-.17),(s*(b/2-.05),0,-.17)],.15,h,seg=30); bpy.context.scene.collection.objects.link(o)
        mo=blattstoff('moos',0,.3); n=int(1500*b); w=rs.normal(0,.55,n); x=rs.uniform(-b/2+.03,b/2-.03,n); k=rs.random(n)<.45+.55*np.sin(x*5+1); x,w=x[k],w[k]; grasbueschel(np.c_[x,.17*np.sin(w),.17*np.cos(w)-.175+.02*np.sin(x*5)],rs.uniform(.03,.10,len(x)),mo,'moos',.012)
def stufe(b,H):
    """Erdstufe: fester Block, der Fuchs läuft oben drauf"""
    n,m=int(b*22),70; X,Y=np.meshgrid(np.linspace(-b/2,b/2,n),np.linspace(-.82,2.6,m),indexing='ij'); rand=np.clip((b/2-np.abs(X))/.16,0,1)**.5; Z=H+hoehe(X,Y)*.6-(1-rand)*.16
    I=np.arange(n*m).reshape(n,m); fl=lambda I:np.stack([I[:-1,:-1],I[1:,:-1],I[1:,1:],I[:-1,1:]],-1).reshape(-1,4); e=np.array(W['erde'])
    netz('oben',np.stack([X,Y,Z],-1).reshape(-1,3),fl(I),material('pf',tuple(e*.9),tuple(e*1.7+.02),1.6,.95,.6))
    k=60; q=np.linspace(0,1,k); XX=X[:,0][:,None]*np.ones(k); ZZ=Z[:,0][:,None]*(1-q)-.1*q; ein=.05*np.sin(ZZ*5+XX*2)+.05*np.sin(XX*7+ZZ*3)*np.sin(ZZ*4+1); YY=-.82+np.minimum(q*8,1)*(.09+ein); XX=XX*(1-.05*np.sin(q*3.1)*rand[:,0][:,None]*0)+.05*np.sin(ZZ*9+np.sign(XX))*(1-rand[:,0][:,None]); I=np.arange(n*k).reshape(n,k)
    netz('vorn',np.stack([XX,YY,ZZ],-1).reshape(-1,3),fl(I)[:,::-1],material('er',tuple(e*.45),tuple(e*1.05),1.1,.98,1.,schnee=0))
    for s in(-1,1): netz('seite',[(s*b/2,-.75,-.1),(s*b/2,2.6,-.1),(s*b/2,2.6,H-.1),(s*b/2,-.75,H-.1)],[(0,1,2,3)],material('se',tuple(e*.4),tuple(e*.8),1.1,.98,.8,schnee=0))
    st=steinstoff(); g=np.random.default_rng(int(b*10+H))
    for i in range(int(b*H*.8)): stein(g.uniform(.07,.2),i,st,(g.uniform(-b/2+.25,b/2-.25),-.78,g.uniform(.15,H-.4)),(1.2,.6,.8))
    for s in(-1,1):
        z=.08
        while z<H-.3: q_=g.uniform(.15,.26); stein(q_,int(z*50)+5+s,st,(s*(b/2-.05),-.62,z),(1,.8,.85)); z+=q_*1.35
    gm=blattstoff('gst',0,.4); d=.45 if SCH else 1
    def gr(dn,y0,y1,l0,l1):
        c=int(dn*b*d); p=np.c_[rs.uniform(-b/2+.05,b/2-.05,c),rs.uniform(y0,y1,c),np.zeros(c)]; p[:,2]=H+hoehe(p[:,0],p[:,1])*.6-.04; grasbueschel(p,rs.uniform(l0,l1,c),gm,'g')
    gr(480,-.84,-.55,.10,.24); gr(80,-.55,.5,.03,.1); gr(560,.55,1.4,.08,.24); gr(620,1.3,2.6,.14,.34)
    c=int(420*b*d); p=np.c_[rs.uniform(-b/2,b/2,c),np.full(c,-.84),H-rs.uniform(.0,.08,c)]; karten(p,np.c_[rs.normal(0,.35,c),-rs.uniform(.3,.7,c),-rs.uniform(.2,1.2,c)],np.tile([0,-1.,.4],(c,1))+rs.normal(0,.3,(c,3)),rs.uniform(.10,.28,c),.03,(wahl(W['gras'],c)*.8 if not SCH else np.where(rs.random((c,1))<.8,.82,wahl(W['gras'],c))),gm,'k',True)
    fussgras(-b/2-.15,b/2+.15,int(90*b*d),-.98,-.84)
def dornen(b=3.):
    m=material('ranke',(.10,.035,.03),(.20,.075,.05),6,.7,.4,schnee=0); sp=stoff('stachel',(.55,.36,.22),.45); g=np.random.default_rng(6); V=[];F=[]
    for i in range(int(b*7)):
        x0=-b/2+b*(i+.5)/(b*7); w=g.uniform(.45,.8)*g.choice([-1,1]); h=g.uniform(.38,.68); t=np.linspace(0,1,16); y=g.uniform(-.45,.45); x0=np.clip(x0,-b/2+.42,b/2-.42)
        P_=np.c_[x0+w*(t-.5)*.95,y+.12*np.sin(t*6+i),np.sin(t*math.pi)*h-.04]; bpy.context.scene.collection.objects.link(rohr(P_,np.full(16,.036)*g.uniform(.8,1.3),m,seg=8))
        for j in range(1,15):
            for z in range(2):
                a=P_[j]; d=g.normal(size=3); d[2]=abs(d[2])+.3; d/=np.linalg.norm(d); q=np.cross(d,[.3,1,.2]); q/=np.linalg.norm(q); u=np.cross(d,q); n=len(V); V+=[a+q*.028,a-q*.014+u*.024,a-q*.014-u*.024,a+d*g.uniform(.11,.18)]; F+=[(n,n+1,n+3),(n+1,n+2,n+3),(n+2,n,n+3)]
    netz('st',V,F,sp,False); fussgras(-b/2,b/2,int(b*50))
    if not SCH:
        c=int(b*45); p=np.c_[g.uniform(-b/2+.1,b/2-.1,c),g.uniform(-.4,.4,c),g.uniform(.08,.45,c)]; karten(p,g.normal(size=(c,3)),g.normal(size=(c,3)),.12,.08,wahl(W['laub'],c)*.7,blattstoff('dl',0,.3),'dl',True)
def tor():
    m=steinstoff(); g=np.random.default_rng(9)
    # hängender Fels (Durchgang 46 Pixel hoch), dahinter zwei Pfeiler
    for x,z,r in((0,1.76,.72),(-.12,2.66,.70),(.1,3.52,.66),(0,4.34,.6),(-.05,5.07,.48)): stein(r,int(z*10),m,(x,0,z),(.98,.9,.94))
    for s in(-1,1):
        for z in(.3,1.0,1.7,2.4,3.1): stein(.46,int(z*20)+s+3,m,(s*.62,1.35,z),(1,.9,.95))
    mo=blattstoff('mo',0,.35); c=900; p=np.c_[g.uniform(-.6,.6,c),g.uniform(-.8,-.25,c),g.choice([1.02,1.95,2.9,3.75,4.6],c)+g.normal(0,.07,c)]; karten(p,np.c_[g.normal(0,.3,c),-g.uniform(.1,.4,c),-g.uniform(.5,1,c)],np.tile([0,-1.,.3],(c,1)),g.uniform(.12,.34,c),.045,wahl(W['gras'],c) if not SCH else np.full((c,3),.82),mo,'ranken',True); fussgras(-1.1,1.1,120,.8,1.6)
def stamm():
    ri=rinde(); h=material('sh',(.40,.24,.12),(.62,.43,.24),9,.8,.2,schnee=0); b=2.6
    for y in(-.42,.0,.42):
        o=rohr([(x,y,-.21+.015*math.sin(x*4+y*9)) for x in np.linspace(-b/2,b/2,12)],[.21]*12,ri,seg=36,wulst=.05); bpy.context.scene.collection.objects.link(o)
        for s in(-1,1): bpy.context.scene.collection.objects.link(rohr([(s*(b/2+.006),y,-.21),(s*(b/2-.05),y,-.21)],.185,h,seg=30))
    se=stoff('seil',(.62,.47,.27),.9)
    for x in(-.85,.85):
        for y in(-.42,0,.42): w=np.linspace(0,2*math.pi,24); bpy.context.scene.collection.objects.link(rohr(np.c_[x+.02*np.sin(w*3),y+.235*np.cos(w),-.21+.235*np.sin(w)],.03,se,seg=8))
def feder():
    st=material('stiel',(.62,.50,.34),(.82,.72,.55),4,.8,.3,schnee=0); hu=material('hut',(.55,.20,.03),(.78,.36,.06),1.5,.25,.05,schnee=0); a=np.linspace(.001,1.62,18); prof=[(.80*math.sin(t),.36*math.cos(t)) for t in a]+[(.66,-.05),(.2,.0)]; seg=48; w=np.linspace(0,2*math.pi,seg,endpoint=False); v=np.array([(r*math.cos(t),r*math.sin(t),z+.42) for r,z in prof for t in w]); f=[(i*seg+j,(i+1)*seg+j,(i+1)*seg+(j+1)%seg,i*seg+(j+1)%seg) for i in range(len(prof)-1) for j in range(seg)]
    netz('hut',v,f,hu); bpy.context.scene.collection.objects.link(rohr([(0,0,-.05),(0,0,.15),(0,0,.44)],[.34,.27,.24],st,seg=30)); ge=stoff('punkt',(.95,.78,.35),.4)
    for i in range(13): t=math.acos(1-(i+.5)/13*.9); u=i*2.4; kugel((.80*math.sin(t)*math.cos(u),.80*math.sin(t)*math.sin(u),.42+.36*math.cos(t)),(.08,.08,.035),ge)
def schneeball(i):
    m=stoff('sb',(.86,.90,.97),.75,Subsurface_Weight=.2); bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=6,radius=1); o=bpy.context.object; me=o.data; v=np.zeros(len(me.vertices)*3,np.float32); me.vertices.foreach_get('co',v); v=v.reshape(-1,3); v0=v/np.linalg.norm(v,axis=1)[:,None]; v=v0.copy(); g=np.random.default_rng(4)
    for _ in range(60): d=g.normal(size=3); d/=np.linalg.norm(d); v+=np.exp(((v0@d)-1)*g.uniform(15,60))[:,None]*v0*g.uniform(-.06,.07)
    a=i*math.pi/4; A=np.array([[math.cos(a),0,-math.sin(a)],[0,1,0],[math.sin(a),0,math.cos(a)]]); me.vertices.foreach_set('co',((v@A.T)*.58).astype(np.float32).ravel()); me.shade_smooth(); me.materials.append(m); o.location=(0,0,.56); br=stoff('zw',(.12,.07,.04),.9)
    for _ in range(5): d=g.normal(size=3); d/=np.linalg.norm(d); q=(A@d)*.55+[0,0,.56]; bpy.context.scene.collection.objects.link(rohr([q,q+(A@(d+g.normal(0,.5,3)))*.13],[.022,.012],br,seg=6))
def traube():
    m=stoff('tr',(.17,.03,.30),.22,Coat_Weight=.4,Subsurface_Weight=.25); q=np.random.default_rng(4); z=.0
    for r,k in((.085,4),(.13,7),(.14,7),(.11,5),(.065,3),(0,1)):
        for j in range(k): a=2*math.pi*j/k+z*9; kugel((r*math.cos(a)+q.normal(0,.006),r*math.sin(a),z),.066*q.uniform(.92,1.06),m)
        z-=.083
    s=stoff('stiel',(.12,.09,.03),.8); bpy.context.scene.collection.objects.link(rohr([(0,0,.03),(.01,0,.12),(.05,0,.2)],[.014,.013,.016],s,seg=8)); b=stoff('bl',(.09,.27,.03),.5); w=np.linspace(0,2*math.pi,31)[:-1]; r=.13*(1+.28*np.cos(5*w)); netz('b',np.r_[[(.02,-.02,.15)],np.c_[.11+r*np.cos(w),-.05+.02*np.cos(w*2.5),.13+r*.75*np.sin(w)]],[(0,i+1,(i+1)%30+1) for i in range(30)],b)
def stern():
    m=stoff('gold',(1,.62,.08),.22,Metallic=.85); m.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value=(1,.5,.05,1); m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=.35
    w=np.arange(10)*math.pi/5+math.pi/2; r=np.where(np.arange(10)%2==0,.36,.17); v=np.r_[np.c_[r*np.cos(w),np.zeros(10),r*np.sin(w)],[(0,-.15,0),(0,.15,0)]]; o=netz('stern',v,[(i,(i+1)%10,10) for i in range(10)]+[((i+1)%10,i,11) for i in range(10)],m,False); b=o.modifiers.new('b','BEVEL'); b.width=.035; b.segments=4
def herz():
    m=stoff('hz',(.75,.02,.03),.18,Coat_Weight=.6); v,f=huelle(lambda p:((p[:,0]/.26)**2+2.0*(p[:,1]/.26)**2+(p[:,2]/.26)**2-1)**3-(p[:,0]/.26)**2*(p[:,2]/.26)**3,(-.4,-.25,-.35),(.4,.25,.42),.012); netz('h',v,f,m)
def bau_():
    e=material('hue',tuple(np.array(W['erde'])*.7),tuple(np.array(W['erde'])*1.3),2,.95,.8,schnee=0); dk=stoff('dunkel',(.006,.004,.003),1); a=np.linspace(0,math.pi,40); v=[];n=24
    XY=np.stack(np.meshgrid(np.linspace(-2.6,2.6,140),np.linspace(-.6,3,80),indexing='ij'),-1).reshape(-1,2); z=1.9*np.exp(-(XY[:,0]/1.35)**4)*np.clip((XY[:,1]+.35)/.5,0,1)**.5; I=np.arange(140*80).reshape(140,80); v=np.c_[XY,z-.14]; netz('h',v,np.stack([I[:-1,:-1],I[1:,:-1],I[1:,1:],I[:-1,1:]],-1).reshape(-1,4),e)
    q=np.random.default_rng(2); n=26000; p=np.c_[q.uniform(-2.2,2.2,n),q.uniform(-.3,3,n)]; z=1.9*np.exp(-(p[:,0]/1.35)**4)*np.clip((p[:,1]+.35)/.5,0,1)**.5-.14; k=(z>-.06)&~((p[:,0]**2/.62**2+((z-.45)/.75)**2<1)&(p[:,1]<.35)); grasbueschel(np.c_[p,z][k],q.uniform(.1,.26,k.sum()),blattstoff('g',0,.4),'g')
    st=steinstoff()
    for i,w in enumerate(np.linspace(-.15,math.pi+.15,11)): stein(.17+.03*(i%3),i,st,(.62*math.cos(w),-.42,.42+.66*math.sin(w)))
    kugel((0,-.18,.42),(.56,.16,.62),dk)
if __name__=='__main__':
    os.makedirs(OUT,exist_ok=True)
    A=dict(stumpf=(-.95,1.25,-.35,.95,stumpf),pilze=(-.85,1.15,-.35,.95,pilze),fels=(-1.05,1.3,-.35,1.0,fels),turm=(-1.05,1.45,-.35,2.35,lambda:fels(2)),holz=(-1.05,1.35,-.4,1.15,holz),igel0=(-.75,.85,-.25,.75,lambda:igel(0)),igel1=(-.75,.85,-.25,.75,lambda:igel(1)),steg3=(-1.9,3.0,-.35,2.1,steg(3.2)),steg4=(-2.5,3.6,-.35,2.1,steg(4.4)),stufe3=(-3.3,4.2,-.35,2.5,lambda:stufe(6.,1.68)),stufe4=(-4.7,5.6,-.35,2.5,lambda:stufe(8.8,1.68)),stufeh=(-3.9,5.6,-.35,4.2,lambda:stufe(7.2,3.36)),hoch=(-2.5,4.6,-.35,3.9,steg(4.4,3.52)),dornen=(-1.5,1.5,-.3,1.,dornen),tor=(-1.3,2.4,-.35,5.7,tor),feder=(-1.,1.4,-.3,1.,feder),**{f'schnee{i}':(-.75,1.3,-.35,1.3,lambda i=i:schneeball(i)) for i in range(8)},bau=(-2.4,2.6,-.35,2.5,bau_))
    B_=dict(stamm=(-1.45,1.45,-.62,.25,stamm),traube=(-.3,.34,-.56,.32,traube),stern=(-.42,.42,-.42,.42,stern),herz=(-.36,.36,-.36,.4,herz),**{f'rabe{i}':(-.8,.9,-.8,.9,lambda i=i:rabe(i)) for i in range(4)})
    for t in TEILE:
        if t in A: szene(t,*A[t])
        elif t in B_: szene(t,*B_[t],sch=False)
        elif t=='boden': szene(t,0,P,-6,1.0,boden,False)
        elif t=='see': szene(t,0,P,-6,1.0,lambda:boden(99.),False)
        elif t[:4]=='bach': b=float(t[4:]); szene(t,-b/2-1,b/2+1,-6,1.0,lambda:boden(b),False)
        elif t in('nah','mitte','fern'):
            s=neu(24,W['licht']); bm=blattstoff('laub',0,.35); nm=blattstoff('nadel',0,.15); sm=blattstoff('schn',0,.2)
            lb=[laubbaum(h,k,bm) for h,k in((5.2,1.35),(4.3,1.15),(6.0,1.5))] if W['mix'] else []; tn=[tanne(h,k,nm,sm) for h,k in((5.6,1.2),(4.4,1.05),(7,1.45))]
            def baum(x,y,g):
                L=lb if rs.random()<W['mix'] else tn; kopie(L[rs.integers(len(L))],(x,y,0),g*rs.uniform(.85,1.15),rs.uniform(0,6.28))
            hi=dict(nah=4.2,mitte=9.5,fern=1)[t]; G=netz('bo',[(-60,-2,-.02),(60,-2,-.02),(60,hi,-.02),(-60,hi,-.02)],[(0,1,2,3)],material('wb',tuple(np.array(W['gras'][0])*.7),tuple(np.array(W['gras'][1])*.8),1,.95,.3,per=True))
            gm=blattstoff('gr',0,.4)
            if t=='nah':
                for i in range(5): baum(P*(i+rs.uniform(.15,.85))/5,rs.uniform(1.2,3.5),1.05)
                for i in range(16): x=rs.uniform(0,P); kopie((lb or tn)[rs.integers(len(lb or tn))],(x,rs.uniform(.3,2),-.35),rs.uniform(.16,.28),rs.uniform(0,6))
                n=26000; p=mal3(np.c_[rs.uniform(0,P,n),rs.uniform(-.5,4,n),np.zeros(n)]); grasbueschel(p,rs.uniform(.15,.5,len(p)),gm); kamera(s,0,P,-.6,8.6)
            elif t=='mitte':
                for i in range(34): baum(P*(i+rs.random())/34,rs.uniform(0,9),.62)
                kamera(s,0,P,-.6,6.6)
            else:
                # Hügelkette mit kleinen Bäumen
                x=np.linspace(-2*P,2*P,900); hh=lambda x:1.5+1.0*np.sin(2*math.pi*x/P+.6)+.55*np.sin(4*math.pi*x/P+2)+.2*np.sin(10*math.pi*x/P)
                for r in range(9):
                    y=r*1.1; 
                    for i in range(46): xx=P*(i+rs.random())/46; L=lb if rs.random()<W['mix']*.8 else tn; kopie(L[rs.integers(len(L))],(xx,y,hh(xx)*min(1,r/8)-.25),rs.uniform(.17,.27),rs.uniform(0,6.28))
                X,Yv=np.meshgrid(x,np.linspace(-1,10,30),indexing='ij'); Z=hh(X)*np.clip(Yv/8.8,0,1); I=np.arange(X.size).reshape(X.shape); netz('hu',np.stack([X,Yv,Z],-1).reshape(-1,3),np.stack([I[:-1,:-1],I[1:,:-1],I[1:,1:],I[:-1,1:]],-1).reshape(-1,4),material('hm',tuple(np.array(W['gras'][0])*.6),tuple(np.array(W['gras'][1])*.7),1,.95,.3,per=True)); kamera(s,0,P,-.3,7.5)
            rendern(s,f'{OUT}/{WELT}_{t}.png')
