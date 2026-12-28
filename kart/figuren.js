// Karts, Tiere und Sachen als 3D-Modelle. Fahrtrichtung +z, Maße in Metern.
import * as T from './three.min.js?v=170';
const V=new URL(import.meta.url).search,{Bau,ei,rohr,dreh,netz,kasten,farbe,fein,sm,lerp,rausch,zufall,bild}=await import('./form.js'+V);
const C=x=>new T.Color(x),ra=rausch(16,zufall(5));
// Fell: leicht fleckig, unten dunkler
const fell=(a,o={})=>{const c=new T.Color(a);return(x,y,z)=>{const f=.9+.2*ra(x*14+40,y*14+z*11+40);const d=o.y0!==undefined?lerp(.62,1,sm(o.y0,o.y1,y)):1;return new T.Color(c.r*f*d,c.g*f*d,c.b*f*d)}};
const zwei=(a,b,w)=>{const A=fell(a),B=fell(b);return(x,y,z,nx,ny,nz)=>A(x,y,z).lerp(B(x,y,z),w(x,y,z,nx,ny,nz))};
export function stoffe(){return{lack:new T.MeshStandardMaterial({vertexColors:true,roughness:.24,metalness:.05,envMapIntensity:1.1}),matt:new T.MeshStandardMaterial({vertexColors:true,roughness:.82,envMapIntensity:.7}),chrom:new T.MeshStandardMaterial({vertexColors:true,roughness:.22,metalness:.92,envMapIntensity:1.3}),glanz:new T.MeshStandardMaterial({vertexColors:true,roughness:.08,envMapIntensity:1.4}),licht:new T.MeshBasicMaterial({vertexColors:true}),reifen:new T.MeshStandardMaterial({vertexColors:true,roughness:.9,envMapIntensity:.45})}}

function rad(B,r,b,f){ // Reifen mit Profil + Felge, Achse = x
  const pro=[[.60,-.42],[.70,-.5],[.86,-.5],[.95,-.42],[1,-.27],[1,0],[1,.27],[.95,.42],[.86,.5],[.70,.5],[.60,.42]],g=netz(36,pro.length-1,(s,t)=>{const i=Math.round(t*(pro.length-1)),p=pro[i],k=i>2&&i<8&&Math.floor(s*36+(i>5?1:0))%3===0&&i!==5?.945:1,h=s*Math.PI*2;return[p[1]*b*2,Math.cos(h)*p[0]*r*k,Math.sin(h)*p[0]*r*k]});
  B.add(g,(x,y,z)=>{const d=Math.hypot(y,z)/r;return farbe(0x2b2c31,0x17181b,sm(.98,.9,d))},undefined,undefined,1,'reifen');
  const fe=o=>dreh(o.map(([a,h])=>[a*r,h*b*2]),24),R=[0,0,-Math.PI/2],W=C(0xf4efe4),K=C(f);
  B.add(fe([[.62,-.42],[.62,.42]]),0x3a3c42,undefined,R,1,'chrom');B.add(fe([[.64,.44],[.60,.5],[.54,.46],[.52,.3]]),K,undefined,R,1,'lack');B.add(fe([[.52,.2],[.3,.24],[.0,.24]]),0x55585f,undefined,R,1,'chrom');
  for(let i=0;i<5;i++){const h=i/5*Math.PI*2;B.add(ei(.05*b*2,.27*r,.095*r,.6,null,8,6),W,[.33*b*2,Math.cos(h)*.3*r,Math.sin(h)*.3*r],[h,0,0],1,'lack')}B.add(ei(.07*b*2,.13*r,.13*r,1,null,10,8),K,[.42*b*2,0,0],undefined,1,'lack')}

