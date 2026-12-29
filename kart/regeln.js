// Fahrregeln vom Fuchs-Kart: Strecke, Karts, Gegner, Sachen. Ohne Grafik, läuft auch in Node (werkzeug/fuchs-kart/pruefen.mjs).
export const RUNDEN=3,cl=(v,a,b)=>v<a?a:v>b?b:v,wrap=a=>{a=(a+Math.PI)%(Math.PI*2);return a<0?a+Math.PI:a-Math.PI};
export const RAND=3.2,RAMPE={l:11,h:1.7},SCHRITT=2; // Randstreifen neben der Straße; Schanze; Abstand der Streckenpunkte
const TURBO=1.32,LENK=1.55;
export const SACHEN=['turbo','eichel','blase'];

// Mittellinie glatt durch die Punkte (Catmull-Rom), danach gleichmäßig alle ~2 m ein Punkt
export function strecke(D){
  const P=D.p,n=P.length,F=[],U=24;
  for(let i=0;i<n;i++){const a=P[(i-1+n)%n],b=P[i],c=P[(i+1)%n],d=P[(i+2)%n];
    for(let j=0;j<U;j++){const t=j/U,q=k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t);F.push([q(0),q(1),q(2),b[3]==='b'&&c[3]==='b'?1:0])}}
  const S=[0];for(let i=0;i<F.length;i++){const a=F[i],b=F[(i+1)%F.length];S.push(S[i]+Math.hypot(b[0]-a[0],b[1]-a[1]))}
  const L=S[F.length],N=Math.round(L/SCHRITT),ds=L/N,x=new Float32Array(N),y=new Float32Array(N),z=new Float32Array(N),br=new Uint8Array(N);
  for(let i=0,j=0;i<N;i++){const s=i*ds;while(S[j+1]<=s)j++;const t=(s-S[j])/(S[j+1]-S[j]),a=F[j],b=F[(j+1)%F.length];x[i]=a[0]+(b[0]-a[0])*t;z[i]=a[1]+(b[1]-a[1])*t;y[i]=a[2]+(b[2]-a[2])*t;br[i]=a[3]}
  const glatt=(A,r,m)=>{for(let k=0;k<m;k++){const B=A.slice();for(let i=0;i<N;i++){let q=0;for(let j=-r;j<=r;j++)q+=B[(i+j+N)%N];A[i]=q/(2*r+1)}}return A};
  glatt(x,3,2);glatt(z,3,2);glatt(y,6,2);
  const fx=new Float32Array(N),fz=new Float32Array(N),phi=new Float32Array(N),k=new Float32Array(N);
  for(let i=0;i<N;i++){const a=(i-1+N)%N,b=(i+1)%N,dx=x[b]-x[a],dz=z[b]-z[a],l=Math.hypot(dx,dz);fx[i]=dx/l;fz[i]=dz/l;phi[i]=Math.atan2(dx,dz)}
  for(let i=0;i<N;i++)k[i]=-wrap(phi[(i+1)%N]-phi[(i-1+N)%N])/(2*ds);glatt(k,2,2); // rechts > 0
  const linie=glatt(Float32Array.from(k,q=>cl(q*90,-.5,.5)*D.b),12,2);
  const T={D,N,L,ds,b:D.b,x,y,z,fx,fz,phi,k,br,linie,rampen:D.rampen.map(r=>r*L),at:f=>f*L};
  T.eis=s=>D.eis.some(([a,b])=>s>=a*L&&s<=b*L);T.tunnel=s=>!!D.tunnel&&s>=D.tunnel[0]*L&&s<=D.tunnel[1]*L;
  return T}
const lp=(A,T,s)=>{const q=((s/T.ds)%T.N+T.N)%T.N,i=Math.floor(q),t=q-i;return A[i]+(A[(i+1)%T.N]-A[i])*t};
export const ort=(T,s,lat)=>{const q=((s%T.L)+T.L)%T.L,fx=lp(T.fx,T,q),fz=lp(T.fz,T,q);return{x:lp(T.x,T,q)-fz*lat,z:lp(T.z,T,q)+fx*lat,phi:Math.atan2(fx,fz),y:hoehe(T,q),fx,fz}};
export const mod=(a,n)=>((a%n)+n)%n;
export function hoehe(T,s,ohne){let h=lp(T.y,T,s);if(!ohne)for(const r of T.rampen){const q=mod(s,T.L)-r;if(q>=0&&q<RAMPE.l)h+=RAMPE.h*(q/RAMPE.l)**1.5}return h}

