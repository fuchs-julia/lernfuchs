// Baukasten: 3D-Formen im Code zusammensetzen und zu wenigen Netzen verschmelzen (Farbe je Punkt).
import * as T from './three.min.js?v=170';
const c1=new T.Color(),v=new T.Vector3(),n=new T.Vector3(),m=new T.Matrix4(),e=new T.Euler(),q=new T.Quaternion();
export const zufall=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export const lerp=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
export const farbe=(a,b,t)=>new T.Color(a).lerp(c1.set(b),t);
// Form = {p:Punkte, n:Normalen, u:Textur, i:Dreiecke}
export function netz(us,vs,f,o={}){const p=[],u=[],i=[];for(let a=0;a<=vs;a++)for(let b=0;b<=us;b++){const r=f(b/us,a/vs);p.push(r[0],r[1],r[2]);u.push(b/us,a/vs)}
  for(let a=0;a<vs;a++)for(let b=0;b<us;b++){const k=a*(us+1)+b,l=k+us+1;o.um?i.push(k,l,k+1,k+1,l,l+1):i.push(k,k+1,l,k+1,l+1,l)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(i);g.computeVertexNormals();
  if(o.zu!==false){const N=g.attributes.normal;for(let a=0;a<=vs;a++){const k=a*(us+1),l=k+us;v.fromBufferAttribute(N,k).add(n.fromBufferAttribute(N,l)).normalize();N.setXYZ(k,v.x,v.y,v.z);N.setXYZ(l,v.x,v.y,v.z)}}return g}
const pw=(x,k)=>Math.sign(x)*Math.abs(x)**k;
// Ei bis runder Kasten: a,b,c = halbe Größe, k = 1 rund, .3 kastig; f = nachformen(x,y,z)->[x,y,z]
// Feinheit der Rundungen (Gegner und Ferne gröber)
let FEIN=1;export const fein=x=>{FEIN=x};const fe=(n,m)=>Math.max(m,Math.round(n*FEIN));
export const ei=(a,b,c,k=1,f,us=20,vs=14)=>netz(fe(us,6),fe(vs,5),(s,t)=>{const h=s*Math.PI*2,w=(t-.5)*Math.PI,cw=pw(Math.cos(w),k),r=[a*cw*pw(Math.cos(h),k),b*pw(Math.sin(w),k),-c*cw*pw(Math.sin(h),k)];return f?f(...r):r});
// Rohr entlang von Punkten [x,y,z,r]
export function rohr(P,us=10,vs=0,fl=1){const n=P.length-1;vs=fe(vs||n*4,n);us=fe(us,5);const at=t=>{const s=Math.min(n-1e-6,t*n),i=Math.floor(s),f=s-i,a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(n,i+2)];return b.map((_,k)=>.5*(2*b[k]+(c[k]-a[k])*f+(2*a[k]-5*b[k]+4*c[k]-d[k])*f*f+(3*b[k]-a[k]-3*c[k]+d[k])*f*f*f))};
  const A=new T.Vector3(),X=new T.Vector3(),Y=new T.Vector3();return netz(us,vs,(s,t)=>{const p=at(t),q=at(Math.min(1,t+.01)),r=at(Math.max(0,t-.01));A.set(q[0]-r[0],q[1]-r[1],q[2]-r[2]).normalize();X.set(1,0,0);if(Math.abs(A.x)>.9)X.set(0,0,1);Y.crossVectors(A,X).normalize();X.crossVectors(Y,A).normalize();const h=s*Math.PI*2,c=Math.cos(h)*Math.max(.0005,p[3])*fl,d=Math.sin(h)*Math.max(.0005,p[3]);return[p[0]+X.x*c+Y.x*d,p[1]+X.y*c+Y.y*d,p[2]+X.z*c+Y.z*d]})}
// Drehkörper aus [r,y]
export const dreh=(P,us=20)=>netz(us,P.length-1,(s,t)=>{const p=P[Math.round(t*(P.length-1))],h=s*Math.PI*2;return[Math.cos(h)*p[0],p[1],-Math.sin(h)*p[0]]});
export const kasten=(a,b,c)=>new T.BoxGeometry(a*2,b*2,c*2);
export class Bau{constructor(){this.t={}}
  // g Form, f Farbe oder (x,y,z,nx,ny,nz)->Color, pos, rot, gr (Größe), art = Material-Name
  add(g,f,pos=[0,0,0],rot=[0,0,0],gr=1,art='matt'){const s=Array.isArray(gr)?gr:[gr,gr,gr];m.compose(v.set(...pos),q.setFromEuler(e.set(...rot)),n.set(...s));return this.mat(g,f,m,art)}
  mat(g,f,M,art='matt'){const P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv,o=this.t[art]||(this.t[art]={p:[],n:[],c:[],u:[],i:[]}),b=o.p.length/3,nm=new T.Matrix4().copy(M).invert().transpose(),fest=typeof f==='function'?null:new T.Color(f),sp=M.determinant()<0;
    for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(M);n.fromBufferAttribute(N,i).transformDirection(nm);const c=fest||f(v.x,v.y,v.z,n.x,n.y,n.z,i);o.p.push(v.x,v.y,v.z);o.n.push(n.x,n.y,n.z);o.c.push(c.r,c.g,c.b);o.u.push(U?U.getX(i):0,U?U.getY(i):0)}
    const I=g.index;const k=I?I.count:P.count;for(let i=0;i<k;i+=3){const a=b+(I?I.getX(i):i),d=b+(I?I.getX(i+1):i+1),h=b+(I?I.getX(i+2):i+2);sp?o.i.push(a,h,d):o.i.push(a,d,h)}return this}
  beide(g,f,pos,rot,gr,art){this.add(g,f,pos,rot,gr,art);const s=Array.isArray(gr)?gr:[gr||1,gr||1,gr||1];return this.add(g,f,[-pos[0],pos[1],pos[2]],[rot[0],-rot[1],-rot[2]],[-s[0],s[1],s[2]],art)}
  geo(art){const o=this.t[art];if(!o)return null;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(o.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(o.n,3));g.setAttribute('color',new T.Float32BufferAttribute(o.c,3));g.setAttribute('uv',new T.Float32BufferAttribute(o.u,2));g.setIndex(o.i);return g}
  gruppe(M,sch=true){const G=new T.Group();for(const a in this.t){const h=new T.Mesh(this.geo(a),M[a]);h.castShadow=sch&&a!=='licht';h.receiveShadow=sch;G.add(h)}return G}}
// Leinwand-Textur
export function bild(w,h,f,o={}){const c=document.createElement('canvas');c.width=w;c.height=h;const k=c.getContext('2d');f(k,w,h);const t=new T.CanvasTexture(c);t.colorSpace=o.roh?T.NoColorSpace:T.SRGBColorSpace;if(!o.fest)t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=o.an||4;return t}
// Rauschen, das sich nahtlos wiederholt (n Zellen)
export function rausch(n,rnd){const a=Float32Array.from({length:n*n},rnd),w=(x,y)=>a[((y%n)+n)%n*n+((x%n)+n)%n];return(x,y)=>{const i=Math.floor(x),j=Math.floor(y);let f=x-i,g=y-j;f=f*f*(3-2*f);g=g*g*(3-2*g);return lerp(lerp(w(i,j),w(i+1,j),f),lerp(w(i,j+1),w(i+1,j+1),f),g)}}
export const fbm=(r,x,y,o=4)=>{let s=0,a=.5,t=0;for(let i=0;i<o;i++){s+=r(x,y)*a;t+=a;x=x*2+17.3;y=y*2+9.1;a*=.5}return s/t};
