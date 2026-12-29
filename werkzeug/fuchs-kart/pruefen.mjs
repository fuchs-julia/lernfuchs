// Rechnet Rennen ohne Grafik durch: Kann man jede Strecke schaffen, und wie schwer ist sie?
// node werkzeug/fuchs-kart/pruefen.mjs [Rennen pro Spieler] [nur Strecke 1–5]. Alle halten wie auf dem iPhone nur links oder rechts. Spieler: nichts (lenkt nie), anfang (reagiert langsam, ungenau), mittel, gut (genau, nimmt Turbo und Sachen).
import {STRECKEN} from '../../kart/strecken.js';import {rennen,strecke,RUNDEN,mod,wrap} from '../../kart/regeln.js';
const n=+process.argv[2]||20,nur=+process.argv[3]||0,zufall=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const SP={nichts:null,anfang:{re:.42,un:.35,vor:9,w:.7,nutz:3.5,tot:.13},mittel:{re:.28,un:.22,vor:11,w:.5,nutz:1.8,tot:.1},gut:{re:.16,un:.1,vor:12,w:.3,nutz:.7,tot:.06}};
let faul=0;
for(const[li,D]of STRECKEN.entries()){if(nur&&nur!==li+1)continue;const T=strecke(D);let kr=0,eng=1e9;for(let i=0;i<T.N;i++)kr=Math.max(kr,Math.abs(T.k[i]));
  for(let i=0;i<T.N;i++)for(let j=i+15;j<T.N;j++){if(T.N-j+i<15)continue;const e=Math.hypot(T.x[i]-T.x[j],T.z[i]-T.z[j]);if(e<eng&&Math.abs(T.y[i]-T.y[j])<4.5)eng=e}
  console.log(`\n${li+1} ${D.n}: ${Math.round(T.L)} m, engste Kurve ${Math.round(1/kr)} m, kleinster Abstand zweier Straßen ${Math.round(eng)} m (nötig ${2*(T.b+4)|0}), Runde ~${Math.round(T.L/D.v)} s`);if(eng<2*(T.b+3.5)||1/kr<17){console.log('  !! Strecke zu eng');faul++}
  for(const[name,B]of Object.entries(SP)){const Pl=[],Z=[];let neben=0,ges=0,tr=0,fk=0,nz=0;
    for(let q=0;q<n;q++){const rnd=zufall(q*77+li*7+3),R=rennen(D,{rnd,lv:li+1,ev:(e,k)=>{if(e==='treffer'&&k.ich)tr++;if(e==='funken'&&k.ich)fk++}}),me=R.karts[0],Q=[];let st=0,we=0,sa=0,t=0;
      while(!me.ziel&&t<400){t+=1/60;let ein=0;if(B){const vs=me.s+B.vor*D.v/21;let z=T.linie[Math.floor(mod(vs,T.L)/T.ds)%T.N]*.8;we+=(rnd()-.5)*B.w*2.2;we*=.985;z+=we*2;
          for(const p of R.pfuetzen)if(mod(p.s-me.s,T.L)<30&&Math.abs(p.lat-z)<2.6)z=p.lat+(p.lat>0?-3.3:3.3);if(name==='gut')for(const p of R.turbos)if(mod(p.s-me.s,T.L)<35)z=p.lat;
          const i=Math.floor(mod(vs,T.L)/T.ds)%T.N,zx=T.x[i]-T.fz[i]*z,zz=T.z[i]+T.fx[i]*z,w=-wrap(Math.atan2(zx-me.x,zz-me.z)-me.phi);const e=w+(rnd()-.5)*B.un*.3;Q.push(Math.abs(e)>B.tot?Math.sign(e):0);if(Q.length>B.re*60)st=Q.shift();ein=st;
          if(me.sache){sa+=1/60;if(sa>B.nutz){R.nutze(me);sa=0;nz++}}}
        R.schritt(1/60,ein);if(!R.start){ges++;neben+=me.neben}}
      Pl.push(me.ziel?me.platz:9);Z.push(R.t)}
    const w=Pl.filter(p=>p===1).length/n*100;console.log(`  ${name.padEnd(7)} Sieg ${String(Math.round(w)).padStart(3)} %, Platz im Schnitt ${(Pl.reduce((a,b)=>a+b)/n).toFixed(1)}, Zeit ${Math.round(Z.reduce((a,b)=>a+b)/n)} s, neben der Straße ${Math.round(neben/ges*100)} %, Treffer ${(tr/n).toFixed(1)}, Kurven-Funken ${(fk/n).toFixed(1)}`);
    if(Pl.includes(9)){console.log('  !! nicht ins Ziel gekommen');faul++}if(name==='gut'&&w<60){console.log('  !! zu schwer');faul++}}}
console.log(faul?`\n${faul} Problem(e)`:'\nAlles in Ordnung');process.exit(faul?1:0);
