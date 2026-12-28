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

// ---------- 1. Fuchs-Lauf (Springen, Ducken, Sammeln, 5 Level) ----------
// Bilder: in Blender modelliert, Licht und Schatten fertig eingerechnet (werkzeug/fuchs-lauf), liegen in bilder/fuchs-lauf.
// LV: Welt, Name, Spielidee, Tempo am Anfang und Ende, Dauer in Sekunden, Abstand nach einem Muster (Sekunden), Muster mit Häufigkeit, Muster kurz vor dem Ziel.
const LV=[0,
  {w:'sommer',n:'Sommerwald',i:'Hoch und runter',v:[330,445],T:55,ab:[.3,.55],m:{ein:1,zwei:2,bach:2,stufe:3,treppe:3,dornweg:4,schlucht:3,doppel:2},z:['treppe','dornweg'],ton:null},
  {w:'herbst',n:'Herbstwald',i:'Über den See',v:[350,475],T:60,ab:[.28,.5],m:{zwei:2,holz:2,breit:1,see:5,feder:4,schlucht:2,dornweg:1},z:['feder','see'],ton:'#ffe9cf'},
  {w:'abend',n:'Abendwald',i:'Kopf runter!',v:[365,500],T:60,ab:[.27,.48],m:{tor:3,sprungtor:4,rabe:2,tief:2,torstufe:3,doppeltor:3,furt:2,holz:1,treppe:1},z:['doppeltor','torstufe'],ton:'#ffcfae'},
  {w:'winter',n:'Winterwald',i:'Schneebälle',v:[378,512],T:65,ab:[.27,.47],m:{ball:3,baelle:4,brueche:5,balltor:3,ballstufe:3,turm:2,treppe:1},z:['brueche','baelle'],ton:'#eef4ff'},
  {w:'nacht',n:'Mondnacht',i:'Finsternis',v:[395,545],T:65,ab:[.24,.44],m:{sprungtor:3,see:3,dornweg:2,feder:2,brueche:3,doppeltor:2,drei:2,turm:1,torstufe:2,schlucht:1},z:['see','doppeltor'],ton:'#8d9ce0',dunkel:1}];
