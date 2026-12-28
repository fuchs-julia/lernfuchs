// Belohnungsspiele der Spielecke (window.SPIELE). Eine Runde kostet Füchse, siehe index.html („Füchse & Spielecke“).
// Jedes Spiel: {id,name,ic,c,txt,how,low,lv,stufen,run(g,lv)}; low = kleiner ist besser (Zeit), lv = Schwierigkeiten, stufen = jede wird erst durch die vorherige frei.
// g = {el, hud(html), end({score,big,t,txt,win}), fehler() = Bilder nicht geladen, Füchse zurück, rm}; run() gibt {pause(),resume(),stop()} zurück.
// Bei jeder Änderung an dieser Datei die Nummer in index.html erhöhen (spiele.js?v=…).
(()=>{
const rnd=(a,b)=>a+Math.random()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),pick=a=>a[ri(0,a.length-1)],cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const zeit=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
const box=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h)};
const kreis=(c,x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const oval=(c,x,y,a,b,f,w)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,w||0,0,7);c.fill()};
const poly=(c,f,...p)=>{c.fillStyle=f;c.beginPath();for(let i=0;i<p.length;i+=2)i?c.lineTo(p[i],p[i+1]):c.moveTo(p[0],p[1]);c.closePath();c.fill()};
const verl=(c,h,...f)=>{const g=c.createLinearGradient(0,0,0,h);f.forEach((x,i)=>g.addColorStop(i/(f.length-1),x));return g};
const FONT='900 {}px Nunito,system-ui,sans-serif',schrift=(c,n)=>{c.font=FONT.replace('{}',n)};
// Emojis einmal groß zeichnen und dann als Bild benutzen (schneller auf dem iPhone)
const EM={};
const em=(c,ch,x,y,s,rot)=>{let i=EM[ch];if(!i){i=EM[ch]=document.createElement('canvas');i.width=i.height=192;const k=i.getContext('2d');k.font='144px "Apple Color Emoji","Noto Color Emoji",sans-serif';k.textAlign='center';k.textBaseline='middle';k.fillText(ch,96,104)}
  const q=s*192/144;if(rot){c.save();c.translate(x,y);c.rotate(rot);c.drawImage(i,-q/2,-q/2,q,q);c.restore()}else c.drawImage(i,x-q/2,y-q/2,q,q)};

// Zeichenfläche + Uhr + Finger/Tasten für alle Spiele
function buehne(host,o){
  const cv=document.createElement('canvas'),c=cv.getContext('2d');host.appendChild(cv);let w=1,h=1,on=true,raf=0,last=0;
  const size=()=>{const b=host.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2.5);w=Math.max(1,b.width);h=Math.max(1,b.height);cv.width=Math.round(w*d);cv.height=Math.round(h*d);c.setTransform(d,0,0,d,0,0);o.size&&o.size(w,h)};
  const ro=new ResizeObserver(size);ro.observe(host);size();
  const loop=t=>{raf=requestAnimationFrame(loop);let dt=Math.min(.1,(t-last)/1000||0);last=t;if(on)while(dt>0){const s=Math.min(dt,1/60);o.step(s);dt-=s}c.clearRect(0,0,w,h);o.draw(c,w,h)};
  raf=requestAnimationFrame(t=>{last=t;loop(t)});
  const at=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top,e.pointerId]};
  const L=[[cv,'pointerdown',e=>{e.preventDefault();if(on&&o.down)o.down(...at(e))}],[window,'pointermove',e=>{if(on&&o.move)o.move(...at(e))}],[window,'pointerup',e=>{if(o.up)o.up(...at(e))}],[window,'pointercancel',e=>{if(o.up)o.up(...at(e),true)}],
    [cv,'touchstart',e=>e.preventDefault()],[window,'keydown',e=>{if(on&&o.key&&o.key(e.key,true,e.repeat))e.preventDefault()}],[window,'keyup',e=>{if(o.key)o.key(e.key,false)}]];
  L.forEach(([t,n,f])=>t.addEventListener(n,f,{passive:false}));
  return{pause(){on=false},resume(){on=true},stop(){on=false;cancelAnimationFrame(raf);ro.disconnect();L.forEach(([t,n,f])=>t.removeEventListener(n,f));cv.remove()},get on(){return on}}}

// ---------- 1. Fuchs-Lauf (Springen und Sammeln, 5 Level) ----------
// Bilder: in Blender modelliert, Licht und Schatten fertig eingerechnet (werkzeug/fuchs-lauf), liegen in bilder/fuchs-lauf.
// LV: Welt, Tempo am Anfang und Ende, Dauer in Sekunden, Abstand nach einem Muster (in Sekunden Laufzeit), Muster mit Häufigkeit.
const LV=[0,
  {w:'sommer',n:'Sommerwald',v:[270,390],T:50,ab:[.98,1.3],m:{ein:4,igel:2,steg:3,bach:3,gold:1,zwei:1},ton:null},
  {w:'herbst',n:'Herbstwald',v:[295,425],T:55,ab:[.94,1.22],m:{ein:3,igel:2,steg:3,bach:3,holz:2,zwei:3,gold:1},ton:'#ffe9cf'},
  {w:'abend',n:'Abendwald',v:[315,455],T:55,ab:[.92,1.18],m:{ein:2,igel:2,steg:2,bach:3,holz:2,zwei:3,rabe:3,furt:2,gold:1},ton:'#ffcfae'},
  {w:'winter',n:'Winterwald',v:[335,485],T:60,ab:[.9,1.12],m:{ein:1,igel:2,steg:2,bach:2,breit:2,holz:2,zwei:3,drei:2,rabe:3,furt:2,turm:2,gold:1},ton:'#eef4ff'},
  {w:'nacht',n:'Mondnacht',v:[355,520],T:60,ab:[.87,1.07],m:{igel:2,steg:2,breit:3,holz:2,zwei:2,drei:3,rabe:3,furt:3,turm:3,gold:1},ton:'#8d9ce0'}];