const TAU=Math.PI*2;
const KOPF={ // Köpfe um (0,0,0), Blick nach +z
 fuchs(B){const o=0xf07a2c,w=0xfff4e6,d=0x3b2320;B.add(ei(.36,.315,.34,.95,(x,y,z)=>[x*(1+.12*sm(.1,-.2,y)),y,z]),zwei(o,w,(x,y,z)=>sm(-.06,-.14,y-.25*Math.abs(x)+ .1*sm(.1,.3,z))*sm(-.12,.12,z)));
  B.add(ei(.15,.12,.24,1,(x,y,z)=>{const k=1-.45*sm(0,.24,z);return[x*k,y*k,z]}),zwei(o,w,(x,y)=>sm(-.03,-.08,y)),[0,-.09,.33]);B.add(ei(.055,.045,.045),0x1c1416,[0,-.055,.565],undefined,1,'glanz');
  for(const s of[-1,1]){for(const[a,l,h]of[[.55,.25,-.1],[.95,.21,-.17],[.2,.2,-.02]])B.add(rohr([[0,0,0,.1],[s*l*.5,-.02,0,.08],[s*l,-.05,-.03,.001]],8,8,.6),fell(w),[s*.24,h,.08],[0,-s*(a-.5),-s*.12]);
   B.add(rohr([[0,0,0,.15],[s*.02,.16,-.01,.125],[s*.05,.33,-.02,.055],[s*.065,.40,-.02,.004]],14,14,.55),zwei(o,d,(x,y)=>sm(.42,.5,y)),[s*.205,.19,-.03],[0,s*.25,-s*.1]);
   B.add(rohr([[0,0,0,.1],[s*.02,.15,0,.08],[s*.045,.29,0,.012]],10,10,.4),fell(0xffe3cc),[s*.205,.22,.035],[0,s*.25,-s*.1])}},
 baer(B){const o=0x8a5a38,h=0xc99a6b;B.add(ei(.37,.34,.34,.95),fell(o));B.add(ei(.17,.13,.14),fell(h),[0,-.09,.29]);B.add(ei(.06,.045,.04),0x1c1416,[0,-.03,.42],undefined,1,'glanz');for(const s of[-1,1]){B.add(ei(.125,.125,.07),fell(o),[s*.27,.27,-.02],[0,0,-s*.4]);B.add(ei(.075,.075,.04),fell(h),[s*.265,.265,.035],[0,0,-s*.4])}},
 hase(B){const o=0xe9e2da,r=0xf2b3b4;B.add(ei(.33,.31,.32,.96),fell(o));B.add(ei(.13,.1,.1),fell(0xffffff),[0,-.1,.27]);B.add(ei(.035,.028,.025),0xd97784,[0,-.05,.37],undefined,1,'glanz');for(const s of[-1,1]){B.add(ei(.09,.075,.07),fell(0xffffff),[s*.075,-.13,.29]);const P=s>0?[[0,0,0,.07],[s*.05,.24,-.03,.105],[s*.1,.5,-.09,.085],[s*.12,.62,-.13,.005]]:[[0,0,0,.07],[s*.05,.22,-.02,.105],[s*.17,.42,.02,.09],[s*.30,.40,.07,.01]];B.add(rohr(P,14,16,.55),fell(o),[s*.12,.24,-.04]);B.add(rohr(P.map(q=>[q[0],q[1],q[2]+.035,q[3]*.62]),10,14,.4),fell(r),[s*.12,.24,-.02])}},
 frosch(B){const o=0x63b647,h=0xd9ecaa;B.add(ei(.39,.28,.35,.95,(x,y,z)=>[x*(1+.08*sm(0,-.2,y)),y,z]),(x,y,z,nx,ny)=>zwei(o,h,()=>sm(-.05,-.14,y)*sm(-.1,.1,z))(x,y,z));for(const s of[-1,1]){B.add(ei(.135,.135,.13),fell(o),[s*.2,.24,.04]);B.add(ei(.1,.1,.06),0xffffff,[s*.205,.25,.125],[0,s*.15,0],1,'glanz');B.add(ei(.05,.06,.03),0x17181b,[s*.205,.25,.17],[0,s*.15,0],1,'glanz');B.add(ei(.04,.03,.02),fell(0xe88d7a),[s*.27,-.06,.27])}B.add(rohr([[-.2,.02,.2,.012],[-.1,-.045,.31,.014],[0,-.06,.34,.014],[.1,-.045,.31,.014],[.2,.02,.2,.012]],6,16),0x2f6b27,[0,-.03,.005]);for(let i=0;i<5;i++)B.add(ei(.05,.02,.05),fell(0x3f8f33),[[-.12,.1,.02,-.2,.22][i],[.2,.235,.24,.1,.08][i],[-.2,-.13,-.02,-.22,-.23][i]],[-.6,0,0])},
 panda(B){const o=0xf5f1ea,d=0x26252b;B.add(ei(.37,.335,.34,.95),fell(o));B.add(ei(.14,.11,.12),fell(0xffffff),[0,-.1,.28]);B.add(ei(.05,.038,.035),0x17181b,[0,-.055,.395],undefined,1,'glanz');for(const s of[-1,1]){B.add(ei(.125,.125,.075),fell(d),[s*.27,.27,-.02],[0,0,-s*.4]);B.add(ei(.095,.115,.05),fell(d),[s*.15,.02,.27],[0,s*.35,s*.45])}},
 katze(B){const o=0xeaa53a,d=0xa85f1d,w=0xfff3df,st=(x,y,z)=>sm(.35,.75,Math.sin(z*30+Math.abs(x)*9+1.4))*sm(.02,.16,y);B.add(ei(.36,.31,.33,.95),(x,y,z)=>zwei(o,d,()=>st(x,y,z))(x,y,z));B.add(ei(.125,.095,.1),fell(w),[0,-.1,.29]);B.add(ei(.035,.026,.025),0xd56f78,[0,-.055,.385],undefined,1,'glanz');for(const s of[-1,1]){B.add(rohr([[0,0,0,.14],[s*.03,.14,0,.1],[s*.055,.29,-.01,.004]],12,12,.55),fell(o),[s*.2,.19,-.02],[0,s*.25,-s*.12]);B.add(rohr([[0,0,0,.09],[s*.03,.12,0,.06],[s*.05,.22,0,.004]],10,10,.4),fell(0xf4b9a6),[s*.2,.2,.04],[0,s*.25,-s*.12]);for(const a of[-.1,.12])B.add(rohr([[0,0,0,.006],[s*.14,a*.4,0,.005],[s*.27,a,-.03,.002]],4,6),0xffffff,[s*.1,-.09,.32])}}};
