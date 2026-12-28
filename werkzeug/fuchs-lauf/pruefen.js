// Prüft ohne Grafik, ob jedes Level schaffbar ist und wie schwer es für ungenaue Spieler ist: node pruefen.js [Runden] [Spieler 0-3] [Level 1-5]
const fs=require('fs'),vm=require('vm'),N=+process.argv[2]||30;
const quelle=(process.env.QUELLE?fs.readFileSync(process.env.QUELLE,'utf8'):fs.readFileSync(__dirname+'/../../spiele.js','utf8'));
const ctx=new Proxy({},{get:(o,k)=>k in o?o[k]:()=>({addColorStop(){}}),set:(o,k,v)=>(o[k]=v,true)});
const el=()=>({getContext:()=>ctx,appendChild(){},append(){},remove(){},style:{},addEventListener(){},removeEventListener(){},getBoundingClientRect:()=>({width:390,height:744,left:0,top:0})});
let raf=null;const win={addEventListener(){},removeEventListener(){},devicePixelRatio:1};
vm.runInNewContext(quelle,{window:win,document:{createElement:el},Image:class{set src(v){this.width=this.height=10;Promise.resolve().then(()=>this.onload())}},ResizeObserver:class{observe(){}disconnect(){}},requestAnimationFrame:f=>(raf=f,1),cancelAnimationFrame(){raf=null},setTimeout:f=>f(),performance:{now:()=>0},console,Math,Promise});
const spiel=win.SPIELE.find(g=>g.id==='lauf'),HB={stumpf:[17,29],pilze:[19,31],fels:[29,35],holz:[38,46],turm:[25,96],igel:[17,22]};
// Vorausrechnen: überlebt der Fuchs die nächsten 1,7 s, wenn er zu den Zeiten js springt?
function sicher(s,js,eng,n=102){let{y,vy,jumps,ground}=s,X=s.X,i=0;const dt=1/60,O=s.O.filter(o=>o.x>X-250&&o.x<X+1300&&(o.b||HB[o.ty]||o.ty==='rabe'));
  for(let k=0;k<n;k++){const T=k*dt;if(i<js.length&&T>=js[i]){if(jumps<2){vy=jumps?-640:-770;jumps++;ground=false}i++}
    X+=s.v*dt;const py=y;vy+=2100*dt;y+=vy*dt;let gr=false;
    if(vy>=0){for(const o of O)if(o.pl&&Math.abs(o.x-X)<o.b/2+10&&py<=o.y+1&&y>=o.y){y=o.y;gr=true}
      if(y>=0){y=0;for(const o of O)if(o.b&&!o.pl&&Math.abs(o.x-X)<o.b/2-9+eng)return false;gr=true}
      if(gr){vy=0;jumps=0}}
    for(const o of O){if(o.b)continue;const ox=o.u?o.X0+o.u*(o.X0-X)/s.v:o.x,dx=Math.abs(ox-X);if(o.ty==='rabe'){if(dx<32+eng&&o.y>y-62-eng&&o.y<y+10+eng)return false}else if(dx<HB[o.ty][0]+13+eng&&y>-HB[o.ty][1]+6-eng)return false}}
  return true}
// Sprungzeitpunkt: Mitte des größten Zeitfensters, in dem der Sprung klappt (einfach, sonst doppelt)
function planen(s){let best=null;for(const eng of[14,6,0]){if(sicher(s,[],eng,50))return[]; // noch Zeit: abwarten
    for(const g of[0,.15,.25,.35,.45,.55]){let r=0;for(let a=0;a<=1.001;a+=.04){const ok=sicher(s,g?[a,a+g]:[a],eng);if(ok)r++;if((!ok||a>.97)&&r){const n=r,mi=a-.04*(n+1)/2;if(!best||n>best.n)best={n,p:g?[mi,mi+g]:[mi]};r=0}}if(!g&&best&&best.n>2)break}if(best)return best.p.map(x=>Math.max(0,x))}return null}
function gauss(){return Math.sqrt(-2*Math.log(Math.random()+1e-9))*Math.cos(6.283*Math.random())}
let WO={}; // Treffer je Hindernis
async function lauf(lv,jit,patz){let end=null,T;raf=null;const r=spiel.run({el:el(),rm:true,hud(){},end:e=>end=e,test:t=>T=t},lv);await new Promise(r=>setImmediate(r));
  let t=0,plan=[],k=0,f=raf;f(0);let hits=3;
  while(!end&&t<120){t+=1/60;raf(t*1000);const s=T.s;if(!s.bereit)continue;if(s.lives<hits){const o=s.O.filter(o=>(HB[o.ty]||o.b&&!o.pl||o.ty==='rabe')&&Math.abs(o.x-s.X)<110).sort((a,b)=>Math.abs(a.x-s.X)-Math.abs(b.x-s.X))[0];if(o)WO[o.ty]=(WO[o.ty]||0)+1}hits=s.lives;if(s.over)continue;
    if(plan.length&&t>=plan[0]){plan.shift();T.spr();k=0;continue}
    if(k++%3)continue;if(plan.length&&jit)continue;
    const p=planen(s);if(p)plan=p.filter(()=>!jit||Math.random()>patz).map(d=>t+Math.max(0,d+gauss()*jit))}
  r.stop();return{win:!!(end&&end.win),t,score:end&&end.score,p:T.s.x/T.s.ZIEL,l:T.s.lives}}
(async()=>{for(const [nm,j,pz] of[['perfekt',0,0],['geübt  ',.03,.015],['normal ',.055,.04],['Anfänger',.085,.08]].filter((_,i)=>!process.argv[3]||process.argv[3].includes(i)))for(const lv of(process.argv[4]||'12345').split('').map(Number)){WO={};let w=0,p=0,l=0,sc=0,t=0,n=nm==='perfekt'?Math.min(N,20):N;for(let i=0;i<n;i++){const r=await lauf(lv,j,pz);w+=r.win;p+=r.p;l+=r.l;sc+=r.score||0;t+=r.t}
  console.log(`${nm} Level ${lv}: ${Math.round(100*w/n)} % geschafft, im Schnitt ${Math.round(100*p/n)} % der Strecke, ${(l/n).toFixed(1)} Herzen, ${Math.round(sc/n)} Punkte, ${Math.round(t/n)} s · Treffer ${JSON.stringify(WO)}`)}})();