const LA={"rabe0":[[0,0,170,170],-0.8,0.9,1],"rabe1":[[172,0,170,170],-0.8,0.9,1],"rabe2":[[344,0,170,170],-0.8,0.9,1],"rabe3":[[516,0,170,170],-0.8,0.9,1],"traube":[[0,172,64,88],-0.3,0.32,1],"stern":[[66,172,84,84],-0.42,0.42,1],"herz":[[152,172,72,76],-0.36,0.4,1],"bach1.9":[[0,0,390,700],-1.95,1.0],"bach2.8":[[392,0,480,700],-2.4,1.0],"bau":[[874,0,500,285],-2.4,2.5],"turm":[[0,702,250,270],-1.05,2.35],"steg3":[[252,702,490,245],-1.9,2.1],"steg4":[[744,702,610,245],-2.5,2.1],"holz":[[0,974,240,155],-1.05,1.15],"fels":[[242,974,235,135],-1.05,1.0],"stumpf":[[479,974,220,130],-0.95,0.95],"pilze":[[701,974,200,130],-0.85,0.95],"igel0":[[903,974,160,100],-0.75,0.75],"igel1":[[1065,974,160,100],-0.75,0.75]};
// Trefferflächen: [halbe Breite, Höhe]
const HB={stumpf:[17,29],pilze:[19,31],fels:[29,35],holz:[38,46],turm:[25,96],igel:[17,22]};
const LBILD={},bild=n=>LBILD[n]||(LBILD[n]=new Promise((ok,no)=>{const i=new Image();i.onload=()=>(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>ok(i));i.onerror=()=>{delete LBILD[n];no(new Error(n))};i.src=`bilder/fuchs-lauf/${n}.webp?v=1`}));
const LTEILE=['himmel','fern','mitte','nah','boden','teile'];
let LWELT='';
function lauf(g,lv){
  const L=LV[lv]||LV[1],[V0,V1]=L.v,DAUER=L.T,VA=(V1-V0)/DAUER,ZIEL=V0*DAUER+VA*DAUER*DAUER/2,GR=2100,Z=.85,FS=.78;
  let B=null,t=0,x=0,y=0,vy=0,jumps=0,buf=0,ground=true,lives=3,inv=0,pts=0,over=0,nx=620,ph=0,W=460,O=[],F=[],ST=[],letzt='',hz=false,ruck=0;const fx=()=>Math.min(130,W*.22);
  // Bilder laden; von der vorherigen Welt nichts im Speicher behalten
  if(LWELT!==L.w){LTEILE.forEach(n=>delete LBILD[LWELT+'_'+n]);LWELT=L.w}
  Promise.all(['fuchs','schatten','dinge',...LTEILE.map(n=>L.w+'_'+n)].map(bild)).then(a=>{const[f,s,d,hi,fe,mi,na,bo,te]=a;let fu=f;
    if(L.ton){fu=document.createElement('canvas');fu.width=f.width;fu.height=f.height;const k=fu.getContext('2d');k.drawImage(f,0,0);k.globalCompositeOperation='multiply';k.fillStyle=L.ton;k.fillRect(0,0,fu.width,fu.height);k.globalCompositeOperation='destination-in';k.drawImage(f,0,0)}
    B={fu,s,d,hi,fe,mi,na,bo,te}}).catch(()=>{if(g.fehler)g.fehler()});
  const add=(ty,X,Y,o)=>{const e={ty,x:X,X0:X,y:Y||0,...o};O.push(e);return e},T=(X,Y)=>add('b',X,Y),bogen=(X,n,hh)=>{for(let i=0;i<n;i++){const u=n>1?i/(n-1):.5;T(X+(u-.5)*n*32,-38-Math.sin(u*Math.PI)*hh)}};
  const hart=(k,X)=>add(k,X,0,{h:1,u:k==='igel'?-38-lv*6:0}),klein=()=>pick(['stumpf','pilze','fels']),bach=(X,b)=>add(b>100?'bach2.8':'bach1.9',X,0,{b}),steg=(X,b)=>add(b>200?'steg4':'steg3',X,-88,{b,pl:1}),rabe=X=>add('rabe',X,-112,{u:-60-lv*8});
  // Jedes Muster steht ab nx und gibt seine Länge zurück; v = Tempo dort
  const E=1.04-lv*.025,MU={
    ein:(X,v)=>{hart(klein(),X);if(Math.random()<.6)bogen(X,5,90);return 0},
    igel:(X,v)=>{hart('igel',X);if(Math.random()<.4)bogen(X,3,92);return 0},
    zwei:(X,v)=>{hart(klein(),X);hart(pick(['igel','stumpf','pilze']),X+v*E);bogen(X+v*E/2,3,0);return v*E},
    drei:(X,v)=>{hart(klein(),X);hart('igel',X+v*E);hart(klein(),X+v*E*2);bogen(X+v*E,3,92);return v*E*2},
    holz:(X,v)=>{hart('holz',X);bogen(X,5,104);return v*.05},
    turm:(X,v)=>{hart('turm',X);bogen(X,5,150);return v*.3},
    bach:(X,v)=>{bach(X,95);bogen(X,5,90);return v*.05},
    breit:(X,v)=>{bach(X,140);bogen(X,5,100);return v*.12},
    steg:(X,v)=>{const b=pick([160,220]),M=X+b/2;steg(M,b);for(let i=0;i<4;i++)T(X+b*(i+.5)/4,-122);hart(pick(['fels','pilze','igel']),M+rnd(-20,30));if(lv>2&&Math.random()<.5)hart(klein(),X+b+v*(1.02-lv*.03));else return b;return b+v*(1.02-lv*.03)},
    furt:(X,v)=>{bach(X+90,140);bach(X+150+v*.8,95);steg(X+90,220);for(let i=0;i<4;i++)T(X+15+i*50,-122);return 150+v*.85},
    rabe:(X,v)=>{rabe(X);for(let i=0;i<5;i++)T(X-68+i*34,-26);if(lv>3||Math.random()<.5){hart(klein(),X+v*(.98-lv*.03));return v*(.98-lv*.03)}return 0},
    gold:(X,v)=>{add('gb',X,-205,{});return v*-.2}};
  const LOS=Object.entries(L.m).flatMap(([k,n])=>Array(n).fill(k));
  function neu(){while(nx<x+W+500&&nx<ZIEL-620){const v=Math.sqrt(V0*V0+2*VA*nx);let k=pick(LOS);if(k===letzt)k=pick(LOS);if(k==='gold'&&letzt==='gold')k='ein';letzt=k;
    if(!hz&&nx>ZIEL*.55){hz=true;add('hz',nx,-150,{});nx+=v*.8}
    nx+=MU[k](nx,v)+v*rnd(...L.ab)}}
  const staub=(n,X,f)=>{if(!g.rm)for(let i=0;i<n;i++)ST.push({x:X+rnd(-14,14),y:-rnd(0,5),vx:rnd(-70,10),vy:-rnd(10,f?230:50),r:rnd(3,f?5:9),a:1,f})};
  const spr=()=>{if(over||!B)return;if(jumps<2){vy=jumps?-640:-770;if(ground&&y>=0)staub(5,x+fx());jumps++;ground=false;buf=0}else buf=.13};
  const hud=()=>g.hud(`<span aria-label="${lives} Herzen">${'❤️'.repeat(lives)}${'🤍'.repeat(3-lives)}</span><b>${pts}</b>`);hud();
  const ruf=(s,X,Y)=>F.push({x:X-x,y:Y,s,a:1});
  const ende=win=>{over=.01;if(win){pts+=lives*50;hud()}setTimeout(()=>g.end({score:pts,big:win?'🏡':'🍇',t:win?(lv<5?`Level ${lv} geschafft!`:'Alle 5 Level geschafft!'):'Gut gelaufen!',txt:`${win?'':`${Math.floor(x/ZIEL*100)} % der Strecke · `}${pts} Punkte${win?` · ${lives} ${lives===1?'Herz':'Herzen'} übrig`:''}`,win}),win?1500:1200)};
  const autsch=(s,X)=>{lives--;inv=1.6;ruck=.3;hud();if(!lives){vy=-600;ende(false);return true}ruf(s,X,y-70)};
  const b=buehne(g.el,{size:w=>{W=w/Z},down:spr,key:(k,d,r)=>{if([' ','ArrowUp','Enter'].includes(k)){if(d&&!r)spr();return true}},
    step(dt){if(!B)return;F=F.filter(f=>(f.a-=dt*1.4)>0);F.forEach(f=>{f.y-=40*dt});ST=ST.filter(s=>(s.a-=dt*(s.f?1.7:2.4))>0);ST.forEach(s=>{s.x+=s.vx*dt;s.y+=s.vy*dt;if(s.f)s.vy+=700*dt;else s.r+=16*dt});ruck=Math.max(0,ruck-dt);
      if(over){over+=dt;if(lives){x+=190*dt;ph+=190*dt/150;y=Math.min(0,y+500*dt)}else{vy+=GR*dt;y+=vy*dt}return}
      t+=dt;const v=V0+VA*t;x+=v*dt;ph+=v*dt/150;inv=Math.max(0,inv-dt);buf-=dt;neu();const X=x+fx(),py=y,vor=ground;vy+=GR*dt;y+=vy*dt;ground=false;
      for(const o of O)if(o.u)o.x=o.X0+o.u*(o.X0-X)/v; // läuft/fliegt entgegen und ist genau an seinem Platz, wenn der Fuchs kommt
      if(vy>=0){for(const o of O)if(o.pl&&Math.abs(o.x-X)<o.b/2+10&&py<=o.y+1&&y>=o.y){y=o.y;ground=true}
        if(y>=0){y=0;const w=inv?0:O.find(o=>o.b&&!o.pl&&Math.abs(o.x-X)<o.b/2-9);if(w){staub(16,X,1);if(autsch('Platsch!',X))return;vy=-640;jumps=1}else ground=true}
        if(ground){if(!vor&&vy>300)staub(4,X);vy=0;jumps=0;if(buf>0)spr()}}
      for(const o of O){if(o.b||o.x<x-60||o.x>X+90)continue;const dx=Math.abs(o.x-X);
        if(o.ty==='b'||o.ty==='gb'||o.ty==='hz'){if(dx<36&&Math.abs(o.y-(y-28))<38){o.x=-1e9;if(o.ty==='hz'&&lives<3){lives++;ruf('+1 Herz',X,y-66)}else{const n=o.ty==='b'?10:50;pts+=n;ruf('+'+n,X,y-66)}hud()}}
        else if(inv)continue;else if(o.ty==='rabe'){if(dx<32&&o.y>y-62&&o.y<y+10&&autsch('Kra!',X))return}
        else if(dx<HB[o.ty][0]+13&&y>-HB[o.ty][1]+6&&autsch('Autsch!',X))return}
      O=O.filter(o=>o.x+(o.b||0)>x-160);if(x>=ZIEL)ende(true)},
    draw(c,w0,h0){if(!B){c.fillStyle='#17323c';c.fillRect(0,0,w0,h0);schrift(c,22);c.textAlign='center';c.fillStyle='#fff';c.fillText('Der Wald wird geladen …',w0/2,h0/2);return}
      c.save();c.scale(Z,Z);const w=w0/Z,h=h0/Z,gy=Math.round(h*.75),wk=ruck&&!g.rm?Math.sin(ruck*70)*ruck*14:0;c.translate(0,wk);
      const hw=Math.max(w,(gy+40)*900/1100),hh=hw*1100/900;c.drawImage(B.hi,(w-hw)*(.3+.5*Math.min(1,x/ZIEL)),-10,hw,hh);
      // Ebenen wiederholen sich alle 800 (Ferne: 600) Punkte; sp = Tempo gegenüber dem Weg, u = Unterkante
      const eb=(i,sp,u,bw)=>{const H=bw*i.height/i.width;for(let q=-((x*sp)%bw);q<w;q+=bw)c.drawImage(i,q,u-H,bw+.6,H)};
      eb(B.fe,.07,gy-120,600);eb(B.mi,.2,gy-38,800);eb(B.na,.5,gy+4,800);
      eb(B.bo,1,gy+300,800);if(h>gy+296){c.fillStyle='#1c120c';c.fillRect(0,gy+296,w,h-gy)}
      const ti=c.createLinearGradient(0,gy+40,0,Math.min(h,gy+300));ti.addColorStop(0,'rgba(20,10,6,0)');ti.addColorStop(1,'rgba(20,10,6,.62)');c.fillStyle=ti;c.fillRect(0,gy+40,w,h);
      c.translate(0,gy);
      const teil=(n,q,Y=0)=>{const[a,X,ob,all]=LA[n],i=all?B.d:B.te;c.drawImage(i,a[0],a[1],a[2],a[3],q+X*50,Y-ob*50,a[2]/2,a[3]/2)};
      for(const o of O)if(o.b&&!o.pl)teil(o.ty,o.x-x);
      if(ZIEL-x<w+400)teil('bau',ZIEL-x+fx()+215);
      for(const o of O)if(o.pl)teil(o.ty,o.x-x);
      const sw=g.rm?0:1;
      for(const o of O){const q=o.x-x;if(o.b||q<-160||q>w+160)continue;
        if(o.ty==='b')teil('traube',q,o.y+sw*Math.sin(t*4+o.X0)*3);else if(o.ty==='gb'||o.ty==='hz'){const s=c.createRadialGradient(q,o.y,4,q,o.y,40);s.addColorStop(0,o.ty==='gb'?'rgba(255,226,120,.75)':'rgba(255,170,170,.7)');s.addColorStop(1,'rgba(255,226,120,0)');c.fillStyle=s;c.fillRect(q-40,o.y-40,80,80);teil(o.ty==='gb'?'stern':'herz',q,o.y+sw*Math.sin(t*4)*4)}
        else if(o.ty==='rabe'){const s=c.createRadialGradient(q,o.y,6,q,o.y,46);s.addColorStop(0,'rgba(255,240,215,.6)');s.addColorStop(1,'rgba(255,240,215,0)');c.fillStyle=s;c.fillRect(q-46,o.y-46,92,92);teil('rabe'+[0,1,2,3][Math.floor(t*9+o.X0)%4],q,o.y);c.globalAlpha=.22;oval(c,q+16,-4,20,4,'#0a0c18');c.globalAlpha=1}
        else teil(o.ty==='igel'?'igel'+Math.floor(t*7)%2:o.ty,q)}
      for(const s of ST){c.globalAlpha=s.a*(s.f?.85:.35);kreis(c,s.x-x,s.y,s.r,s.f?'#d5eef5':L.w==='winter'?'#fff':'#cdb08a')}c.globalAlpha=1;
      // Fuchs: 12 Laufbilder, 3 Sprungbilder; der Schatten bleibt am Boden
      const imB=over&&lives&&x-ZIEL>150;
      if(!imB){const luft=!ground&&!over,i=luft?(vy<-260?12:vy<240?13:14):Math.floor(((ph%1)+1)%1*12),fw=B.fu.width/5,fh=B.fu.height/3,bw=170*FS,bh=115*FS,X0=-97.5*FS-12,Y0=-97.5*FS;
        let bod=0;for(const o of O)if(o.pl&&Math.abs(o.x-x-fx())<o.b/2+6&&y<=o.y+2)bod=o.y;const hoch=bod-y,k=Math.max(.35,1-hoch/330);
        if(lives){c.save();c.translate(fx()+hoch*.12,bod);c.scale(k,k);c.globalAlpha=.95*k*k;const a=B.s.width/5,e=B.s.height/3;c.drawImage(B.s,i%5*a,Math.floor(i/5)*e,a,e,X0,Y0,bw*1.25,bh);c.restore()}
        c.save();c.translate(fx(),y);if(over&&!lives)c.rotate(over*3);if(inv&&!over)c.globalAlpha=Math.floor(inv*9)%2?1:.45;
        if(over&&lives)c.globalAlpha=cl((150-(x-ZIEL))/30,0,1);
        c.drawImage(B.fu,i%5*fw,Math.floor(i/5)*fh,fw,fh,X0,Y0,bw,bh);c.restore()}
      schrift(c,23);c.textAlign='center';c.lineJoin='round';for(const f of F){c.globalAlpha=Math.min(1,f.a*1.5);c.lineWidth=5;c.strokeStyle='#fff';c.strokeText(f.s,f.x,f.y);c.fillStyle='#a8322d';c.fillText(f.s,f.x,f.y)}c.globalAlpha=1;
      // Wetter
      if(!g.rm){const m=(n,f)=>{for(let i=0;i<n;i++)f(i,(i*97.3)%1000/1000,(i*61.7)%1000/1000)},um=(a,b)=>((a%b)+b)%b,uh=performance.now()/1000;
        if(L.w==='winter')m(46,(i,p,q)=>{c.globalAlpha=.55+.4*q;kreis(c,um(p*w*3+Math.sin(uh+i)*14-x*(.3+q*.5),w+20)-10,um(q*h+uh*(40+p*45),h)-gy,1.2+q*2.2,'#fff')});
        else if(L.w==='herbst')m(12,(i,p,q)=>{c.save();c.translate(um(p*w*3+Math.sin(uh*1.3+i)*26-x*(.4+q*.4),w+20)-10,um(q*h+uh*(36+p*26),gy)-gy);c.rotate(uh*(1+p)+i);c.globalAlpha=.9;oval(c,0,0,5.5,2.2+2*Math.abs(Math.sin(uh*2+i)),['#c8501c','#d98a24','#a8321c'][i%3]);c.restore()});
        else if(L.w==='nacht')m(14,(i,p,q)=>{const X=um(p*w*3-x*(.5+q*.3)+Math.sin(uh*.8+i)*20,w+20)-10,Y=-30-q*190+Math.sin(uh*1.1+i*2)*14;c.globalAlpha=.25+.75*Math.max(0,Math.sin(uh*2.2+i*1.7));kreis(c,X,Y,7,'rgba(210,255,120,.18)');kreis(c,X,Y,1.9,'#eaff9a')});
        c.globalAlpha=1}
      c.restore();const p=Math.min(1,x/ZIEL);
      c.fillStyle='rgba(10,20,30,.35)';box(c,20,16,w0-40,10,5);c.fill();c.fillStyle='#f08a3c';box(c,20,16,Math.max(10,(w0-40)*p),10,5);c.fill();em(c,'🏡',w0-20,20,24);em(c,'🦊',20+(w0-40)*p,20,24);
      if(t<3){c.textAlign='center';c.lineJoin='round';const z=(s,n,Y)=>{schrift(c,n);c.lineWidth=6;c.strokeStyle='rgba(12,28,38,.75)';c.strokeText(s,w0/2,Y);c.fillStyle='#fff';c.fillText(s,w0/2,Y)};z(`Level ${lv}: ${L.n}`,28,h0*.2);if(lv<2){z('Tippen = springen',20,h0*.2+34);z('2× tippen = höher springen',20,h0*.2+62)}else if(lv===3)z('Raben fliegen tief: unten bleiben!',20,h0*.2+34)}}});
  if(g.test)g.test({get s(){return{x,y,vy,t,O,jumps,ground,lives,over,pts,ZIEL,v:V0+VA*t,X:x+fx(),bereit:!!B}},spr,inv:()=>{inv=1e9}});
  return b}