const augen=(B,y,x,z,r=.052)=>{for(const s of[-1,1]){B.add(ei(r,r*1.25,r*.6),0x1a1210,[s*x,y,z],[0,s*.35,0],1,'glanz');B.add(ei(r*.33,r*.33,r*.2),0xffffff,[s*x+r*.3,y+r*.55,z+r*.5],undefined,1,'licht')}};
const KOERPER={fuchs:[0xf07a2c,0xfff4e6],baer:[0x8a5a38,0xc99a6b],hase:[0xe9e2da,0xffffff],frosch:[0x63b647,0xd9ecaa],panda:[0x26252b,0xf5f1ea],katze:[0xeaa53a,0xfff3df]};
const SCHWANZ={ // hängt hinten über den Motor
 fuchs:B=>B.add(rohr([[0,0,0,.05],[.02,.02,-.18,.13],[.1,.12,-.42,.2],[.2,.34,-.6,.195],[.24,.58,-.6,.12],[.22,.76,-.52,.004]],18,30),zwei(0xf07a2c,0xfff6ea,(x,y,z)=>sm(.5,.62,y+.06*ra(x*40+60,z*40+60)))),
 katze:B=>B.add(rohr([[0,0,0,.045],[-.02,.02,-.25,.05],[-.08,.2,-.45,.05],[-.12,.5,-.45,.05],[-.02,.7,-.4,.045],[.08,.72,-.38,.02]],10,30),(x,y,z)=>zwei(0xeaa53a,0xa85f1d,()=>sm(.3,.7,Math.sin(y*34-z*14)))(x,y,z)),
 hase:B=>B.add(ei(.12,.12,.12),fell(0xffffff),[0,.05,-.1]),baer:B=>B.add(ei(.09,.09,.08),fell(0x8a5a38),[0,.03,-.06]),panda:B=>B.add(ei(.09,.09,.08),fell(0xf5f1ea),[0,.03,-.06]),frosch(){}};

