// Prüft ohne Grafik, ob jedes Level schaffbar ist und wie schwer es für ungenaue Spieler ist.
// node pruefen.js [Runden] [Spieler 0-3] [Level 1-5]
const fs=require('fs'),vm=require('vm'),N=+process.argv[2]||20;
const ctx=new Proxy({},{get:(o,k)=>k in o?o[k]:()=>({addColorStop(){}}),set:(o,k,v)=>(o[k]=v,true)});
const el=()=>({getContext:()=>ctx,appendChild(){},append(){},remove(){},style:{},addEventListener(){},removeEventListener(){},getBoundingClientRect:()=>({width:390,height:744,left:0,top:0})});
let raf=null;const win={addEventListener(){},removeEventListener(){},devicePixelRatio:1};
vm.runInNewContext(fs.readFileSync(process.env.QUELLE||__dirname+'/../../spiele.js','utf8'),{window:win,document:{createElement:el},Image:class{set src(v){this.width=this.height=10;Promise.resolve().then(()=>this.onload())}},ResizeObserver:class{observe(){}disconnect(){}},requestAnimationFrame:f=>(raf=f,1),cancelAnimationFrame(){raf=null},setTimeout:f=>f(),performance:{now:()=>0},console,Math,Promise});
const spiel=win.SPIELE.find(g=>g.id==='lauf');
// Vorausrechnen mit der echten Spiel-Physik: wie lange (Sekunden) bleibt der Fuchs heil? A = [[Zeit,'s'|'d'|'e'],…] springen, ducken, aufstehen
function vor(T,s,O,A,n){const p={...s.p,tr:{...s.p.tr},X:s.X},dt=1/50;let i=0;for(let k=0;k<n;k++){while(i<A.length&&k*dt>=A[i][0]-1e-6){const a=A[i++][1];if(a==='s')T.lspr(p);else p.duck=a==='d'}const e=T.tick(p,s.v,dt,O,s.inv>k*dt);if(e&&!e.fe)return k*dt}return n*dt}
const WEG=[];for(let a=0;a<=.96;a+=.06){WEG.push(['s',a,[[a,'s']]]);WEG.push(['d',a,[[a,'d'],[a+.45,'e']]])}for(const g of[.2,.34,.5,.78,.92])for(let a=0;a<=.6;a+=.06)WEG.push(['ss'+g,a,[[a,'s'],[a+g,'s']]]);for(const g of[.4,.55,.7,.85,1])for(let a=0;a<=.5;a+=.06){WEG.push(['sd'+g,a,[[a,'s'],[a+g,'d'],[a+g+.34,'e']]]);WEG.push(['ds'+g,a,[[a,'d'],[a+.33,'e'],[a+g,'s']]])}
// Mitte des größten Zeitfensters der einfachsten Lösung
function planen(T,s,H){const O=s.O.filter(o=>!o.it&&o.x+(o.b||0)/2>s.X-60&&o.x-(o.b||0)/2<s.X+1000);const frei=vor(T,s,O,[],H);if(frei>=.62)return[];let best=null;const G={};for(const[k,a,A]of WEG)(G[k]=G[k]||[]).push([a,A,vor(T,s,O,A,H)]);
  const voll=H/50;for(const k of['s','d','ss0.2','ss0.34','ss0.5','ss0.78','ss0.92','sd0.55','ds0.55','sd0.7','ds0.7','sd0.85','ds0.85','sd0.4','ds0.4','sd1','ds1']){let r=[];for(const e of[...G[k],[9,0,0]]){if(e[2]>=voll-1e-6)r.push(e);else{if(r.length&&(!best||r.length>best.length+(best.k===k?0:2)))best=Object.assign(r,{k});r=[]}}if(best&&best.length>1)break}
  if(best)return best[best.length>>1][1];let m=null;for(const k in G)for(const e of G[k])if(!m||e[2]>m[2])m=e;return Object.assign(m&&m[2]>frei+.05?m[1].slice():[],{schlecht:1})}
const gauss=()=>Math.sqrt(-2*Math.log(Math.random()+1e-9))*Math.cos(6.283*Math.random());let WO={};
async function lauf(lv,jit,patz){let end=null,T;raf=null;const r=spiel.run({el:el(),rm:true,hud(){},end:e=>end=e,test:t=>T=t},lv);await new Promise(r=>setImmediate(r));let t=0,plan=[],k=0,herz=3;raf(0);
  while(!end&&t<120){t+=1/60;raf(t*1000);const s=T.s;if(!s.bereit)continue;
    if(s.lives<herz){const o=s.O.filter(o=>!o.it&&!o.pl).sort((a,b)=>(Math.abs(a.x-s.X)-(a.b||0)/2)-(Math.abs(b.x-s.X)-(b.b||0)/2))[0];const n=o?o.von+':'+o.ty:'?';if(process.env.LOG)console.log(n,'y',Math.round(s.y),'v',Math.round(s.v),s.O.filter(q=>!q.it&&Math.abs(q.x-s.X)<450).map(q=>q.ty+Math.round(q.x-s.X)+(q.b?'b'+q.b:'')).join(' '));WO[n]=(WO[n]||0)+1;plan=[];T.duck(false)}herz=s.lives;if(s.over||s.halt>0)continue;
    while(plan.length&&t>=plan[0][0]){const a=plan.shift()[1];a==='s'?T.spr():T.duck(a==='d')}
    if(plan.length||k++%4)continue;let A=planen(T,s,60);if(A.schlecht)A=planen(T,s,44);if(A.length){const weg=Math.random()<patz;plan=weg?[]:A.map(([d,a])=>[t+Math.max(0,d+gauss()*jit),a]).sort((a,b)=>a[0]-b[0]);if(weg)k=-14}}
  r.stop();return{win:!!(end&&end.win),t,score:end&&end.score,p:T.s.x/T.s.ZIEL,l:T.s.lives}}
(async()=>{for(const [nm,j,pz] of[['perfekt',0,0],['geübt',.035,.02],['normal',.06,.05],['Anfänger',.09,.09]].filter((_,i)=>!process.argv[3]||process.argv[3].includes(i)))for(const lv of(process.argv[4]||'12345').split('').map(Number)){WO={};let w=0,p=0,l=0,sc=0,t=0;for(let i=0;i<N;i++){const r=await lauf(lv,j,pz);w+=r.win;p+=r.p;l+=r.l;sc+=r.score||0;t+=r.t}
  console.log(`L${lv} ${nm}: ${Math.round(100*w/N)} % geschafft, ${Math.round(100*p/N)} % der Strecke, ${(l/N).toFixed(1)} Herzen, ${Math.round(sc/N)} Punkte, ${Math.round(t/N)} s · Treffer ${JSON.stringify(WO)}`)}})();