// ---------- 2. Stapel-Fuchs (Reihen füllen) ----------
const TEILE=[['#3aa6b9',[[0,1],[1,1],[2,1],[3,1]],4],['#e3a72f',[[0,0],[1,0],[0,1],[1,1]],2],['#8a63c9',[[1,0],[0,1],[1,1],[2,1]],3],['#4fae6d',[[1,0],[2,0],[0,1],[1,1]],3],['#d9574f',[[0,0],[1,0],[1,1],[2,1]],3],['#3f74c9',[[0,0],[0,1],[1,1],[2,1]],3],['#ef8a3c',[[2,0],[0,1],[1,1],[2,1]],3]];
function stapel(g){
  const B=10,H=18,TIME=180;let F=Array.from({length:H},()=>Array(B).fill(0)),bag=[],pts=0,rows=0,left=TIME,acc=0,lock=0,over=false,weg=null,wt=0,S=30,ox=0,oy=0,hold=null,ht=0,soft=false;
  const host=document.createElement('div'),pad=document.createElement('div');host.className='gcv';pad.className='gpad';g.el.append(host,pad);
  pad.innerHTML=[['l','◀','nach links'],['o','↻','drehen'],['d','▼','fallen lassen'],['r','▶','nach rechts']].map(([k,s,a])=>`<button data-k="${k}" aria-label="${a}">${s}</button>`).join('');
  const zieh=()=>{if(!bag.length)bag=mix([0,1,2,3,4,5,6]);const i=bag.pop();return{f:i+1,z:TEILE[i][1].map(a=>a.slice()),n:TEILE[i][2],x:Math.floor((B-TEILE[i][2])/2),y:TEILE[i][2]===4?-1:0}};
  const ok=(p,dx=0,dy=0,z=p.z)=>z.every(([a,b])=>{const X=p.x+a+dx,Y=p.y+b+dy;return X>=0&&X<B&&Y<H&&(Y<0||!F[Y][X])});
  let cur=zieh(),nxt=zieh();const lvl=()=>1+Math.floor(rows/6);
  const hud=()=>g.hud(`<span>⏱️ ${zeit(Math.ceil(left))}</span><b>${pts}</b>`);hud();let ls=TIME;
  const aus=voll=>{over=true;setTimeout(()=>g.end({score:pts,big:'🧱',t:voll?'Bis oben gestapelt!':'Zeit um – stark gestapelt!',txt:`${pts} Punkte · ${rows} ${rows===1?'Reihe':'Reihen'}`,win:!voll}),900)};
  const mv=d=>{if(!over&&!weg&&ok(cur,d)){cur.x+=d;lock=0}};
  const dreh=()=>{if(over||weg)return;const z=cur.z.map(([a,b])=>[cur.n-1-b,a]);for(const[dx,dy]of[[0,0],[-1,0],[1,0],[0,-1],[-2,0],[2,0]])if(ok(cur,dx,dy,z)){cur.z=z;cur.x+=dx;cur.y+=dy;lock=0;return}};
  const fest=()=>{let oben=false;for(const[a,b]of cur.z){const Y=cur.y+b;if(Y<0)oben=true;else F[Y][cur.x+a]=cur.f}
    if(oben)return aus(true);const v=F.map((r,i)=>r.every(Boolean)?i:-1).filter(i=>i>=0);if(v.length){weg=v;wt=.28;pts+=[0,100,300,500,800][v.length]*lvl();rows+=v.length;hud()}else neu()};
  const neu=()=>{cur=nxt;nxt=zieh();acc=lock=0;soft=false;if(!ok(cur))aus(true)};
  const fall=()=>{if(over||weg)return;let n=0;while(ok(cur,0,1)){cur.y++;n++}pts+=n;hud();fest()};
  const act=k=>k==='l'?mv(-1):k==='r'?mv(1):k==='o'?dreh():fall();
  let fi=null;const bu=buehne(host,{size(w,h){S=Math.max(8,Math.floor(Math.min((w-16)/B,(h-64)/H)));ox=Math.round((w-S*B)/2);oy=Math.round(56+(h-60-S*H)/2)},
    down(x,y,id){fi={id,x,y,x0:x,y0:y,t:performance.now(),m:false}},
    move(x,y,id){if(!fi||fi.id!==id)return;while(Math.abs(x-fi.x)>S*.95){const d=Math.sign(x-fi.x);mv(d);fi.x+=d*S*.95;fi.m=true}soft=fi.m?false:y-fi.y0>S*1.6},
    up(x,y,id,ab){if(!fi||fi.id!==id)return;const dt=performance.now()-fi.t,dx=x-fi.x0,dy=y-fi.y0;soft=false;if(!ab&&bu.on){if(!fi.m&&dy>S*1.8&&dt<280)fall();else if(!fi.m&&Math.hypot(dx,dy)<14&&dt<450)dreh()}fi=null},
    key(k,d,r){const m={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'o',' ':'d'}[k];if(k==='ArrowDown'){soft=d;return true}if(m&&d){if(!r||m==='l'||m==='r')act(m);return true}return!!m},
    step(dt){if(over)return;if(weg){wt-=dt;if(wt<=0){F=F.filter((_,i)=>!weg.includes(i));while(F.length<H)F.unshift(Array(B).fill(0));weg=null;neu()}return}
      left-=dt;if(Math.ceil(left)!==ls){ls=Math.ceil(left);hud()}if(left<=0){left=0;return aus(false)}
      if(hold){ht-=dt;if(ht<=0){act(hold);ht=.065}}
      if(ok(cur,0,1)){acc+=dt;const iv=soft?.045:Math.max(.13,.75-.075*(lvl()-1));if(acc>=iv){acc=0;cur.y++}}else{lock+=dt;if(lock>.45)fest()}},
    draw(c,w,h){c.fillStyle=verl(c,h,'#1f5560','#17323c');c.fillRect(0,0,w,h);
      const st=(x,y,s,f,a)=>{c.globalAlpha=a||1;c.fillStyle=f;box(c,x+1,y+1,s-2,s-2,s*.22);c.fill();c.fillStyle='rgba(255,255,255,.3)';box(c,x+s*.16,y+s*.12,s*.68,s*.2,s*.1);c.fill();c.fillStyle='rgba(0,0,0,.16)';box(c,x+1,y+s*.8,s-2,s*.2-1,s*.1);c.fill();c.globalAlpha=1};
      c.fillStyle='rgba(255,255,255,.75)';schrift(c,15);c.textAlign='left';c.textBaseline='middle';c.fillText('Stufe '+lvl(),ox+2,30);c.textAlign='right';c.fillText('Nächstes:',ox+S*B-74,30);const q=16;nxt.z.forEach(([a,b])=>st(ox+S*B-66+a*q,14+b*q,q,TEILE[nxt.f-1][0]));c.textBaseline='alphabetic';
      c.fillStyle='rgba(0,0,0,.32)';box(c,ox-4,oy-4,S*B+8,S*H+8,12);c.fill();c.strokeStyle='rgba(255,255,255,.06)';c.lineWidth=1;c.beginPath();for(let i=1;i<B;i++){c.moveTo(ox+i*S,oy);c.lineTo(ox+i*S,oy+H*S)}for(let i=1;i<H;i++){c.moveTo(ox,oy+i*S);c.lineTo(ox+B*S,oy+i*S)}c.stroke();
      F.forEach((r,Y)=>r.forEach((f,X)=>{if(f)st(ox+X*S,oy+Y*S,S,weg&&weg.includes(Y)?'#fff':TEILE[f-1][0],weg&&weg.includes(Y)?Math.max(.05,wt/.28):1)}));
      if(!weg&&!over){let n=0;while(ok(cur,0,n+1))n++;const f=TEILE[cur.f-1][0];c.lineWidth=2;for(const[a,b]of cur.z){const Y=cur.y+b+n;if(Y>=0&&n){c.strokeStyle='rgba(255,255,255,.45)';box(c,ox+(cur.x+a)*S+2,oy+Y*S+2,S-4,S-4,S*.2);c.stroke()}}for(const[a,b]of cur.z)if(cur.y+b>=0)st(ox+(cur.x+a)*S,oy+(cur.y+b)*S,S,f)}}});
  pad.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-k]');if(!b||!bu.on)return;e.preventDefault();const k=b.dataset.k;act(k);if(k==='l'||k==='r'){hold=k;ht=.22}});
  pad.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b&&e.detail===0&&bu.on)act(b.dataset.k)}); // Tastatur / Vorlese-Funktion
  const los=()=>{hold=null};window.addEventListener('pointerup',los);window.addEventListener('pointercancel',los);
  return{pause(){hold=null;bu.pause()},resume:bu.resume,stop(){bu.stop();window.removeEventListener('pointerup',los);window.removeEventListener('pointercancel',los)}}}