const LA={"rabe0":[[0,0,170,170],-0.8,0.9,1],"rabe1":[[172,0,170,170],-0.8,0.9,1],"rabe2":[[344,0,170,170],-0.8,0.9,1],"rabe3":[[516,0,170,170],-0.8,0.9,1],"schnee0":[[0,172,205,165],-0.75,1.3,1],"schnee1":[[207,172,205,165],-0.75,1.3,1],"schnee2":[[414,172,205,165],-0.75,1.3,1],"schnee3":[[621,172,205,165],-0.75,1.3,1],"schnee4":[[0,339,205,165],-0.75,1.3,1],"schnee5":[[207,339,205,165],-0.75,1.3,1],"schnee6":[[414,339,205,165],-0.75,1.3,1],"schnee7":[[621,339,205,165],-0.75,1.3,1],"feder":[[0,506,240,130],-1.0,1.0,1],"traube":[[242,506,64,88],-0.3,0.32,1],"stern":[[308,506,84,84],-0.42,0.42,1],"herz":[[394,506,72,76],-0.36,0.4,1],"bach1.9":[[0,0,390,700],-1.95,1.0],"bach2.8":[[392,0,480,700],-2.4,1.0],"bau":[[874,0,500,285],-2.4,2.5],"turm":[[0,702,250,270],-1.05,2.35],"steg3":[[252,702,490,245],-1.9,2.1],"steg4":[[744,702,610,245],-2.5,2.1],"holz":[[0,974,240,155],-1.05,1.15],"fels":[[242,974,235,135],-1.05,1.0],"stumpf":[[479,974,220,130],-0.95,0.95],"pilze":[[701,974,200,130],-0.85,0.95],"igel0":[[903,974,160,100],-0.75,0.75],"igel1":[[1065,974,160,100],-0.75,0.75],"tor":[[0,0,370,605],-1.3,5.7,2],"stufeh":[[372,0,950,455],-3.9,4.2,2],"hoch":[[0,607,710,425],-2.5,3.9,2],"stufe3":[[712,607,750,285],-3.3,2.5,2],"stufe4":[[0,1034,1030,285],-4.7,2.5,2],"dornen":[[1032,1034,300,130],-1.5,1.0,2],"stamm":[[1334,1034,290,87],-1.45,0.25,2]};
// Trefferflächen: [halbe Breite, Höhe]
const HB={stumpf:[17,29],pilze:[19,31],fels:[29,35],holz:[38,46],turm:[25,96],igel:[17,22],ball:[21,48]};
const LBILD={},bild=n=>LBILD[n]||(LBILD[n]=new Promise((ok,no)=>{const i=new Image();i.onload=()=>(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>ok(i));i.onerror=()=>{delete LBILD[n];no(new Error(n))};i.src=`bilder/fuchs-lauf/${n}.webp?v=2`}));
const LTEILE=['himmel','fern','mitte','nah','boden','teile','mehr'],LSEE=['herbst','winter','nacht'];
let LWELT='';
// ---- Bewegung (ohne Grafik, wird auch vom Prüf-Skript benutzt) ----
// p = Fuchs {X,y,vy,jumps,ground,buf,duck,T,tr:{Steg: Zeit der ersten Berührung},auf}; O = Dinge; Antwort = Ereignis oder null
const LGR=2100,lx=(o,X,v)=>o.u?o.X0-o.u*(o.X0-X)/v:o.x; // rollt/fliegt entgegen und ist genau an seinem Platz, wenn der Fuchs kommt
const ly=(o,p)=>o.sink&&p.tr[o.id]!==undefined?o.y+Math.max(0,p.T-p.tr[o.id]-o.wt)**2*o.sink:o.y; // sinkende Stämme, brechende Stege
const lspr=p=>{if(p.jumps<2){p.vy=p.jumps?-640:-770;p.jumps++;p.ground=false;p.auf=0;p.buf=0;p.duck=false;return true}p.buf=.13;return false};
function ltick(p,v,dt,O,inv){
  p.T+=dt;p.X+=v*dt;p.buf-=dt;const X=p.X,py=p.y;let ev=null;p.vy+=(LGR+(p.duck&&!p.ground?3600:0))*dt;p.y+=p.vy*dt;p.ground=false;const auf=p.auf;p.auf=0;
  const land=(y,o)=>{p.y=y;p.vy=0;p.ground=true;p.jumps=0;p.auf=o?o.id:0};
  for(const o of O){if(!o.pl&&!o.blk)continue;const d=Math.abs(o.x-X);if(d>o.b/2+10)continue;const Y=ly(o,p);
    if(o.blk){if(d<o.b/2+4&&p.y>=Y){if(py>Y+16&&!inv)ev={t:'Rums!',o};land(Y,o)}}
    else if(p.vy>=0&&Y<o.y+(o.fl?20:260)&&(py<=Y+2||auf===o.id)&&(p.y>=Y||auf===o.id)){land(Y,o);if(o.sink&&p.tr[o.id]===undefined)p.tr[o.id]=p.T}}
  if(p.y>=0){const w=O.find(o=>o.wa&&Math.abs(o.x-X)<o.b/2-9);if(w&&!inv)return{t:'Platsch!',o:w,wa:1};land(0);if(w)p.nass=1}
  if(p.ground&&p.buf>0)lspr(p);
  const H=p.duck?42:62;
  for(const o of O){if(o.pl||o.blk||o.wa||o.it)continue;const d=Math.abs(lx(o,X,v)-X);if(d>300)continue;
    if(o.ty==='feder'){if(d<38&&p.y>o.y-36&&p.vy>-200){p.vy=-1060;p.jumps=1;p.ground=false;p.auf=0;p.duck=false;ev=ev||{fe:1,o}}}
    else if(inv||ev)continue;
    else if(o.ty==='rabe'){if(d<30&&o.y>p.y-H&&o.y<p.y+10)ev={t:'Kra!',o}}
    else if(o.ty==='tor'){if(d<30&&p.y-H<o.y-48&&p.y>o.y-300)ev={t:'Bonk!',o}}
    else if(o.ty==='dornen'){if(d<o.b/2+6&&p.y>o.y-22&&p.y<o.y+30)ev={t:'Autsch!',o}}
    else if(d<HB[o.ty][0]+13&&p.y>o.y-HB[o.ty][1]+6&&p.y-H<o.y)ev={t:'Autsch!',o}}
  return ev}
