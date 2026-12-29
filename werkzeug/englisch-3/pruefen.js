// Prüft faecher/englisch-3.js: jede Aufgabe hat genau eine richtige Antwort, Runden sind vollständig. Aufruf: node werkzeug/englisch-3/pruefen.js (LISTE=1 zeigt alle Inhalte)
global.window={};require('../../faecher/englisch-3.js');const E=window.E3,T=E.T;let bad=0;const no=(...a)=>{bad++;if(bad<20)console.log('FEHLER',...a)};
const keys=T.flatMap((t,i)=>[...'hbwrs'].flatMap(a=>t.w.map((_,j)=>a+i+'.'+j)).concat(t.w.flatMap((_,j)=>t.w.map((_,l)=>`t${i}.${j}.${l}`)),[...'fo'].flatMap(a=>t.p.map((_,j)=>a+i+'.'+j)),t.q.map((_,j)=>`a${i}.${j}`)));
T.forEach((t,i)=>{for(const l of[0,1])if(new Set(t.w.map(w=>w[l])).size!==t.w.length)no('doppeltes Wort',t.t);if(t.w.length>12)no('zu viele Wörter',t.t);if(t.p.length<4||new Set(t.p.map(p=>p[1])).size!==t.p.length)no('Sätze',t.t);
  const b=t.w.map(w=>w[2]).filter(Boolean);if(new Set(b).size!==b.length)no('doppeltes Bild',t.t);for(const g of t.x||[])for(const e of g)if(!t.w.some(w=>w[0]===e))no('x',e);
  for(const q of t.q)if(q.length!==5||new Set(q).size!==5)no('Frage',q);
  if(process.env.LISTE){console.log('\n'+t.t);t.w.forEach((w,j)=>{const r=E.step(`r${i}.${j}`);console.log(' ',w[0],'=',w[1],'|',r?r[2].text:'–')})}});
const n={};for(let r=0;r<30;r++)for(const k of keys){const s=E.step(k);if(!s){if('hbwfa'.includes(k[0]))no('leer',k);continue}n[k[0]]=(n[k[0]]||0)+1;
  if(!s.some(z=>z&&z.say))no('Ton',k);
  if(s[0]==='pick'){const o=s.slice(3).filter(z=>typeof z==='string');if(o.length!==(k[0]==='t'?2:4)||new Set(o).size!==o.length||o.some(x=>!x))no('Auswahl',k,o.length)}
  if(s[0]==='bau'&&(s[2].length<3||!s[3][0]||s[2].includes(s[3][0])))no('Bausteine',k,s)}
const A={};for(let r=0;r<20000;r++){const N=r%40,ti=N%T.length,alt=[...T.keys()].filter(i=>i<N&&i!==ti),wr=r%3?[]:['h3.2','f0.1','quatsch','L2','b4.4','s6.1','o1.3','a99.1'],R=E.runde(ti,alt,E.TAG,wr,5);
  if(R.length!==21||new Set(R).size!==21||R[0]!=='L'+ti)no('Runde',N,R.length);for(const k of R){if(!E.step(k))no('leer',k);A[k[0]]=(A[k[0]]||0)+1}
  if(wr.length&&!R.some(k=>wr.includes(k)))no('Fehler fehlen');
  if(R.slice(1).filter(k=>k.match(/\d+/)[0]==ti).length<9)no('Thema',R);
  const f=E.runde(ti,[],E.FREI,[],0);if(f.length!==11)no('frei',ti,f.length)}
console.log('Aufgaben:',n,'in Runden:',A,'Fehler:',bad);process.exit(bad?1:0);