// ---------- 3. Bilder-Puzzle (Teile tauschen) ----------
const saat=n=>()=>(n=(n*16807)%2147483647)/2147483647;
const BILDER=[
  ['Der Fuchs im Wald',(c,S,r)=>{c.fillStyle=verl(c,S*.7,'#6cc0e5','#e8f6e4');c.fillRect(0,0,S,S);em(c,'☀️',110,105,150);[[300,90],[560,150],[430,210]].forEach(([x,y],i)=>em(c,'☁️',x,y,110+i*24));
    for(let i=0;i<11;i++)em(c,i%3?'🌲':'🌳',i*72+r()*20,330+r()*50,170+r()*60);c.fillStyle='#7cc47e';c.beginPath();c.moveTo(0,430);c.quadraticCurveTo(360,350,720,440);c.lineTo(720,720);c.lineTo(0,720);c.fill();c.fillStyle='#e6cf9a';c.beginPath();c.moveTo(300,405);c.quadraticCurveTo(250,540,60,720);c.lineTo(330,720);c.quadraticCurveTo(330,540,345,405);c.fill();
    c.save();c.translate(430,640);c.scale(4.2,4.2);fuchs(c,.8);c.restore();[['🍄',90,520,70],['🌼',160,640,52],['🌷',650,500,64],['🍄',660,650,86],['🌻',610,420,66],['🦔',215,455,60],['🦋',560,300,60],['🐦',240,250,56],['🌼',540,690,48],['🐞',330,690,40],['🌷',40,640,56]].forEach(a=>em(c,...a))}],
  ['Nacht am See',(c,S,r)=>{c.fillStyle=verl(c,S*.6,'#141a4a','#5b4a9c');c.fillRect(0,0,S,S);for(let i=0;i<70;i++)kreis(c,r()*S,r()*330,1+r()*3,'#fff');em(c,'🌙',560,120,170);em(c,'⭐',120,90,60);em(c,'🌟',330,70,50);em(c,'🌠',230,190,90);poly(c,'#2d2a66',0,430,130,240,270,430);poly(c,'#38347a',190,430,390,210,560,430);poly(c,'#2d2a66',470,430,620,270,720,430);poly(c,'#e9e6ff',350,254,390,210,427,254,400,244,380,262);
    c.fillStyle=verl(c,S,'#2a4d8f','#2a6fa5','#12305c');c.fillRect(0,430,S,290);for(let i=0;i<34;i++){c.fillStyle='rgba(255,255,255,.22)';c.fillRect(r()*S,440+r()*270,30+r()*70,4)}em(c,'🌲',50,400,150);em(c,'🌲',670,410,170);em(c,'🏕️',190,420,120);em(c,'⛵',420,500,150);em(c,'🦢',150,590,100);em(c,'🦆',600,620,80);em(c,'🐟',330,660,70);em(c,'🦉',640,300,64);em(c,'🐸',50,680,70);em(c,'🌾',700,690,110);em(c,'🦇',90,200,54)}],
  ['Unter Wasser',(c,S,r)=>{c.fillStyle=verl(c,S,'#7fdcea','#2a9fc4','#125a86');c.fillRect(0,0,S,S);for(let i=0;i<6;i++)poly(c,'rgba(255,255,255,.12)',40+i*130,0,90+i*130,0,20+i*150,600,-60+i*150,600);for(let i=0;i<26;i++){c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=3;c.beginPath();c.arc(r()*S,r()*600,5+r()*13,0,7);c.stroke()}
    c.fillStyle='#ecd49a';c.beginPath();c.moveTo(0,630);for(let i=0;i<=S;i+=20)c.lineTo(i,620+Math.sin(i/60)*16);c.lineTo(S,S);c.lineTo(0,S);c.fill();[['🐋',210,130,220],['🐠',540,90,90],['🐟',430,220,80],['🐡',620,240,110],['🐢',110,340,130],['🐬',420,370,170],['🐙',610,470,150],['🦑',260,480,100],['🪸',90,590,130],['🦀',330,640,90],['🐚',480,670,70],['⭐',210,680,56],['🌿',690,630,120],['🐠',70,220,60],['🦐',480,540,60],['🌿',20,640,100],['🐚',600,690,50]].forEach(a=>em(c,...a))}],
  ['Im Weltall',(c,S,r)=>{const q=c.createRadialGradient(300,300,40,360,360,560);q.addColorStop(0,'#6a3fa0');q.addColorStop(.5,'#2b1f63');q.addColorStop(1,'#0c0b2a');c.fillStyle=q;c.fillRect(0,0,S,S);for(let i=0;i<130;i++)kreis(c,r()*S,r()*S,1+r()*3,pick(['#fff','#ffe9a8','#bfe3ff']));kreis(c,120,600,190,'#3f9fc4');oval(c,80,560,90,44,'#6cc07a',.4);oval(c,190,660,60,34,'#6cc07a',-.3);oval(c,150,470,46,18,'#e8f6ff');
    kreis(c,590,130,84,'#e8a05a');c.strokeStyle='#f6d9a8';c.lineWidth=16;c.beginPath();c.ellipse(590,130,140,34,-.35,0,7);c.stroke();kreis(c,610,600,64,'#d9574f');kreis(c,590,585,14,'#b23a35');kreis(c,632,620,18,'#b23a35');[['🚀',360,330,230],['🛰️',150,120,120],['👽',610,370,100],['🛸',560,470,120],['☄️',330,90,100],['👩‍🚀',400,590,140],['🌟',70,300,64],['⭐',460,200,54],['🌙',690,260,70],['✨',250,480,64],['🌟',500,690,50]].forEach(a=>em(c,...a))}],
  ['Ballons über dem Land',(c,S,r)=>{c.fillStyle=verl(c,S*.7,'#f6a873','#fbd9a5','#fdf1d2');c.fillRect(0,0,S,S);[[90,70,100],[640,220,120],[360,260,90]].forEach(a=>em(c,'☁️',...a));const B=(x,y,s,...f)=>{for(let i=0;i<5;i++)oval(c,x,y,s*(1-i*.21),s*1.12,f[i%f.length]);poly(c,'#7a4a2b',x-s*.2,y+s*1.35,x+s*.2,y+s*1.35,x+s*.15,y+s*1.62,x-s*.15,y+s*1.62);c.strokeStyle='#7a4a2b';c.lineWidth=3;c.beginPath();c.moveTo(x-s*.4,y+s);c.lineTo(x-s*.18,y+s*1.36);c.moveTo(x+s*.4,y+s);c.lineTo(x+s*.18,y+s*1.36);c.stroke()};
    c.fillStyle='#8fbf7f';c.beginPath();c.moveTo(0,470);c.quadraticCurveTo(200,360,400,470);c.quadraticCurveTo(560,540,720,430);c.lineTo(S,S);c.lineTo(0,S);c.fill();c.fillStyle='#6fa866';c.beginPath();c.moveTo(0,600);c.quadraticCurveTo(300,500,720,610);c.lineTo(S,S);c.lineTo(0,S);c.fill();B(220,170,100,'#a8322d','#fff3e6');B(500,130,76,'#1f7f8c','#e3a72f');B(590,360,52,'#8a63c9','#ffd9ec');B(60,320,44,'#4fae6d','#fff');
    [['🏡',350,480,120],['🌳',120,510,130],['🐑',520,560,80],['🐄',230,610,100],['🚜',430,640,110],['🌻',60,660,90],['🌳',670,520,120],['🐎',620,650,100],['🐦',380,60,50],['🐇',310,690,56],['🌷',150,690,50],['🐦',400,340,46]].forEach(a=>em(c,...a))}]];