function lauf(g,lv){
  const L=LV[lv]||LV[1],[V0,V1]=L.v,DAUER=L.T,VA=(V1-V0)/DAUER,ZIEL=V0*DAUER+VA*DAUER*DAUER/2,Z=.8,FS=.78,DU=lv>2;
  let B=null,t=0,x=0,lives=3,inv=0,pts=0,over=0,nx=640,ph=0,W=487,HH=930,O=[],F=[],ST=[],letzt='',hz=false,ruck=0,licht=1,nr=1,halt=0,schutz=0,tore=0,ende_=0,finger=null,duT=0;const fx=()=>Math.min(140,W*.21);
  const p={X:fx(),y:0,vy:0,jumps:0,ground:true,buf:0,duck:false,T:0,tr:{},auf:0};
  if(LWELT!==L.w){[...LTEILE,'see'].forEach(n=>delete LBILD[LWELT+'_'+n]);LWELT=L.w}
  Promise.all(['fuchs','schatten','dinge',...LTEILE.map(n=>L.w+'_'+n),...(LSEE.includes(L.w)?[L.w+'_see']:[])].map(bild)).then(a=>{const[f,s,d,hi,fe,mi,na,bo,te,me,se]=a;let fu=f;
    if(L.ton){fu=document.createElement('canvas');fu.width=f.width;fu.height=f.height;const k=fu.getContext('2d');k.drawImage(f,0,0);k.globalCompositeOperation='multiply';k.fillStyle=L.ton;k.fillRect(0,0,fu.width,fu.height);k.globalCompositeOperation='destination-in';k.drawImage(f,0,0)}
    B={fu,s,d,hi,fe,mi,na,bo,te,me,se}}).catch(()=>{if(g.fehler)g.fehler()});
  // ---- Bausteine ----
  const add=(ty,X,Y,o)=>{const e={ty,von:letzt,id:nr++,x:X,X0:X,y:Y||0,...o};O.push(e);return e},it=(ty,X,Y)=>add(ty,X,Y,{it:1}),T=(X,Y)=>it(L.dunkel&&Math.random()<.14?'gw':'b',X,Y),bogen=(X,n,hh,Y=0)=>{for(let i=0;i<n;i++){const u=n>1?i/(n-1):.5;T(X+(u-.5)*n*32,Y-38-Math.sin(u*Math.PI)*hh)}},reihe=(X,n,Y,d=36)=>{for(let i=0;i<n;i++)T(X+(i-(n-1)/2)*d,Y)};
  const hart=(k,X,Y=0)=>add(k,X,Y,{u:k==='igel'?-40-lv*6:0}),klein=()=>pick(['stumpf','pilze','fels']),bach=(X,b)=>add(b>100?'bach2.8':'bach1.9',X,0,{b,wa:1}),see=(X,b)=>add('see',X+b/2,0,{b,wa:1});
  const steg=(X,h=88)=>add(h>100?'hoch':'steg4',X,-h,{b:220,pl:1}),stegk=X=>add('steg3',X,-88,{b:160,pl:1}),block=(X,ty)=>{const b={stufe3:300,stufe4:440,stufeh:360}[ty];return add(ty,X+b/2,ty==='stufeh'?-168:-84,{b,blk:1})},dorn=(X,b,Y)=>{const n=Math.max(1,Math.round(b/150));return add('dornen',X+n*75,Y||0,{b:n*150,n})};
  const rabe=(X,Y)=>add('rabe',X,Y,{u:-60-lv*8}),tor=(X,Y)=>add('tor',X,Y||0,{zei:tore++<3}),ball=X=>add('ball',X,0,{u:-150-lv*8}),feder=X=>add('feder',X,0,{}),stern=(X,Y)=>it('gb',X,Y);
  // ---- Muster: beginnen bei X, geben ihre Länge zurück; v = Tempo dort. Ein Sprung dauert 0,73 s. ----
  const E=Math.max(.93,1.03-lv*.025),GS=v=>Math.max(268,v*.78);
  const MU={
    ein:(X,v)=>{hart(klein(),X);bogen(X,5,90);return v*.5},
    zwei:(X,v)=>{hart(klein(),X);hart(pick(['igel','stumpf','pilze']),X+v*E);bogen(X+v*E/2,3,0);return v*(E+.5)},
    drei:(X,v)=>{hart(klein(),X);hart('igel',X+v*E);hart(klein(),X+v*E*2);bogen(X+v*E,3,92);return v*(E*2+.5)},
    holz:(X,v)=>{hart('holz',X);bogen(X,5,104);if(Math.random()<.5){hart('igel',X+v*1.05);return v*1.55}return v*.5},
    turm:(X,v)=>{hart('turm',X);bogen(X,5,150);return v*.6},
    bach:(X,v)=>{bach(X+50,95);bogen(X+50,5,90);return 100+v*.4},
    breit:(X,v)=>{bach(X+70,140);bogen(X+70,5,100);return 140+v*.4},
    // Erdstufe hinauf, oben ein Hindernis
    stufe:(X,v)=>{block(X,'stufe4');hart(klein(),X+Math.max(250,v*.72),-84);reihe(X+110,3,-114);return 440+v*.25},
    // zwei Stufen hoch und wieder hinunter
    treppe:(X,v)=>{block(X,'stufe4');block(X+Math.max(300,v*.8),'stufeh');const Y=X+Math.max(300,v*.8);reihe(X+120,3,-114);if(lv>2)hart('igel',Y+Math.max(245,v*.7),-168);reihe(Y+180,4,-206);dorn(Y+366,150);return Y-X+530+v*.3},
    // unten alles voller Dornen: über die Stege, Mitte liegt hoch
    dornweg:(X,v)=>{const G=GS(v);steg(X+110);steg(X+110+G,176);steg(X+110+2*G,pick([88,176]));dorn(X+70,2*G+80);for(let i=0;i<3;i++)reihe(X+110+i*G,3,i===1?-212:-124);if(Math.random()<.5)stern(X+110+G,-262);return 2*G+230+v*.25},
    // von Stufe zu Stufe, dazwischen Wasser
    schlucht:(X,v)=>{block(X,'stufe3');const g=Math.max(150,v*.46);const Y=X+300+g;g>190&&LSEE.includes(L.w)?see(X+296,g+8):bach(X+300+g/2,140);block(Y,'stufe3');bogen(X+300+g/2,5,80,-84);if(lv>1)hart(pick(['stumpf','pilze']),Y+Math.max(225,v*.56),-84);return 600+g+v*.25},
    // oben Stern und Trauben, unten Hindernisse: selber wählen
    doppel:(X,v)=>{const G=GS(v);steg(X+110);steg(X+110+G,176);reihe(X+110,3,-124);reihe(X+110+G,4,-212);stern(X+110+G+80,-262);hart('fels',X+140);hart('igel',X+140+v*E);hart(klein(),X+140+v*E*2);return Math.max(G+230,140+v*E*2)+v*.2},
    // See: von Stamm zu Stamm, jeder sinkt
    see:(X,v)=>{const n=ri(3,lv>3?5:4),s=v*.79;for(let i=0;i<n;i++){const M=X+v*.6+i*s;add('stamm',M,-4,{b:130,pl:1,fl:1,wt:.1,sink:420});bogen(M+s/2,3,70)}see(X,v*.6+(n-1)*s+v*.62);return v*1.22+(n-1)*s+v*.2},
    // Trampolin-Pilz: hinauf auf den Hochweg
    feder:(X,v)=>{const G=GS(v),M=X+v*.8+50;feder(X);bogen(X+v*.38,5,120,-90);steg(M,176);steg(M+G,176);reihe(M,3,-212);reihe(M+G,3,-212);const L=M+G+40-X-110;lv===2||lv===5?see(X+80,L+30):dorn(X+90,L);if(Math.random()<.5)stern(M+G/2,-300);return M+G-X+130+v*.3},
    tor:(X,v)=>{tor(X);reihe(X,3,-20);return v*.4},
    sprungtor:(X,v)=>{hart(klein(),X);tor(X+v*.92);reihe(X+v*.92,3,-20);if(Math.random()<.5){hart(klein(),X+v*1.62);return v*2.1}return v*1.3},
    doppeltor:(X,v)=>{tor(X);bach(X+v*.78,95);bogen(X+v*.78,3,90);tor(X+v*1.65);reihe(X+v*1.65,3,-20);return v*2},
    torstufe:(X,v)=>{block(X,'stufe4');const M=X+Math.max(260,v*.76);tor(M,-84);reihe(M,3,-104);hart(klein(),X+440+v*.75);return 440+v*1.25},
    rabe:(X,v)=>{rabe(X,-108);reihe(X,5,-26);hart(klein(),X+v*.85);return v*1.35},
    tief:(X,v)=>{rabe(X,-54);reihe(X,3,-20);rabe(X+v*.8,-108);reihe(X+v*.8,4,-26);return v*1.1},
    furt:(X,v)=>{steg(X+110);bach(X+110,140);tor(X+110+v*1.02);reihe(X+110,4,-124);return 110+v*1.4},
    ball:(X,v)=>{ball(X);bogen(X,5,96);return v*.5},
    baelle:(X,v)=>{const n=ri(2,3);for(let i=0;i<n;i++){ball(X+i*v*E);bogen(X+i*v*E,3,96)}return(n-1)*v*E+v*.5},
    balltor:(X,v)=>{ball(X);tor(X+v*.94);reihe(X+v*.94,3,-20);ball(X+v*1.8);return v*2.3},
    ballstufe:(X,v)=>{ball(X);const Y=X+v*.92;block(Y,'stufe3');hart('igel',Y+215,-84);reihe(Y+100,3,-114);return v*1.27+300},
    // Stege über eiskaltem Wasser, die nach dem Betreten wegbrechen
    brueche:(X,v)=>{const n=ri(3,4),s=Math.max(240,v*.74);for(let i=0;i<n;i++){const M=X+110+i*s,h=88;add('steg4',M,-h,{b:220,pl:1,...(i?{wt:.26,sink:460}:{})});reihe(M,3,-h-36)}see(X+130,(n-1)*s+60);return(n-1)*s+240+v*.25}};
  const LOS=Object.entries(L.m).flatMap(([k,n])=>Array(n).fill(k));let sack=[];
  function neu(){while(nx<x+W+700&&nx<ZIEL-500){const v=Math.sqrt(V0*V0+2*VA*nx);if(!sack.length)sack=mix(LOS);let k=sack.pop();if(k===letzt&&sack.length){sack.unshift(k);k=sack.pop()}
    if(nx>ZIEL-v*7&&ende_<L.z.length)k=L.z[ende_++];letzt=k;
    if(!hz&&nx>ZIEL*.5){hz=true;it('hz',nx,-150);nx+=v*.4}
    if(L.dunkel&&nr%2){it('gw',nx-60,-80)}
    nx+=MU[k](nx,v)+v*(rnd(...L.ab)+.1)}}
  const staub=(n,X,f,Y=0)=>{if(!g.rm)for(let i=0;i<n;i++)ST.push({x:X+rnd(-14,14),y:Y-rnd(0,5),vx:rnd(-70,10),vy:-rnd(10,f?230:50),r:rnd(3,f?5:9),a:1,f})};
  const spr=()=>{if(over||!B||halt>0)return;const b=p.ground,Y=p.y;if(lspr(p)&&b)staub(5,p.X,0,Y)};
  const duck=an=>{if(!DU||over)return;p.duck=an;if(an)duT=.32};
  const hud=()=>g.hud(`<span aria-label="${lives} Herzen">${'❤️'.repeat(lives)}${'🤍'.repeat(3-lives)}</span><b>${pts}</b>`);hud();
  const ruf=(s,X,Y)=>F.push({x:X-x,y:Y,s,a:1});
  const ende=win=>{over=.01;if(win){pts+=lives*50;hud()}setTimeout(()=>g.end({score:pts,big:win?'🏡':'🍇',t:win?(lv<5?`Level ${lv} geschafft!`:'Alle 5 Level geschafft!'):'Gut gelaufen!',txt:`${win?'':`${Math.floor(x/ZIEL*100)} % der Strecke · `}${pts} Punkte${win?` · ${lives} ${lives===1?'Herz':'Herzen'} übrig`:''}`,win}),win?1500:1200)};
  const autsch=(s,X)=>{lives--;inv=2;ruck=.3;hud();for(const o of O)if((o.wa||o.ty==='dornen')&&Math.abs(o.x-X)<o.b/2+40)schutz=Math.max(schutz,o.x+o.b/2);if(!lives){p.vy=-600;ende(false);return true}halt=1.3;ruf(s,X,p.y-70)};
  const linksUnten=(X,Y)=>DU&&X<W*Z*.45&&Y>HH*Z*.6;
  const b=buehne(g.el,{size:(w,h)=>{W=w/Z;HH=h/Z},down:(X,Y,id)=>{if(linksUnten(X,Y)){finger=id;duck(true)}else spr()},up:(X,Y,id)=>{if(id===finger){finger=null}},
    key:(k,d,r)=>{if(k==='ArrowDown'){if(d&&!r){finger='k';duck(true)}if(!d&&finger==='k')finger=null;return true}if([' ','ArrowUp','Enter'].includes(k)){if(d&&!r)spr();return true}},
    step(dt){if(!B)return;if(halt>0){halt-=dt;ruck=Math.max(0,ruck-dt);return} // kurze Pause nach einem Treffer
      F=F.filter(f=>(f.a-=dt*1.4)>0);F.forEach(f=>{f.y-=40*dt});ST=ST.filter(s=>(s.a-=dt*(s.f?1.7:2.4))>0);ST.forEach(s=>{s.x+=s.vx*dt;s.y+=s.vy*dt;if(s.f)s.vy+=700*dt;else s.r+=16*dt});ruck=Math.max(0,ruck-dt);
      if(over){over+=dt;if(lives){x+=190*dt;ph+=190*dt/150;p.y=Math.min(0,p.y+500*dt)}else{p.vy+=LGR*dt;p.y+=p.vy*dt}return}
      t+=dt;const v=V0+VA*t;x+=v*dt;ph+=v*dt/150;inv=Math.max(0,inv-dt);if(p.X<schutz)inv=Math.max(inv,1.2); // ein Fehler kostet nur ein Herz: geschützt bis hinter See oder Dornen
      licht=Math.max(0,licht-dt/11);duT-=dt;if(p.duck&&finger===null&&duT<=0)p.duck=false;neu();
      p.X=x+fx()-v*dt;const vor=p.ground,vy=p.vy,e=ltick(p,v,dt,O,inv>0),X=p.X;for(const o of O)if(o.u)o.x=lx(o,X,v);
      if(p.nass){p.nass=0;if(Math.random()<.3)staub(2,X,1)}
      if(e&&e.fe){staub(7,X,0,-30);e.o.dr=.3}else if(e){if(e.wa){staub(16,X,1);if(autsch(e.t,X))return;p.vy=-700;p.jumps=1;p.ground=false}else if(autsch(e.t,X))return}
      if(p.ground&&!vor&&vy>300)staub(4,X,0,p.y);
      for(const o of O){if(o.dr)o.dr=Math.max(0,o.dr-dt);if(!o.it||Math.abs(o.x-X)>36||Math.abs(o.y-(p.y-28))>40)continue;o.x=-1e9;
        if(o.ty==='gw'){licht=1;pts+=10;ruf('Licht!',X,p.y-66)}else if(o.ty==='hz'&&lives<3){lives++;ruf('+1 Herz',X,p.y-66)}else{const n=o.ty==='b'?10:50;pts+=n;ruf('+'+n,X,p.y-66)}hud()}
      O=O.filter(o=>o.x+(o.b||0)/2>x-260);if(x>=ZIEL)ende(true)},
    draw(c,w0,h0){if(!B){c.fillStyle='#17323c';c.fillRect(0,0,w0,h0);schrift(c,22);c.textAlign='center';c.fillStyle='#fff';c.fillText('Der Wald wird geladen …',w0/2,h0/2);return}
      const y=p.y,ground=p.ground;
      c.save();c.scale(Z,Z);const w=w0/Z,h=h0/Z,gy=Math.round(h*.74),wk=ruck&&!g.rm?Math.sin(ruck*70)*ruck*14:0;c.translate(0,wk);
      const hw=Math.max(w,(gy+40)*900/1100),hh=hw*1100/900;c.drawImage(B.hi,(w-hw)*(.3+.5*Math.min(1,x/ZIEL)),-10,hw,hh);
      // Ebenen wiederholen sich alle 800 (Ferne: 600) Punkte; sp = Tempo gegenüber dem Weg, u = Unterkante
      const eb=(i,sp,u,bw)=>{const H=bw*i.height/i.width;for(let q=-((x*sp)%bw);q<w;q+=bw)c.drawImage(i,q,u-H,bw+.6,H)};
      eb(B.fe,.07,gy-120,600);eb(B.mi,.2,gy-38,800);eb(B.na,.5,gy+4,800);
      eb(B.bo,1,gy+300,800);if(h>gy+296){c.fillStyle='#1c120c';c.fillRect(0,gy+296,w,h-gy)}
      c.translate(0,gy);
      const teil=(n,q,Y=0)=>{const[a,X,ob,all]=LA[n],i=all===1?B.d:all===2?B.me:B.te;c.drawImage(i,a[0],a[1],a[2],a[3],q+X*50,Y-ob*50,a[2]/2,a[3]/2)};
      // See: Ufer = halbe Bäche, dazwischen das Wasserbild
      const seeB=(l,r)=>{const[a,X0,ob]=LA['bach1.9'],m=47,H=a[3]/2;if(r>0&&l<w){const A=Math.max(l+m,-2),E2=Math.min(r-m,w+2);if(E2>A){c.save();c.beginPath();c.rect(A-.5,-60,E2-A+1,400);c.clip();for(let q=-(x%800);q<w;q+=800)c.drawImage(B.se,q,-50,800.6,350);c.restore()}
        c.drawImage(B.te,a[0],a[1],a[2]/2,a[3],l+m+X0*50,-ob*50,a[2]/4,H);c.drawImage(B.te,a[0]+a[2]/2,a[1],a[2]/2,a[3],r-m,-ob*50,a[2]/4,H)}};
      const da=o=>o.x-x>-320-(o.b||0)/2&&o.x-x<w+320+(o.b||0)/2;
      for(const o of O)if(o.wa&&da(o))o.ty==='see'?seeB(o.x-x-o.b/2,o.x-x+o.b/2):teil(o.ty,o.x-x);
      const ti=c.createLinearGradient(0,40,0,Math.min(h-gy,300));ti.addColorStop(0,'rgba(20,10,6,0)');ti.addColorStop(1,'rgba(20,10,6,.62)');c.fillStyle=ti;c.fillRect(0,40,w,h);
      for(const o of O)if(o.ty==='stufeh'&&da(o))teil(o.ty,o.x-x);
      for(const o of O)if(o.blk&&o.ty!=='stufeh'&&da(o))teil(o.ty,o.x-x);
      if(ZIEL-x<w+400)teil('bau',ZIEL-x+fx()+215);
      for(const o of O)if(o.pl&&da(o)){const Y=ly(o,p),s=Y-o.y;if(o.fl){if(s<34){c.globalAlpha=cl(1-(s-14)/20,0,1);teil('stamm',o.x-x,Y+(g.rm||s?0:Math.sin(t*3+o.id)*1.5));c.globalAlpha=1}}
        else if(s<400){c.save();c.translate(o.x-x,s);if(s>0){c.rotate(Math.min(.35,s/600)*(o.id%2?1:-1));c.globalAlpha=cl(1.3-s/260,0,1)}teil(o.ty,0);c.restore()}}
      const sw=g.rm?0:1;
      for(const o of O){const q=o.x-x;if(o.b&&o.ty!=='dornen'||!da(o))continue;
        if(o.ty==='b')teil('traube',q,o.y+sw*Math.sin(t*4+o.X0)*3);else if(o.ty==='gw')continue;
        else if(o.ty==='gb'||o.ty==='hz'){const s=c.createRadialGradient(q,o.y,4,q,o.y,40);s.addColorStop(0,o.ty==='gb'?'rgba(255,226,120,.75)':'rgba(255,170,170,.7)');s.addColorStop(1,'rgba(255,226,120,0)');c.fillStyle=s;c.fillRect(q-40,o.y-40,80,80);teil(o.ty==='gb'?'stern':'herz',q,o.y+sw*Math.sin(t*4)*4)}
        else if(o.ty==='rabe'){const s=c.createRadialGradient(q,o.y,6,q,o.y,46);s.addColorStop(0,'rgba(255,240,215,.6)');s.addColorStop(1,'rgba(255,240,215,0)');c.fillStyle=s;c.fillRect(q-46,o.y-46,92,92);teil('rabe'+[0,1,2,3][Math.floor(t*9+o.X0)%4],q,o.y);c.globalAlpha=.22;oval(c,q+16,-4,20,4,'#0a0c18');c.globalAlpha=1}
        else if(o.ty==='dornen')for(let i=0;i<o.n;i++)teil('dornen',q-o.b/2+75+i*150,o.y);
        else if(o.ty==='ball')teil('schnee'+(((Math.round(-(o.x)/28*4/Math.PI)%8)+8)%8),q);
        else if(o.ty==='feder'){const s=1-Math.sin((o.dr||0)/.3*Math.PI)*.35;c.save();c.translate(q,0);c.scale(2-s,s);teil('feder',0);c.restore()}
        else teil(o.ty==='igel'?'igel'+Math.floor(t*7)%2:o.ty,q,o.y)}
      for(const o of O)if(o.zei&&da(o)&&!over){const q=o.x-x,Y=o.y-130;c.fillStyle='#f08a3c';box(c,q-46,Y-19,92,38,19);c.fill();schrift(c,17);c.textAlign='center';c.fillStyle='#fff';c.fillText('▼ Ducken',q,Y+6)}
      for(const s of ST){c.globalAlpha=s.a*(s.f?.85:.35);kreis(c,s.x-x,s.y,s.r,s.f?'#d5eef5':L.w==='winter'?'#fff':'#cdb08a')}c.globalAlpha=1;
      // Fuchs: 12 Laufbilder, 3 Sprungbilder, 4 geduckte; der Schatten bleibt am Boden
      if(!(over&&lives&&x-ZIEL>150)){const luft=!ground&&!over,i=luft?(p.vy<-260?12:p.vy<240?13:14):p.duck?15+Math.floor(((ph*1.2%1)+1)%1*4):Math.floor(((ph%1)+1)%1*12),fw=B.fu.width/5,fh=B.fu.height/4,bw=170*FS,bh=115*FS,X0=-97.5*FS-12,Y0=-97.5*FS;
        let bod=0;const X=x+fx();for(const o of O)if((o.pl||o.blk)&&Math.abs(o.x-X)<o.b/2+6){const Y=ly(o,p);if(y<=Y+2&&Y<bod)bod=Y}const hoch=bod-y,k=Math.max(.3,1-hoch/330);
        if(lives){c.save();c.translate(fx()+hoch*.12,bod);c.scale(k,k);c.globalAlpha=.95*k*k;const a=B.s.width/5,e=B.s.height/4;c.drawImage(B.s,i%5*a,Math.floor(i/5)*e,a,e,X0,Y0,bw*1.25,bh);c.restore()}
        c.save();c.translate(fx(),y);if(over&&!lives)c.rotate(over*3);if(inv&&!over&&halt<=0)c.globalAlpha=Math.floor(inv*9)%2?1:.45;
        if(over&&lives)c.globalAlpha=cl((150-(x-ZIEL))/30,0,1);
        c.drawImage(B.fu,i%5*fw,Math.floor(i/5)*fh,fw,fh,X0,Y0,bw,bh);c.restore()}
      // Wetter
      const um=(a,b)=>((a%b)+b)%b,uh=performance.now()/1000;
      if(!g.rm){const m=(n,f)=>{for(let i=0;i<n;i++)f(i,(i*97.3)%1000/1000,(i*61.7)%1000/1000)};
        if(L.w==='winter')m(46,(i,p,q)=>{c.globalAlpha=.55+.4*q;kreis(c,um(p*w*3+Math.sin(uh+i)*14-x*(.3+q*.5),w+20)-10,um(q*h+uh*(40+p*45),h)-gy,1.2+q*2.2,'#fff')});
        else if(L.w==='herbst')m(12,(i,p,q)=>{c.save();c.translate(um(p*w*3+Math.sin(uh*1.3+i)*26-x*(.4+q*.4),w+20)-10,um(q*h+uh*(36+p*26),gy)-gy);c.rotate(uh*(1+p)+i);c.globalAlpha=.9;oval(c,0,0,5.5,2.2+2*Math.abs(Math.sin(uh*2+i)),['#c8501c','#d98a24','#a8321c'][i%3]);c.restore()});
        c.globalAlpha=1}
      // Finsternis: Lichtkreis um den Fuchs wird kleiner, Glühwürmchen machen ihn wieder groß
      if(L.dunkel){const r=265+210*licht,mx=fx()+95,my=y*.6-70,s=c.createRadialGradient(mx,my,r*.45,mx,my,r);s.addColorStop(0,'rgba(3,6,20,0)');s.addColorStop(1,'rgba(3,6,20,.95)');c.fillStyle=s;c.fillRect(0,-gy-20,w,h+40);
        for(const o of O)if(o.ty==='gw'&&da(o)){const q=o.x-x,Y=o.y+sw*Math.sin(t*3+o.X0)*6,a=c.createRadialGradient(q,Y,1,q,Y,34);a.addColorStop(0,'rgba(236,255,150,.95)');a.addColorStop(.25,'rgba(200,255,90,.45)');a.addColorStop(1,'rgba(180,255,80,0)');c.fillStyle=a;c.fillRect(q-34,Y-34,68,68);kreis(c,q,Y,5,'#fbffd8')}}
      schrift(c,24);c.textAlign='center';c.lineJoin='round';for(const f of F){c.globalAlpha=Math.min(1,f.a*1.5);c.lineWidth=5;c.strokeStyle='#fff';c.strokeText(f.s,f.x,f.y);c.fillStyle='#a8322d';c.fillText(f.s,f.x,f.y)}c.globalAlpha=1;
      c.restore();const q=Math.min(1,x/ZIEL);
      c.fillStyle='rgba(10,20,30,.35)';box(c,20,16,w0-40,10,5);c.fill();c.fillStyle='#f08a3c';box(c,20,16,Math.max(10,(w0-40)*q),10,5);c.fill();em(c,'🏡',w0-20,20,24);em(c,'🦊',20+(w0-40)*q,20,24);
      if(DU&&!over){const X=w0*.2,Y=h0-78;c.globalAlpha=p.duck?1:.82;kreis(c,X,Y+4,46,'rgba(8,20,28,.55)');kreis(c,X,Y+(p.duck?3:0),44,p.duck?'#f08a3c':'#2f7785');poly(c,'#fff',X-15,Y-22,X+15,Y-22,X,Y-4);schrift(c,16);c.textAlign='center';c.fillStyle='#fff';c.fillText('Ducken',X,Y+18);c.globalAlpha=1}
      if(halt>0){c.fillStyle='rgba(10,22,30,.45)';c.fillRect(0,0,w0,h0);const X=w0/2,Y=h0*.4;c.fillStyle='#fff';box(c,X-130,Y-62,260,124,26);c.fill();for(let i=0;i<3;i++)em(c,i<lives?'❤️':'🤍',X+(i-1)*52,Y-20,i===lives&&!g.rm?40+14*Math.max(0,halt-.9)/.4:40);schrift(c,24);c.textAlign='center';c.fillStyle='#a8322d';c.fillText(lives>1?`Noch ${lives} Herzen`:'Noch 1 Herz',X,Y+40)}
      if(t<3.2&&halt<=0){c.textAlign='center';c.lineJoin='round';const z=(s,n,Y)=>{schrift(c,n);c.lineWidth=6;c.strokeStyle='rgba(12,28,38,.75)';c.strokeText(s,w0/2,Y);c.fillStyle='#fff';c.fillText(s,w0/2,Y)};z(`Level ${lv}: ${L.i}`,28,h0*.17);
        ({1:['Tippen = springen','2× tippen = höher springen'],2:['Die Stämme sinken – schnell weiter!','Pilze werfen dich hoch'],3:['Knopf unten links halten = ducken','Sonst tippen = springen'],4:['Schneebälle rollen auf dich zu','Stege brechen – schnell weiter!'],5:['Dein Licht wird schwächer','Fang Glühwürmchen!']})[lv].forEach((s,i)=>z(s,19,h0*.17+34+i*27))}}});
  if(g.test)g.test({get s(){return{x,y:p.y,t,O,p,lives,over,pts,ZIEL,v:V0+VA*t,X:x+fx(),letzt,inv,halt,bereit:!!B}},spr,duck:an=>{finger=an?'b':null;duck(an)},tick:ltick,lspr,inv:()=>{inv=1e9}});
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
function fuchs(c,ph,air){ // Seitenansicht, Pfoten bei 0/0
  const o='#e8743f',d='#c4562a',sw=Math.sin(ph),leg=(x,a,f)=>{c.strokeStyle=f;c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(x,-16);c.lineTo(x+(air?a*9:Math.sin(ph+a)*10),air?-5:-2-Math.max(0,Math.cos(ph+a))*5);c.stroke()};
  leg(-12,air?-1:2.6,d);leg(12,air?1:.6,d);
  c.save();c.translate(-19,-24);c.rotate(sw*.12+(air?.25:0));c.fillStyle=o;c.beginPath();c.moveTo(2,5);c.quadraticCurveTo(-14,12,-32,-2);c.quadraticCurveTo(-39,-10,-40,-18);c.quadraticCurveTo(-20,-20,2,-6);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(-29,0);c.quadraticCurveTo(-39,-8,-40,-18);c.quadraticCurveTo(-32,-18,-26,-16);c.quadraticCurveTo(-31,-8,-29,0);c.fill();c.restore();
  oval(c,-1,-22,23,12,o);oval(c,10,-16,12,6,'#fff3e6');leg(-15,air?-1.2:0,o);leg(15,air?1.2:3.4,o);
  c.save();c.translate(22,-36+(air?-2:Math.abs(sw)*1.5));poly(c,d,-11,-6,-9,-23,0,-10);poly(c,o,-3,-9,5,-24,10,-7);poly(c,'#40251c',2,-13,5,-20,7,-12);oval(c,1,0,13.5,11.5,o);
  c.fillStyle='#fff3e6';c.beginPath();c.moveTo(4,1);c.quadraticCurveTo(14,-2,23,4);c.quadraticCurveTo(14,11,3,10);c.quadraticCurveTo(-3,6,4,1);c.fill();kreis(c,23,3.5,3,'#2a1a16');kreis(c,6,-3,2.3,'#2a1a16');kreis(c,6.8,-3.8,.8,'#fff');c.restore()}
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
  {id:'lauf',name:'Fuchs-Lauf',ic:'🦊',c:'red',txt:'5 Level – schaffst du alle?',how:'Der Fuchs rennt von allein. <b>Tippen</b> = springen, <b>noch einmal tippen</b> = höher springen, ab Level 3 gibt es einen Knopf zum <b>Ducken</b>. Jedes Level hat eine eigene Aufgabe und öffnet das nächste. Du hast 3 Herzen.',unit:'Punkte',stufen:1,lv:LV.slice(1).map((l,i)=>[i+1,'Level '+(i+1),l.n]),run:lauf},
  {id:'kart',name:'Fuchs-Kart',ic:'🏎️',c:'teal',txt:'3 Runden gegen 5 Tiere',how:'Du gibst automatisch Gas. <b>Links oder rechts halten</b> = lenken. ⚡ gibt Turbo, 🍇 macht dich schneller. Weich den Pfützen aus und bleib auf der Straße.',low:1,run:kart},
  {id:'stapel',name:'Stapel-Fuchs',ic:'🧱',c:'gold',txt:'Reihen füllen, 3 Minuten',how:'Schieb und dreh die Steine. <b>Volle Reihen</b> verschwinden – mehrere auf einmal geben viel mehr Punkte. Du hast 3 Minuten. Es geht mit den Knöpfen oder mit dem Finger: wischen = schieben, tippen = drehen, schnell nach unten = fallen lassen.',unit:'Punkte',run:stapel},
  {id:'puzzle',name:'Bilder-Puzzle',ic:'🧩',c:'red',txt:'Bild wieder zusammensetzen',how:'<b>Tippe zwei Teile an</b>, dann tauschen sie den Platz. Teile ohne Rand sitzen schon richtig. Du hast so viel Zeit, wie du willst.',low:1,lv:[[3,'Leicht','9 Teile'],[4,'Mittel','16 Teile'],[5,'Schwer','25 Teile']],run:puzzle}];
window.SPIELZEIT=zeit;
})();