export const TIERE=[{id:'fuchs',f:0xd8342b},{id:'baer',f:0x2f6fd0},{id:'hase',f:0x9a5fd0},{id:'frosch',f:0xf0b323},{id:'panda',f:0x23a58c},{id:'katze',f:0xf07a2a}];

// Ein Rennen. karts[0] = Kind. ev(name,daten) meldet, was passiert (für Bild und Anzeige).
export function rennen(D,o={}){
  const T=strecke(D),rnd=o.rnd||Math.random,ev=o.ev||(()=>{}),V=D.v,lv=o.lv||1,lim=T.b+RAND,R={T,D,t:0,start:3.6,karts:[],eicheln:[],kisten:[],fertig:0};
  TIERE.forEach((t,i)=>{const reihe=i?i-1:5,s=-7-reihe*5,lat=reihe%2?2.6:-2.6,q=ort(T,s,lat);
    R.karts.push({i,t,ich:!i,s:mod(s,T.L),d:s,lat,x:q.x,z:q.z,y:q.y,phi:q.phi,vphi:q.phi,v:0,vy:0,luft:0,st:0,turbo:0,turboMax:1,dreh:0,rutsch:0,blase:0,ladung:0,lr:0,sache:null,warte:0,schutz:0,neben:0,boden:q.y,basis:i?D.geg[0]+(D.geg[1]-D.geg[0])*((i-1)/4):1,eigen:(rnd()-.5)*3.2,w:rnd()*6,platz:i?i:6,ziel:0})});
  for(const f of D.kisten)for(const l of[-4.6,-1.55,1.55,4.6])R.kisten.push({s:f*T.L,lat:l,weg:0,...ort(T,f*T.L,l)});
  R.turbos=D.turbo.map(([f,l])=>({s:f*T.L,lat:l,...ort(T,f*T.L,l)}));R.pfuetzen=D.pfuetzen.map(([f,l])=>({s:f*T.L,lat:l,r:1.7,...ort(T,f*T.L,l)}));
  const gib=(k,sek,f)=>{if(k.turbo<sek)k.turbo=sek;k.turboMax=f||TURBO;ev('turbo',k)};
  const treffer=k=>{if(k.schutz>0)return;if(k.blase>0){k.blase=0;k.schutz=1;ev('platz',k);return}k.dreh=.95;k.schutz=3.5;k.turbo=0;k.ladung=0;k.v*=.5;ev('treffer',k)};
  R.nutze=k=>{const s=k.sache;if(!s||k.dreh>0||R.start>0||k.ziel)return;k.sache=null;if(s==='turbo')gib(k,1.7,1.36);else if(s==='blase'){k.blase=7;ev('blase',k)}
    else{const z=R.karts.filter(q=>q!==k&&q.d>k.d&&q.d-k.d<130&&!q.ziel).sort((a,b)=>a.d-b.d)[0];R.eicheln.push({s:k.s+2.5,lat:k.lat,von:k,z:z||null,t:0,v:Math.max(k.v,V)*1.75,y:0,x:k.x,zz:k.z});ev('wurf',k)}};
  const wuerfel=k=>{const p=k.platz,r=rnd();return p===1?(r<.7?'blase':'turbo'):p<=3?(r<.45?'eichel':r<.8?'turbo':'blase'):(r<.6?'turbo':r<.95?'eichel':'blase')};
  function senkrecht(k,dt){const h=hoehe(T,k.s),vh=(h-k.boden)/dt;k.boden=h;
    if(!k.luft){const y=k.y+k.vy*dt;if(y-h>.05&&k.vy>1.5){k.luft=.001;k.y=y;ev('sprung',k)}else{k.y=h;k.vy=cl(vh,-9,9)}}
    else{k.luft+=dt;k.vy-=24*dt;k.y+=k.vy*dt;if(k.y<=h){k.y=h;const l=k.luft;k.luft=0;k.vy=cl(vh,-9,9);if(l>.25)ev('landung',k);if(l>.45)gib(k,.6)}}}
  function gemeinsam(k,dt,alt){k.turbo=Math.max(0,k.turbo-dt);k.dreh=Math.max(0,k.dreh-dt);k.rutsch=Math.max(0,k.rutsch-dt);k.blase=Math.max(0,k.blase-dt);k.schutz=Math.max(0,k.schutz-dt);
    if(k.luft)return;const nah=s=>{const a=mod(s-alt,T.L),b=mod(k.s-alt,T.L);return a<=b&&b<20};
    for(const p of R.turbos){const q=mod(k.s-p.s+T.L/2,T.L)-T.L/2;if(q>-3&&q<4.5&&Math.abs(k.lat-p.lat)<2.3)if(k.turbo<.9)gib(k,1.1)}
    for(const p of R.pfuetzen){const q=mod(k.s-p.s+T.L/2,T.L)-T.L/2;if(Math.abs(q)<p.r&&Math.abs(k.lat-p.lat)<p.r+.3&&!k.rutsch&&k.blase<=0&&k.turbo<=0){k.rutsch=.8;ev('platsch',k)}}
    for(const b of R.kisten)if(!b.weg&&nah(b.s)&&Math.abs(k.lat-b.lat)<1.55){b.weg=4;ev('kiste',{b,k});if(!k.sache&&!k.ziel){k.sache=wuerfel(k);k.warte=1.5+rnd()*4;ev('sache',k)}}}
  // Kind: freies Fahren mit Lenkhilfe
  function ich(k,dt,ein){const alt=k.s,i=Math.floor(k.s/T.ds)%T.N,ks=T.k[(i+3)%T.N],eis=T.eis(k.s),wt=cl(ein||0,-1,1);
    k.st+=(wt-k.st)*Math.min(1,dt*8);k.aktiv=Math.abs(wt)>.1?1.6:Math.max(0,(k.aktiv||0)-dt);const hi=D.hilfe*(.2+.8*Math.min(1,k.aktiv)); // Hilfe nur, wer selbst lenkt
    const dr=k.dreh>0?.25:1;k.neben=Math.abs(k.lat)>T.b+.3&&!k.luft?1:0;
    const hang=(T.y[(i+2)%T.N]-T.y[(i-2+T.N)%T.N])/(4*T.ds);
    let mx=V*(1-hang*.45);if(k.turbo>0)mx*=k.turboMax;else if(k.neben)mx*=[.76,.72,.68,.65,.62][lv-1];if(k.rutsch>0)mx*=.62;if(k.dreh>0)mx*=.35;mx*=1-.05*Math.abs(k.st);
    k.v+=k.v<mx?Math.min(mx-k.v,(k.turbo>0?30:11)*V/21*(1.15-.6*k.v/V)*dt):Math.max(mx-k.v,-(k.neben||k.rutsch>0?16:9)*dt);
    const tempo=Math.min(1,k.v/9),phiR=T.phi[(i+2)%T.N];
    k.phi-=(k.st*LENK*dr*(k.luft?.5:1)+ks*k.v*hi)*tempo*dt;                       // eigenes Lenken + Hilfe in der Kurve
    k.phi+=wrap(phiR-k.phi)*(Math.abs(wt)<.15?1.5:.5)*hi*dt;                    // ohne Lenken wieder geradeaus
    const ra=Math.abs(k.lat)/T.b-.5;if(ra>0&&wt*k.lat<=0)k.phi+=Math.sign(k.lat)*ra*1.5*hi*tempo*dt; // am Rand sanft zurück zur Mitte
    const ab=wrap(k.phi-phiR),qm=[.31,.35,.4,.44,.48][lv-1];if(Math.abs(ab)>qm)k.phi-=Math.sign(ab)*Math.min(Math.abs(ab)-qm,6*dt); // zu langes Halten stellt das Kart nicht quer
    k.vphi+=wrap(k.phi-k.vphi)*Math.min(1,(k.rutsch>0?2.2:eis?2.6:k.luft?3:8.5)*dt);
    k.x+=Math.sin(k.vphi)*k.v*dt;k.z+=Math.cos(k.vphi)*k.v*dt;ortung(k);
    const g=T.br[i]||T.tunnel(k.s)?T.b-.7:lim;if(Math.abs(k.lat)>g){const se=Math.sign(k.lat),u=Math.abs(k.lat)-g,q=Math.floor(k.s/T.ds)%T.N;k.x+=T.fz[q]*se*u;k.z-=T.fx[q]*se*u;k.lat=se*g;
      const w=wrap(k.vphi-phiR)*-se;if(w>0){k.v*=1-Math.min(.5,w*4.5*dt);k.vphi=phiR+w*se*.4;k.phi+=wrap(phiR-k.phi)*Math.min(1,7*dt);if(w>.12)ev('rand',k)}}
    // Kurven-Turbo: in der Kurve kräftig lenken lädt auf, loslassen zündet
    const r=Math.sign(k.st),fest=Math.abs(k.st)>.55&&!k.luft&&!k.neben&&k.dreh<=0&&k.v>V*.6;
    if(fest&&(k.lr===r||!k.lr)){k.lr=r;const a=k.ladung;k.ladung+=dt;for(const g of[.8,1.7])if(a<g&&k.ladung>=g)ev('funken',k)}
    else if(Math.abs(k.st)<.35||k.lr!==r||k.neben||k.dreh>0){if(k.ladung>=.8&&!k.neben&&k.dreh<=0)gib(k,k.ladung>=1.7?1.25:.7);k.ladung=0;k.lr=0}
    gemeinsam(k,dt,alt);senkrecht(k,dt)}
  function ortung(k){let i=Math.floor(k.s/T.ds),b=1e9,bi=i;for(let j=-6;j<=8;j++){const q=mod(i+j,T.N),dx=k.x-T.x[q],dz=k.z-T.z[q],e=dx*dx+dz*dz;if(e<b){b=e;bi=q}}
    const dx=k.x-T.x[bi],dz=k.z-T.z[bi],l=dx*T.fx[bi]+dz*T.fz[bi],s=mod(bi*T.ds+l/Math.max(.4,1+0*l),T.L);k.lat=-dx*T.fz[bi]+dz*T.fx[bi];
    k.d+=mod(s-k.s+T.L/2,T.L)-T.L/2;k.s=s}
  // Tiere: fahren auf der Strecke entlang der Ideallinie
  function tier(k,dt){const alt=k.s,me=R.karts[0],i=Math.floor(k.s/T.ds)%T.N;k.w+=dt*.6;
    const ab=k.d-me.d;let f=k.basis+(ab>0?-cl(ab/70,0,1)*[.13,.12,.1,.085,.075][lv-1]:cl(-ab/70,0,1)*[.01,.02,.03,.04,.045][lv-1]);if(me.ziel)f=k.basis;
    let mx=V*f*(1-(T.y[(i+2)%T.N]-T.y[(i-2+T.N)%T.N])/(4*T.ds)*.45);if(k.turbo>0)mx*=1.25;if(k.rutsch>0)mx*=.62;if(k.dreh>0)mx*=.25;mx*=1-Math.min(.06,Math.abs(T.k[(i+4)%T.N])*1.6);if(k.ziel)mx*=.7;
    k.v+=k.v<mx?Math.min(mx-k.v,(k.turbo>0?24:10)*V/21*(1.15-.6*k.v/V)*dt):Math.max(mx-k.v,-12*dt);
    let z=T.linie[(i+5)%T.N]+k.eigen+Math.sin(k.w)*.9;
    for(const q of R.karts)if(q!==k){const a=q.d-k.d;if(a>0&&a<11&&Math.abs(q.lat-k.lat)<2.1&&q.v<k.v+2)z=q.lat+(q.lat>0?-2.8:2.8)}
    for(const p of R.pfuetzen){const a=mod(p.s-k.s,T.L);if(a<22&&Math.abs(p.lat-z)<2.6)z=p.lat+(p.lat>0?-3.2:3.2)}
    if(!k.sache)for(const b of R.kisten){const a=mod(b.s-k.s,T.L);if(a<25&&!b.weg&&Math.abs(b.lat-z)<1.6)z=b.lat}
    const g=T.b-1.2;z=cl(z,-g,g);const dl=cl((z-k.lat)*1.6,-4.2,4.2)*Math.min(1,k.v/12);k.st+=(cl(T.k[i]*14+dl*.12,-1,1)-k.st)*Math.min(1,dt*6);k.lat+=dl*dt;
    const l=k.v*dt/Math.max(.6,1-T.k[i]*k.lat);k.d+=l;k.s=mod(k.s+l,T.L);const q=ort(T,k.s,k.lat);k.x=q.x;k.z=q.z;k.vphi=q.phi;k.phi=q.phi-Math.atan2(dl,Math.max(6,k.v))*.9;
    if(k.sache){k.warte-=dt;if(k.warte<=0){const v=k.sache==='eichel'?R.karts.filter(q=>q!==k&&q.d>k.d&&q.d-k.d<60).sort((a,b)=>a.d-b.d)[0]:1;
      if(!v)k.warte=1;else if(v===me&&(lv<2||me.schutz>0||R.t-(R.letzt||0)<(lv<4?22:15)))k.warte=2;else{if(v===me)R.letzt=R.t;R.nutze(k)}}}
    gemeinsam(k,dt,alt);senkrecht(k,dt)}
  function stossen(){const K=R.karts;for(let a=0;a<K.length;a++)for(let b=a+1;b<K.length;b++){const p=K[a],q=K[b],dx=q.x-p.x,dz=q.z-p.z,e=Math.hypot(dx,dz);if(e>1.95||e<.01||Math.abs(p.y-q.y)>1.4)continue;const u=(1.95-e)/2,nx=dx/e,nz=dz/e;
    for(const[k,se]of[[p,-1],[q,1]]){const j=Math.floor(k.s/T.ds)%T.N,x=nx*u*se,z=nz*u*se;if(k.ich){k.x+=x;k.z+=z;ortung(k)}else k.lat=cl(k.lat+(-x*T.fz[j]+z*T.fx[j]),-T.b+1,T.b-1)}
    const h=p.d<q.d?p:q,v=h===p?q:p;if(h.v>v.v&&Math.abs(h.lat-v.lat)<1.2){const m=h.v-v.v;h.v-=m*.55;v.v+=m*.35}if(p.ich&&!p.stoss){p.stoss=.5;ev('stoss',p)}}if(K[0].stoss)K[0].stoss=Math.max(0,K[0].stoss-1/60)}
  R.schritt=(dt,ein)=>{if(R.start>0){const a=Math.ceil(R.start-.6);R.start-=dt;const b=Math.ceil(R.start-.6);if(a!==b&&b>=0)ev(b?'zaehl':'los',b);if(R.start>.6)return;if(R.start<=.6)R.start=0}
    if(!R.karts[0].ziel)R.t+=dt;R.zeit=(R.zeit||0)+dt;
    for(const k of R.karts){if(k.ich&&!k.ziel)ich(k,dt,ein);else tier(k,dt)}stossen();
    for(const b of R.kisten)b.weg=Math.max(0,b.weg-dt);
    R.eicheln=R.eicheln.filter(e=>{e.t+=dt;e.s=mod(e.s+e.v*dt,T.L);if(e.z){const a=mod(e.z.s-e.s+T.L/2,T.L)-T.L/2;e.lat+=cl(e.z.lat-e.lat,-7*dt,7*dt);if(e.t>.15&&a<1.2&&a>-6){treffer(e.z);ev('knall',e);return false}}const q=ort(T,e.s,e.lat);e.x=q.x;e.zz=q.z;e.y=q.y;if(e.t>3){ev('knall',e);return false}return true});
    const rang=R.karts.slice().sort((a,b)=>(a.ziel&&b.ziel?a.ziel-b.ziel:a.ziel?-1:b.ziel?1:b.d-a.d));rang.forEach((k,i)=>{k.platz=i+1});
    for(const k of R.karts)if(!k.ziel&&k.d>=T.L*RUNDEN){k.ziel=R.zeit;k.turbo=0;if(k.ich){k.platz=1+R.karts.filter(q=>q!==k&&q.ziel&&q.ziel<=k.ziel).length;R.fertig=k.platz;k.eigen=0;ev('ziel',k)}}};
  return R}