let bAlt=-1;
function puzzle(g,n){
  let bi;do bi=ri(0,BILDER.length-1);while(bi===bAlt);bAlt=bi;const P=720,bild=document.createElement('canvas');bild.width=bild.height=P;BILDER[bi][1](bild.getContext('2d'),P,saat(77+bi));
  const N=n*n;let ord;do ord=mix([...Array(N).keys()]);while(ord.some((v,i)=>v===i));
  // T[teil] = {p: Platz, x,y: gezeigte Stelle (in Plätzen)}
  const T=[];ord.forEach((v,i)=>T[v]={p:i,x:i%n,y:Math.floor(i/n)});let t=0,zuege=0,sel=-1,dr=null,fin=0,S=60,ox=0,oy=0,ls=-1;
  const da=k=>T[k].p===k,hud=()=>g.hud(`<span>⏱️ ${zeit(t)}</span><b>${T.filter((_,k)=>da(k)).length}/${N}</b>`),an=(x,y)=>{const X=Math.floor((x-ox)/S),Y=Math.floor((y-oy)/S);return X<0||Y<0||X>=n||Y>=n?-1:Y*n+X},auf=p=>T.findIndex(q=>q.p===p);
  const tausch=(a,b)=>{const p=T[a].p;T[a].p=T[b].p;T[b].p=p;zuege++;sel=-1;hud();if(T.every((_,k)=>da(k))){fin=.01;const s=Math.round(t);setTimeout(()=>g.end({score:s,big:'🖼️',t:'Puzzle fertig!',txt:`„${BILDER[bi][0]}“ in ${zeit(s)} Minuten · ${zuege} Züge`,win:true}),1500)}};
  hud();
  return buehne(g.el,{size(w,h){S=Math.floor(Math.min(w-24,h-190,520)/n);S=Math.max(20,S);ox=Math.round((w-S*n)/2);oy=Math.round(132+Math.max(0,(h-150-S*n)/2)*.6)},
    down(x,y,id){if(fin||dr)return;const p=an(x,y);if(p<0){sel=-1;return}const k=auf(p);if(da(k)){sel=-1;return}if(sel>=0&&sel!==k)return tausch(sel,k);dr={k,id,x,y,x0:x,y0:y,war:sel===k};sel=k},
    move(x,y,id){if(dr&&dr.id===id){dr.x=x;dr.y=y}},
    up(x,y,id,ab){if(!dr||dr.id!==id)return;const d=dr;dr=null;T[d.k].x+=(d.x-d.x0)/S;T[d.k].y+=(d.y-d.y0)/S;if(ab)return;if(Math.hypot(x-d.x0,y-d.y0)<12){if(d.war)sel=-1;return}const p=an(x,y);sel=-1;if(p<0)return;const k=auf(p);if(k!==d.k&&!da(k))tausch(d.k,k)},
    step(dt){if(!fin){t+=dt;if(Math.floor(t)!==ls){ls=Math.floor(t);hud()}}else fin+=dt;T.forEach((q,k)=>{if(dr&&dr.k===k)return;const f=g.rm?1:1-Math.pow(.00001,dt);q.x+=(q.p%n-q.x)*f;q.y+=(Math.floor(q.p/n)-q.y)*f})},
    draw(c,w,h){c.fillStyle=verl(c,h,'#fbe7c6','#f3c98b');c.fillRect(0,0,w,h);const v=104;c.fillStyle='#fff';box(c,w/2-v/2-5,9,v+10,v+10,12);c.fill();c.drawImage(bild,w/2-v/2,14,v,v);schrift(c,14);c.fillStyle='#8a5600';c.textAlign='right';c.fillText('So soll es',w/2-v/2-14,62);c.textAlign='left';c.fillText('aussehen',w/2+v/2+14,62);
      c.fillStyle='rgba(120,70,20,.22)';box(c,ox-6,oy-6,S*n+12,S*n+12,14);c.fill();const q=P/n;
      const teil=(k,o)=>{const a=T[k],m=dr&&dr.k===k,x=ox+a.x*S+(m?dr.x-dr.x0:0),y=oy+a.y*S+(m?dr.y-dr.y0:0),r=da(k)&&!m,p=r?0:2;c.save();if(o){c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=16;c.fillStyle='#fff';c.fillRect(x+p,y+p,S-2*p,S-2*p);c.shadowBlur=0}c.beginPath();c.rect(x+p,y+p,S-2*p,S-2*p);c.clip();c.drawImage(bild,k%n*q,Math.floor(k/n)*q,q,q,x,y,S,S);c.restore();if(!r){c.lineWidth=sel===k?5:2;c.strokeStyle=sel===k?'#a8322d':'#fff';c.strokeRect(x+p,y+p,S-2*p,S-2*p)}};
      const top=dr?dr.k:sel;T.forEach((_,k)=>{if(k!==top&&da(k))teil(k)});T.forEach((_,k)=>{if(k!==top&&!da(k))teil(k)});if(top>=0)teil(top,true);
      if(!fin&&t<8&&!zuege){schrift(c,16);c.textAlign='center';c.fillStyle='#8a5600';c.fillText('Tippe zwei Teile an – sie tauschen den Platz.',w/2,oy+S*n+34)}
      if(!fin&&zuege){schrift(c,15);c.textAlign='center';c.fillStyle='#8a5600';c.fillText('Teile ohne Rand sitzen schon richtig.',w/2,oy+S*n+34)}}})}

