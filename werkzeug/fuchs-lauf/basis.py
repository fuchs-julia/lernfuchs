# Gemeinsames für alle Render-Skripte von Fuchs-Lauf (Blender als Python-Modul: pip install bpy numpy scikit-image pillow).
# Maßstab: 1 Einheit = 50 Spiel-Pixel, gerendert mit doppelter Auflösung. Kamera seitlich, 12° von oben, ohne Perspektive.
import bpy, math, numpy as np, os, sys
from mathutils import Vector
S=50; R=2; NEIG=math.radians(12)
def neu(proben=48, licht=None):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.samples=proben; s.cycles.use_denoising=True; s.cycles.adaptive_threshold=.03; s.render.use_persistent_data=False
    s.cycles.max_bounces=6; s.cycles.transparent_max_bounces=16
    s.render.film_transparent=True; s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'
    s.view_settings.view_transform='AgX'
    try: s.view_settings.look='AgX - Medium High Contrast'
    except Exception as e: print(e)
    w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True
    L=dict(himmel=(.55,.72,1.0),hs=.6,sonne=(1.0,.88,.70),ss=5.2,hoehe=52,seite=-38,weich=3,exp=0); L.update(licht or {})
    b=w.node_tree.nodes.get('Background') or w.node_tree.nodes.new('ShaderNodeBackground'); b.inputs[0].default_value=(*L['himmel'],1); b.inputs[1].default_value=L['hs']
    s.view_settings.exposure=L['exp']
    l=bpy.data.lights.new('sonne','SUN'); l.energy=L['ss']; l.color=L['sonne']; l.angle=math.radians(L['weich'])
    o=bpy.data.objects.new('sonne',l); s.collection.objects.link(o)
    # Sonne von links oben, etwas vor der Szene
    h,a=math.radians(L['hoehe']),math.radians(L['seite']); d=Vector((-math.sin(a)*math.cos(h),math.cos(a)*math.cos(h),-math.sin(h)))
    o.rotation_euler=d.to_track_quat('-Z','Y').to_euler()
    return s
def kamera(s,x0,x1,u,o,faktor=1):
    """Ausschnitt in Einheiten: x0..x1, u..o auf dem Bildschirm (0 = Lauflinie)."""
    c=bpy.data.cameras.new('k'); k=bpy.data.objects.new('k',c); s.collection.objects.link(k); s.camera=k
    c.type='ORTHO'; w,h=x1-x0,o-u; c.ortho_scale=max(w,h); c.clip_end=300
    s.render.resolution_x=round(w*S*R*faktor); s.render.resolution_y=round(h*S*R*faktor); s.render.resolution_percentage=100
    f=Vector((0,math.cos(NEIG),-math.sin(NEIG))); up=Vector((0,math.sin(NEIG),math.cos(NEIG)))
    k.location=Vector(((x0+x1)/2,0,0))+up*((u+o)/2)-f*100; k.rotation_euler=(math.pi/2-NEIG,0,0); return k
def rendern(s,pfad): s.render.filepath=os.path.abspath(pfad); bpy.ops.render.render(write_still=True)
def netz(name,v,f,mat=None,glatt=True,link=True,farbe=None):
    m=bpy.data.meshes.new(name); m.from_pydata(np.asarray(v).tolist(),[],np.asarray(f).tolist() if not isinstance(f,list) else f); m.update()
    if glatt: m.shade_smooth()
    if farbe is not None:
        a=m.color_attributes.new('Col','FLOAT_COLOR','POINT'); a.data.foreach_set('color',np.c_[farbe,np.ones(len(farbe))].astype(np.float32).ravel())
    if mat: m.materials.append(mat)
    o=bpy.data.objects.new(name,m)
    if link: bpy.context.scene.collection.objects.link(o)
    return o
def stoff(name,farbe=(.5,.5,.5),rau=.7,attr=None,**k):
    m=bpy.data.materials.new(name); m.use_nodes=True; n=m.node_tree.nodes; b=n.get('Principled BSDF')
    b.inputs['Base Color'].default_value=(*farbe,1); b.inputs['Roughness'].default_value=rau
    for q,v in k.items(): b.inputs[q.replace('_',' ')].default_value=v
    if attr: a=n.new('ShaderNodeAttribute'); a.attribute_name=attr; m.node_tree.links.new(a.outputs['Color'],b.inputs['Base Color'])
    return m
def fang(s,groesse=60):
    o=netz('fang',[(-groesse,-groesse,0),(groesse,-groesse,0),(groesse,groesse,0),(-groesse,groesse,0)],[(0,1,2,3)]); o.is_shadow_catcher=True; return o
def kugel(p,r,mat,name='kugel'):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=16,radius=1,location=p); o=bpy.context.object; o.scale=r if hasattr(r,'__len__') else (r,)*3
    o.data.shade_smooth(); o.data.materials.append(mat); return o
# ---- Formen aus weich verschmolzenen Kegeln (für Tiere) ----
def kegel(P,a,b,ra,rb,sy=1.):
    a,b=np.array(a,float),np.array(b,float); Q=P.copy(); m=a[1]; Q[:,1]=(Q[:,1]-m)/sy; a2,b2=a.copy(),b.copy(); a2[1]=0; b2[1]=(b[1]-m)/sy
    d=b2-a2; h=np.clip(((Q-a2)@d)/max(1e-9,d@d),0,1); return (np.linalg.norm(Q-a2-h[:,None]*d,axis=1)-(ra+(rb-ra)*h))*min(1,sy**.5)
def weich(ds,k):
    ds=np.stack(ds); m=ds.min(0); return m-k*np.log(np.exp(-(ds-m)/k).sum(0))
def huelle(fn,lo,hi,st):
    from skimage.measure import marching_cubes
    ax=[np.arange(l,h,st) for l,h in zip(lo,hi)]; G=np.stack(np.meshgrid(*ax,indexing='ij'),-1).reshape(-1,3)
    D=fn(G).reshape([len(a) for a in ax]); v,f,_,_=marching_cubes(D,0,spacing=(st,)*3); return v+np.array(lo),f
def normalen(v,f):
    a=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); n=np.zeros_like(v)
    for i in range(3): np.add.at(n,f[:,i],a)
    return n/np.maximum(1e-9,np.linalg.norm(n,axis=1))[:,None],np.linalg.norm(a,axis=1)/2
def haare(name,P,C,r0,mat):
    """P: (Haare, Punkte, 3), C: Farbe je Haar"""
    n,k,_=P.shape; h=bpy.data.hair_curves.new(name); h.add_curves([k]*n)
    h.attributes['position'].data.foreach_set('vector',P.astype(np.float32).ravel())
    a=h.attributes.get('radius') or h.attributes.new('radius','FLOAT','POINT')
    r=(np.linspace(1,.12,k)[None]*np.asarray(r0).reshape(-1,1)*np.ones((n,1))).astype(np.float32); a.data.foreach_set('value',r.ravel())
    c=h.attributes.new('Col','FLOAT_COLOR','CURVE'); c.data.foreach_set('color',np.c_[C,np.ones(n)].astype(np.float32).ravel())
    h.materials.append(mat); o=bpy.data.objects.new(name,h); bpy.context.scene.collection.objects.link(o); return o