export function kart(t,M,grob){fein(grob?.55:.85); // -> {g, koerper, kopf, schwanz, raeder:[vl,vr,hl,hr], lenkrad}
  const G=new T.Group(),L=C(t.f),dk=L.clone().multiplyScalar(.45),hell=C(0xfff6e6),lack=(x,y)=>L.clone().lerp(dk,sm(.36,.16,y)),streif=(x,y,z)=>Math.abs(x)<.1?hell.clone():Math.abs(x)<.125?dk.clone():lack(x,y,z);
  const B=new Bau();
  B.add(ei(.47,.07,.98,.35,(x,y,z)=>[x*(1-.42*sm(.1,1,z)),y,z],20,8),0x24262b,[0,.2,-.02]);
  B.add(ei(.36,.17,.64,.62,(x,y,z)=>[x*(1-.34*sm(-.1,.64,z)),y*(1-.35*sm(-.1,.64,z)),z],36,18),streif,[0,.36,.62],[.09,0,0],1,'lack');          // Nase
  B.add(ei(.5,.022,.15,.5,null,20,8),L,[0,.21,1.18],undefined,1,'lack');B.beide(ei(.02,.07,.15,.5,null,10,8),L,[.5,.25,1.18],[0,0,0],1,'lack');               // Frontflügel
  B.beide(ei(.17,.15,.5,.55,(x,y,z)=>[x*(1-.25*sm(.1,.5,z)),y*(1-.2*sm(.1,.5,z)),z],20,14),lack,[.47,.33,-.06],[0,0,0],1,'lack');                      // Seitenkästen
  B.beide(ei(.012,.05,.3,.6,null,10,6),hell,[.64,.36,-.08],[0,0,0],1,'lack');B.beide(ei(.09,.07,.03,.6,null,10,8),0x17181b,[.46,.36,.42],[0,0,0]);
  B.add(rohr([[-.33,.44,.2,.035],[-.36,.47,-.1,.035],[-.33,.52,-.4,.035],[0,.54,-.5,.035],[.33,.52,-.4,.035],[.36,.47,-.1,.035],[.33,.44,.2,.035]],8,30),0x2c2e34);
  B.add(ei(.33,.34,.09,.6,(x,y,z)=>[x*(1-.18*sm(0,.34,y)),y,z-.12*sm(-.2,.34,y)],20,14),0x2a2d36,[0,.62,-.42]);                                              // Sitz
  B.add(ei(.24,.13,.17,.4),0x6b7078,[0,.45,-.74],undefined,1,'chrom');for(let i=0;i<4;i++)B.add(ei(.25,.011,.18,.4,null,14,6),0xa6abb3,[0,.40+i*.045,-.74],undefined,1,'chrom'); // Motor
  B.add(ei(.1,.05,.1,.8),0xd9402f,[0,.60,-.74],undefined,1,'lack');
  B.beide(rohr([[.16,.42,-.7,.045],[.27,.42,-.84,.05],[.27,.46,-1.0,.055],[.27,.5,-1.12,.07]],12,16),0xd5d8dd,[0,0,0],[0,0,0],1,'chrom');B.beide(ei(.055,.055,.01),0x0c0c0e,[.27,.5,-1.12],[.35,0,0]);
  B.add(rohr([[-.5,.3,-.86,.035],[-.46,.29,-1.04,.038],[0,.28,-1.09,.038],[.46,.29,-1.04,.038],[.5,.3,-.86,.035]],8,24),0x3a3d44,undefined,undefined,1,'chrom');
  B.beide(ei(.075,.035,.02,.5,null,12,8),0xff3b2a,[.41,.345,-1.055],[0,0,0],1,'licht');B.beide(ei(.05,.045,.03),0xfff2c4,[.16,.40,1.17],[.2,0,0],1,'licht');
  B.add(rohr([[-.6,.31,.72,.028],[.6,.31,.72,.028]],8,2),0x8b9098,undefined,undefined,1,'chrom');B.add(rohr([[-.62,.33,-.66,.035],[.62,.33,-.66,.035]],8,2),0x8b9098,undefined,undefined,1,'chrom');
  const kar=B.gruppe(M);G.add(kar);
  // Fahrer
  const K=new Bau(),[fa,fb]=KOERPER[t.id];K.add(ei(.25,.3,.21,.95,(x,y,z)=>[x*(1+.12*sm(.1,-.25,y)),y,z]),zwei(fa,fb,(x,y,z)=>sm(.04,.14,z-.0*y)),[0,.72,-.18]);
  K.beide(rohr([[.2,.86,-.16,.085],[.3,.74,.02,.08],[.2,.7,.22,.075],[.13,.73,.3,.07]],12,14),fell(t.id==='panda'?0x26252b:t.id==='fuchs'?0x4a2a22:fa),[0,0,0],[0,0,0]);
  K.beide(rohr([[.12,.5,-.1,.1],[.17,.52,.2,.09],[.16,.42,.46,.08]],10,10),fell(t.id==='panda'?0x26252b:fa),[0,0,0],[0,0,0]);
  K.add(rohr(Array.from({length:9},(_,i)=>{const h=i/8*TAU;return[Math.sin(h)*.19,.95+.015*Math.cos(h*2),-.16+Math.cos(h)*.17,.065]}),10,32),(x,y,z)=>C(t.f).lerp(C(0xfff6e6),Math.sin(Math.atan2(x,z+.16)*9)>.1?.9:0));
  const leib=K.gruppe(M);G.add(leib);
  const H=new Bau();KOPF[t.id](H);if(t.id!=='frosch')augen(H,t.id==='panda'?.03:.045,t.id==='panda'?.145:.15,t.id==='panda'?.312:t.id==='hase'?.265:.285,t.id==='panda'?.035:.052);
  // Rennbrille auf der Stirn
  if(t.id!=='frosch'){H.add(rohr(Array.from({length:18},(_,i)=>{const h=i/16*TAU,b=t.id==='hase'?.94:1;return[Math.sin(h)*.338*b,.12+.05*Math.cos(h),-.005+Math.cos(h)*.318*b,.026]}),8,48,1),0x2b2c31);for(const s of[-1,1]){H.add(ei(.105,.075,.045,.8),0xf3c04a,[s*.105,.175,.295],[-.45,s*.3,0],1,'chrom');H.add(ei(.082,.055,.03,.8),0x69c4e0,[s*.105,.183,.327],[-.45,s*.3,0],1,'glanz')}}
  const kopf=H.gruppe(M);kopf.position.set(0,1.27,-.12);G.add(kopf);
  const S=new Bau();SCHWANZ[t.id](S);const schwanz=S.gruppe(M);schwanz.position.set(0,.68,-.5);G.add(schwanz);
  const W=new Bau();W.add(new T.TorusGeometry(.15,.022,8,24),0x24262b);W.add(ei(.045,.045,.03),L,undefined,undefined,1,'lack');W.add(kasten(.13,.014,.01),0x9aa0a8);const lenkrad=new T.Group(),lr=W.gruppe(M,false);lenkrad.add(lr);lenkrad.position.set(0,.74,.34);lenkrad.rotation.x=-.5;G.add(lenkrad);
  const raeder=[[-1,.70,.27,.13,.72],[1,.70,.27,.13,.72],[-1,.68,.32,.17,-.66],[1,.68,.32,.17,-.66]].map(([s,x,r,b,z])=>{const R=new Bau();rad(R,r,b,t.f);const roll=R.gruppe(M);if(s<0)roll.rotation.y=Math.PI;const a=new T.Group(),d=new T.Group();d.add(roll);a.add(d);a.position.set(s*x,r,z);G.add(a);return{a,d,r}});
  fein(1);return{g:G,kar,leib,kopf,schwanz,lenkrad,lr,raeder}}

export function eichel(M){const B=new Bau();B.add(dreh([[0,-.36],[.05,-.33],[.17,-.24],[.25,-.08],[.26,.06]],20),fell(0xc98a3c),undefined,undefined,1,'lack');B.add(dreh([[.3,.04],[.32,.1],[.26,.22],[.12,.3],[0,.32]],20),(x,y,z)=>C(0x6e4524).multiplyScalar(.7+.6*ra(x*22+30,z*22+y*20+30)));B.add(rohr([[0,.3,0,.035],[.02,.44,.02,.03]],8,4),0x5a371c);return B.gruppe(M)}
export const kisteForm=()=>ei(.62,.62,.62,.28,null,28,20);