// ---------- 4. Fuchs-Kart (Rennen, 3 Runden) ----------
const SEG=200,RB=2000,CH=1000,CD=.84,PZ=CH*CD,SICHT=130,VMAX=9000,TIERE=[['🐻','#3f74c9'],['🐰','#8a63c9'],['🐸','#4fae6d'],['🐼','#444b57'],['🐱','#e3a72f']];
function strecke(){const s=[];let y=0;const e=(a,b,p)=>a+(b-a)*(.5-Math.cos(p*Math.PI)/2),st=(n,k,hh)=>{const y0=y,y1=y+hh;for(let i=0;i<n;i++){const p=i/n,cu=k*Math.sin(Math.PI*Math.min(1,Math.min(p,1-p)*3)/2),a=e(y0,y1,p),b=e(y0,y1,(i+1)/n);s.push({y1:a,y2:b,k:cu,d:[],it:[]})}y=y1};
  st(70,0,0);st(90,2.6,0);st(60,0,1500);st(90,-3.4,-600);st(50,0,-900);st(110,4,900);st(60,-2,900);st(80,-4,-700);st(60,0,1200);st(90,3,-1500);st(80,-2.4,700);st(70,3.6,-900);st(90,0,-600);
  s.forEach((q,i)=>{if(i%5===0){const z=i>s.length*.55?['🌴','🌵','🌴','🌻']:['🌲','🌳','🌲','🍄'];const l=Math.random()<.5?-1:1;q.d.push([pick(z),l*rnd(1.45,2.1)]);if(Math.random()<.7)q.d.push([pick(z),-l*rnd(1.5,3)])}
    if(i>40&&i%46===0){const x=pick([-.55,0,.55]);for(let j=0;j<4;j++)s[Math.min(s.length-1,i+j*4)].it.push({ty:'b',x})}if(i>60&&i%113===20)q.it.push({ty:'z',x:pick([-.5,0,.5])});if(i>80&&i%71===35)q.it.push({ty:'p',x:pick([-.6,-.1,.5])})});return s}
function kartBild(c,x,y,w,farbe,tier,lenk,blitz){ // y = Boden, w = Breite
  c.save();c.translate(x,y);c.scale(w/100,w/100);oval(c,0,0,54,8,'rgba(0,0,0,.28)');c.rotate(lenk*.07);
  if(blitz){poly(c,'#ffd34d',-20,-14,-12,14+Math.random()*12,-4,-14);poly(c,'#ff8a3c',4,-14,12,14+Math.random()*12,20,-14)}
  const rad=X=>{c.fillStyle='#23262c';box(c,X-11,-31,22,32,7);c.fill();c.fillStyle='#565c66';c.fillRect(X-11,-19,22,3);c.fillRect(X-11,-11,22,3)};rad(-41);rad(41);
  if(tier==='🦊'){c.save();c.translate(lenk*4,0);poly(c,'#c4562a',-24,-70,-22,-102,-3,-82);poly(c,'#c4562a',24,-70,22,-102,3,-82);poly(c,'#40251c',-20,-80,-19,-94,-10,-83);poly(c,'#40251c',20,-80,19,-94,10,-83);oval(c,0,-66,27,24,'#e8743f');c.restore();oval(c,0,-42,22,16,'#c4562a')}
  else em(c,tier,lenk*3,-66,54);
  c.fillStyle=farbe;box(c,-34,-44,68,34,12);c.fill();c.fillStyle='rgba(255,255,255,.28)';box(c,-28,-40,56,8,4);c.fill();c.fillStyle='rgba(0,0,0,.22)';box(c,-30,-18,60,9,4);c.fill();kreis(c,-24,-24,4,'#ffd9a0');kreis(c,24,-24,4,'#ffd9a0');
  if(tier==='🦊'){c.save();c.translate(0,-20);c.rotate(lenk*-.35);oval(c,0,-12,9,18,'#e8743f');oval(c,0,-26,7,9,'#fff');c.restore()}c.restore()}
function kart(g){
  const Tr=strecke(),N=Tr.length,LEN=N*SEG,RUNDEN=3,sg=i=>Tr[((i%N)+N)%N];
  let d=-1500,px=.45,v=0,cd=3.6,t=0,turbo=0,beeren=0,stoss=0,ende=0,rutsch=0,hx=0,lenk=0,msg='',mt=0,taste=0,platz=6;const fi=new Map();
  const K=TIERE.map(([a,f],i)=>({a,f,d:-1200+i*260,x:i%2?.5:-.5,v:0,b:.865+i*.022,w:rnd(0,6)}));
  const sag=s=>{msg=s;mt=1.3},hud=()=>g.hud(`<span>Runde ${cl(Math.floor(d/LEN)+1,1,RUNDEN)}/${RUNDEN} · 🍇 ${beeren}</span><b>${platz}. Platz</b>`);hud();let la=0;
  return buehne(g.el,{down(x,y,id){fi.set(id,x<g.el.clientWidth/2?-1:1)},move(x,y,id){if(fi.has(id))fi.set(id,x<g.el.clientWidth/2?-1:1)},up(x,y,id){fi.delete(id)},
    key(k,dn){const m={ArrowLeft:-1,ArrowRight:1}[k];if(!m)return false;if(dn)taste=m;else if(taste===m)taste=0;return true},
    step(dt){mt-=dt;if(cd>0){const a=Math.ceil(cd);cd-=dt;if(cd>.6)return;if(a&&cd<=.6&&!v)v=1}
      if(!ende)t+=dt;turbo=Math.max(0,turbo-dt);stoss=Math.max(0,stoss-dt);rutsch=Math.max(0,rutsch-dt);
      let s=taste||[...fi.values()].pop()||0;const q=sg(Math.floor(d/SEG)),vp=v/VMAX;if(ende)s=cl(-px*2+q.k*.12,-1,1);lenk+=(s-lenk)*Math.min(1,dt*9);
      px=cl(px+dt*vp*(lenk*2.1-q.k*.33),-1.7,1.7);hx+=q.k*vp*dt*22;
      let mx=VMAX*(1+Math.min(12,beeren)*.006);if(Math.abs(px)>1.08)mx*=.45;if(rutsch)mx*=.55;if(turbo)mx*=1.4;if(ende)mx*=.6;v+=v<mx?Math.min(mx-v,(turbo?14000:3900)*dt):Math.max(mx-v,-9500*dt);
      const vor=d;d+=v*dt;if(!ende)for(let i=Math.floor(vor/SEG)+1;i<=Math.floor(d/SEG);i++)for(const o of sg(i).it){if(o.weg===Math.floor(i/N)||Math.abs(o.x-px)>(o.ty==='b'?.34:.3))continue;if(o.ty==='b'){o.weg=Math.floor(i/N);beeren++}else if(o.ty==='z'){turbo=1.3;sag('Turbo!')}else if(!turbo){rutsch=.7;sag('Platsch!')}}
      for(const o of K){const ab=o.d-d,m=VMAX*o.b*(ab>5000?.9:ab<-5000?1.05:1)*(ende?.95:1);o.v+=Math.min(m-o.v,3600*dt);const l=o.v*dt;o.d+=l;o.w+=dt*.5;const zx=Math.sin(o.w)*.6;o.x+=(zx-o.x)*dt*.8;
        for(const u of K)if(u!==o&&Math.abs(u.d-o.d)<500&&Math.abs(u.x-o.x)<.45)o.x+=(o.x<u.x?-1:1)*dt*.5;
        if(!stoss&&!ende&&Math.abs(ab)<380&&Math.abs(o.x-px)<.4){stoss=.6;const r=px<o.x?-1:1;px+=r*.16;o.x-=r*.12;if(ab>0){v=Math.min(v,o.v*.82)}else o.v*=.85}}
      platz=1+K.filter(o=>o.d>d).length;if(!ende){la-=dt;if(la<0){la=.15;hud()}if(d>=LEN*RUNDEN){hud();ende=.01;const p=platz;sag(p===1?'Gewonnen!':'Im Ziel!');const s=Math.round(t*10)/10;setTimeout(()=>g.end({score:s,big:['🏆','🥈','🥉'][p-1]||'🏁',t:p===1?'Gewonnen!':`${p}. Platz!`,txt:`${zeit(s)} Minuten für ${RUNDEN} Runden`,win:p<=3}),1700)}}},
    draw(c,w,h){const hy=h*.4,kx=w*.25,ky=h*.47,cam=d-PZ,b0=Math.floor(cam/SEG),cx=px*RB*.7,ps=sg(Math.floor(d/SEG)),pp=(d/SEG)-Math.floor(d/SEG),cy=CH+ps.y1+(ps.y2-ps.y1)*pp;
      c.fillStyle=verl(c,hy*1.3,'#5bb8e8','#d8f1f7');c.fillRect(0,0,w,h);em(c,'☀️',w*.8,h*.1,54);
      [['#a9d3c0',.5,46,120],['#84bf97',1,28,70]].forEach(([f,p,a,l])=>{c.fillStyle=f;c.beginPath();c.moveTo(0,h);for(let i=0;i<=w+16;i+=16){const q=(i+hx*p)/l;c.lineTo(i,hy-14-a*.5+Math.sin(q)*a*.5+Math.sin(q*2.1+2)*a*.3)}c.lineTo(w,h);c.fill()});
      c.fillStyle='#7cc47e';c.fillRect(0,hy+4,w,h);
      const L=[];let x=0,dx=-sg(b0).k*((cam/SEG)-b0),mxy=h+400;
      const pr=(yy,z,off)=>{const s=CD/Math.max(1,z);return{s,x:w/2+s*(off-cx)*kx,y:Math.round(hy+s*(cy-yy)*ky),b:s*RB*kx}};
      for(let n=0;n<SICHT;n++){const i=b0+n,q=sg(i),z1=i*SEG-cam,z2=z1+SEG,a=pr(q.y1,z1,x),b=pr(q.y2,z2,x+dx);x+=dx;dx+=q.k;const vis=z1>60&&b.y<mxy&&b.y<a.y;L.push({q,i,a,b,clip:mxy,ok:z1>60});if(!vis)continue;
        const h1=Math.floor(i/3)%2,W=(f,u)=>poly(c,f,a.x-a.b*u,a.y,a.x+a.b*u,a.y,b.x+b.b*u,b.y,b.x-b.b*u,b.y);
        c.fillStyle=h1?'#7cc47e':'#70b973';c.fillRect(0,b.y,w,a.y-b.y);W(h1?'#fff':'#d9574f',1.13);const z=((i%N)+N)%N;W(z<2?'#fff':h1?'#6d7480':'#666d78',1);
        if(z<2){for(let k=0;k<8;k++)if((k+z)%2){const u=-1+k/4,o=u+.25;poly(c,'#23262c',a.x+a.b*u,a.y,a.x+a.b*o,a.y,b.x+b.b*o,b.y,b.x+b.b*u,b.y)}}
        else if(h1)for(const u of[-.33,.33])poly(c,'rgba(255,255,255,.75)',a.x+a.b*(u-.012),a.y,a.x+a.b*(u+.012),a.y,b.x+b.b*(u+.012),b.y,b.x+b.b*(u-.012),b.y);
        for(const o of q.it){if(o.ty==='z')poly(c,'#ffd34d',a.x+a.b*(o.x-.2),a.y,a.x+a.b*(o.x+.2),a.y,b.x+b.b*(o.x+.2),b.y,b.x+b.b*(o.x-.2),b.y);else if(o.ty==='p')oval(c,(a.x+b.x)/2+a.b*o.x,(a.y+b.y)/2,a.b*.2,Math.max(1,(a.y-b.y)*.8),'#7a5236')}
        mxy=b.y}
      const ich=()=>{const s=CD/PZ,X=w/2+s*(px*RB-cx)*kx,Y=hy+s*CH*ky,hop=g.rm?0:Math.abs(px)>1.08?rnd(-3,3):0;kartBild(c,X,Y+hop,w*.23,'#a8322d','🦊',lenk+(rutsch?Math.sin(rutsch*25)*2:0),turbo>0)};let mal=false;
      for(let n=SICHT-1;n>=0;n--){const l=L[n];if(!mal&&(l.i+1)*SEG<=d){ich();mal=true}if(!l.ok)continue;const a=l.a,b=l.b;c.save();c.beginPath();c.rect(0,0,w,l.clip);c.clip();
        for(const[e,o]of l.q.d){const s=a.b*(e==='🍄'||e==='🌻'?.5:1.25);if(s>3)em(c,e,a.x+a.b*o,a.y-s*.49,s)}
        for(const o of l.q.it){if(o.ty==='b'&&o.weg!==Math.floor(l.i/N)&&a.b*.22>2)em(c,'🍇',a.x+a.b*o.x,a.y-a.b*.14,a.b*.22);if(o.ty==='z'&&a.b*.2>4)em(c,'⚡',a.x+a.b*o.x,a.y-a.b*.12,a.b*.2)}
        if(((l.i%N)+N)%N===0){const H=a.b*1.1;c.fillStyle='#8a5600';c.fillRect(a.x-a.b*1.2,a.y-H,a.b*.06,H);c.fillRect(a.x+a.b*1.14,a.y-H,a.b*.06,H);c.fillStyle='#a8322d';c.fillRect(a.x-a.b*1.2,a.y-H,a.b*2.4,H*.24);c.fillStyle='#fff';c.textAlign='center';schrift(c,Math.max(1,H*.18));c.fillText(l.i>=N*RUNDEN?'ZIEL':'LERNFUCHS-RENNEN',a.x,a.y-H*.82)}
        for(const o of K)if(Math.floor(o.d/SEG)===l.i){const p=o.d/SEG-l.i,W=a.b+(b.b-a.b)*p;kartBild(c,a.x+(b.x-a.x)*p+W*o.x,a.y+(b.y-a.y)*p,W*.46,o.f,o.a,0)}
        c.restore()}
      if(!mal)ich();
      if(t<6||cd>0){c.globalAlpha=.75;for(const s of[-1,1]){const X=w/2+s*w*.36,Y=h*.9;kreis(c,X,Y,32,'rgba(255,255,255,.85)');poly(c,'#1f5560',X+s*14,Y,X-s*8,Y-14,X-s*8,Y+14)}c.globalAlpha=1}
      const gr=(s,n)=>{schrift(c,n);c.textAlign='center';c.lineWidth=10;c.lineJoin='round';c.strokeStyle='#fff';c.strokeText(s,w/2,h*.3);c.fillStyle='#a8322d';c.fillText(s,w/2,h*.3)};
      if(cd>.6){gr(String(Math.ceil(cd-.6)),92);schrift(c,18);c.fillStyle='#1f5560';c.fillText('Links oder rechts halten = lenken',w/2,h*.36)}else if(cd>0)gr('Los!',70);else if(mt>0)gr(msg,48)}})}

window.SPIELE=[
  {id:'lauf',name:'Fuchs-Lauf',ic:'🦊',c:'red',txt:'5 Level – schaffst du alle?',how:'Der Fuchs rennt von allein. <b>Tippen</b> = springen, <b>noch einmal tippen</b> = höher springen. Spring über Hindernisse und Bäche, sammle Trauben und bring den Fuchs nach Hause. Du hast 3 Herzen. Jedes geschaffte Level öffnet das nächste.',unit:'Punkte',stufen:1,lv:LV.slice(1).map((l,i)=>[i+1,'Level '+(i+1),l.n]),run:lauf},
  {id:'kart',name:'Fuchs-Kart',ic:'🏎️',c:'teal',txt:'3 Runden gegen 5 Tiere',how:'Du gibst automatisch Gas. <b>Links oder rechts halten</b> = lenken. ⚡ gibt Turbo, 🍇 macht dich schneller. Weich den Pfützen aus und bleib auf der Straße.',low:1,run:kart},
  {id:'stapel',name:'Stapel-Fuchs',ic:'🧱',c:'gold',txt:'Reihen füllen, 3 Minuten',how:'Schieb und dreh die Steine. <b>Volle Reihen</b> verschwinden – mehrere auf einmal geben viel mehr Punkte. Du hast 3 Minuten. Es geht mit den Knöpfen oder mit dem Finger: wischen = schieben, tippen = drehen, schnell nach unten = fallen lassen.',unit:'Punkte',run:stapel},
  {id:'puzzle',name:'Bilder-Puzzle',ic:'🧩',c:'red',txt:'Bild wieder zusammensetzen',how:'<b>Tippe zwei Teile an</b>, dann tauschen sie den Platz. Teile ohne Rand sitzen schon richtig. Du hast so viel Zeit, wie du willst.',low:1,lv:[[3,'Leicht','9 Teile'],[4,'Mittel','16 Teile'],[5,'Schwer','25 Teile']],run:puzzle}];
window.SPIELZEIT=zeit;
})();
