// Mathe · Klasse 3: tägliche Mathe-Runde mit immer neuen Aufgaben → window.M3
// Kleines Einmaleins, Geteilt (ohne Rest), Plus und Minus bis 100, Symmetrie. Alles selbst erstellt, die Aufgaben werden ausgewürfelt.
//
// Jede Aufgabe hat einen kurzen Schlüssel (steht auch in der Fehler-Liste auf dem Gerät → Schreibweise nicht ändern):
//   x7.8  7 · 8 = ?        l7.8  7 · ? = 56        d7.8  56 : 8 = ? (Ergebnis 7)    e7.8  ? : 8 = 7
//   p47.8 47 + 8 = ?       q47.8 47 + ? = 55       m53.8 53 − 8 = ?                 n53.8 53 − ? = 45
//   gv.<12 Kästchen> / gh.<12 Kästchen>  Muster spiegeln (v = Achse senkrecht, 4 Zeilen × 3 Spalten; h = waagerecht, 3 × 4)
//   a<Figur>  Wie viele Spiegelachsen?             b<Figur>.<Linie>  Ist die Linie eine Spiegelachse?
// Figuren FIG und ihre Linien: Reihenfolge nicht ändern, Neues nur hinten anhängen.
// step(schlüssel) → Schritt für die Übungs-Maschine: ['num',…] · ['mc',…] · ['tf',…] · ['spg', Frage, 'v'|'h', Kästchen, Erklärung]
(()=>{
const R=s=>`<span class="rech">${s}</span>`,W='<span class="lk" aria-label="Lücke">?</span>',rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};

// ---------- Rechenwege (kommen nur bei einer falschen Antwort) ----------
function wMal(a,b){const p=a*b;
  if(a===10||b===10)return 'Mal 10: Hänge eine Null an.';
  if(a===2)return `Das Doppelte: ${b} + ${b} = ${p}`;
  if(a===5)return `Die Hälfte von 10 · ${b} = ${10*b} ist ${p}.`;
  if(a===9)return `10 · ${b} = ${10*b}, einmal ${b} weniger: ${10*b} − ${b} = ${p}`;
  if(a===3)return `2 · ${b} = ${2*b}, noch einmal ${b} dazu: ${2*b} + ${b} = ${p}`;
  if(a===4)return `2 · ${b} = ${2*b}, davon das Doppelte: ${2*b} + ${2*b} = ${p}`;
  return `5 · ${b} = ${5*b} und ${a-5} · ${b} = ${(a-5)*b}, zusammen ${5*b} + ${(a-5)*b} = ${p}`}
function wPm(a,b,v){const z=b-b%10,e=b%10,s=v>0?'+':'−',r=v>0?(10-a%10)%10:a%10; // r = Schritt bis zum glatten Zehner
  const ein=(x,y)=>r&&y>r?`${x} ${s} ${r} = ${x+v*r}, dann ${x+v*r} ${s} ${y-r} = ${x+v*y}`:`${x} ${s} ${y} = ${x+v*y}`;
  return z&&e?`Erst die Zehner: ${a} ${s} ${z} = ${a+v*z}. Dann die Einer: ${ein(a+v*z,e)}`:ein(a,b)}

// ---------- Figuren: p = Ecken (oder d = Pfad), ax = alle Spiegelachsen, no = Linien, die keine sind ----------
const star=[...Array(10)].map((_,i)=>{const r=i%2?25:62,w=Math.PI*(i/5-.5);return[130+r*Math.cos(w),80+r*Math.sin(w)]});
const V=[130,8,130,142],H=[45,75,215,75],D1=[72,17,188,133],D2=[188,17,72,133];
const FIG=[
 {n:'Quadrat',p:[[85,30],[175,30],[175,120],[85,120]],ax:[V,H,D1,D2],no:[]},
 {n:'Rechteck',p:[[60,35],[200,35],[200,115],[60,115]],ax:[V,[40,75,220,75]],no:[[42.5,25,217.5,125],[217.5,25,42.5,125]]},
 {n:'Dreieck, alle Seiten gleich lang',p:[[130,20],[185,115.26],[75,115.26]],ax:[V,[196.6,121.95,86.05,58.13],[63.4,121.95,173.95,58.13]],no:[[60,75,200,75]]},
 {n:'Dreieck, zwei Seiten gleich lang',p:[[130,15],[170,130],[90,130]],ax:[V],no:[[65,75,195,75]]},
 {n:'Herz',d:'M130 48C130 15 70 10 70 58C70 95 115 115 130 135C145 115 190 95 190 58C190 10 130 15 130 48Z',ax:[V],no:[[50,75,210,75]]},
 {n:'Parallelogramm',p:[[90,40],[210,40],[170,110],[50,110]],ax:[],no:[V,[33.3,117.3,226.7,32.7],[35,75,225,75]]},
 {n:'Raute',p:[[130,20],[205,75],[130,130],[55,75]],ax:[V,[40,75,220,75]],no:[[70,31,190,119]]},
 {n:'Pfeil',p:[[50,55],[130,55],[130,25],[210,75],[130,125],[130,95],[50,95]],ax:[[35,75,225,75]],no:[V]},
 {n:'Haus',p:[[130,15],[185,65],[185,130],[75,130],[75,65]],ax:[V],no:[[55,75,205,75]]},
 {n:'Buchstabe L',p:[[90,20],[120,20],[120,100],[185,100],[185,130],[90,130]],ax:[],no:[[137.5,8,137.5,142],[70,75,205,75]]},
 {n:'Stern',p:star,ax:[V],no:[[50,75,210,75]],nz:1}, // nz = nicht zum Zählen
 {n:'Kreuz',p:[[110,20],[150,20],[150,55],[185,55],[185,95],[150,95],[150,130],[110,130],[110,95],[75,95],[75,55],[110,55]],ax:[V,[55,75,205,75],D1,D2],no:[]},
 {n:'Buchstabe Z',p:[[80,25],[180,25],[180,48],[118,102],[180,102],[180,125],[80,125],[80,102],[142,48],[80,48]],ax:[],no:[V,[60,75,200,75]]}];
const line=(l,c)=>`<line class="${c}" x1="${l[0]}" y1="${l[1]}" x2="${l[2]}" y2="${l[3]}"/>`;
const bild=(f,L,al)=>`<svg class="fig sy" viewBox="0 0 260 150" role="img" aria-label="${f.n}${al||''}">${f.d?`<path class="fl" d="${f.d}"/>`:`<polygon class="fl" points="${f.p.map(q=>q.map(v=>+v.toFixed(1)).join()).join(' ')}"/>`}${L.map(l=>line(l,'sa')).join('')}</svg>`;
const alle=f=>f.ax.length?`${f.nz?'Hier ist eine Spiegelachse':f.ax.length===1?'Das ist die einzige Spiegelachse':`Das sind alle ${f.ax.length} Spiegelachsen`}:${bild(f,f.ax)}`:'Diese Figur hat keine Spiegelachse. Egal, wie du faltest: Die Hälften passen nie genau aufeinander.';
const Z=n=>n?''+n:'keine';

function step(k){
  let m=/^([xldepqmn])(\d+)\.(\d+)$/.exec(k);
  if(m){const a=+m[2],b=+m[3],r=(q,ans,why)=>['num',(q.includes('lk')?'Welche Zahl fehlt?':'Rechne aus:')+R(q),''+ans,why];
    switch(m[1]){
      case'x':return r(`${a} · ${b}`,a*b,wMal(a,b));
      case'l':return r(`${a} · ${W} = ${a*b}`,b,`${a} · ${b} = ${a*b}`);
      case'd':return r(`${a*b} : ${b}`,a,`Denk an Mal: ${a} · ${b} = ${a*b}`);
      case'e':return r(`${W} : ${b} = ${a}`,a*b,`Rechne rückwärts: ${a} · ${b} = ${a*b}`);
      case'p':return r(`${a} + ${b}`,a+b,wPm(a,b,1));
      case'q':return r(`${a} + ${W} = ${a+b}`,b,`Rechne ${a+b} − ${a} = ${b}`);
      case'm':return r(`${a} − ${b}`,a-b,wPm(a,b,-1));
      case'n':return r(`${a} − ${W} = ${a-b}`,b,`Rechne ${a} − ${a-b} = ${b}`)}}
  if(m=/^g([vh])\.([01]{12})$/.exec(k))return['spg','Spiegle das Muster an der roten Linie.',m[1],m[2],'Jedes Kästchen ist auf der anderen Seite genauso weit von der Spiegelachse weg.'];
  if((m=/^a(\d+)$/.exec(k))&&FIG[m[1]]){const f=FIG[m[1]],n=f.ax.length;
    return['mc',`Wie viele Spiegelachsen hat die Figur?${bild(f,[])}`,Z(n),...[0,1,2,3,4].filter(x=>x!==n).map(Z),{w:alle(f)}]}
  if((m=/^b(\d+)\.(\d+)$/.exec(k))&&FIG[m[1]]){const f=FIG[m[1]],L=[...f.ax,...f.no],i=+m[2];if(!L[i])return null;
    return['tf',`Die rote Linie ist eine Spiegelachse.${bild(f,[L[i]],' mit einer Linie')}`,i<f.ax.length,{w:i<f.ax.length?'Wenn du an der Linie faltest, passen beide Hälften genau aufeinander.':'Wenn du an der Linie faltest, passen die Hälften nicht aufeinander.'+(f.ax.length?' '+alle(f):'')}]}
  return null}

// ---------- Aufgaben würfeln ----------
const cat=k=>({x:'x',l:'x',d:'d',e:'d',p:'p',q:'p',m:'m',n:'m'})[k[0]]||'s';
// gleiche Rechnung = gleicher Merker: 7 · 8, 8 · 7 und 56 : 8 kommen nicht in derselben Runde
const same=k=>{const m=/^([xlde])(\d+)\.(\d+)$/.exec(k);return m?'·'+[+m[2],+m[3]].sort((a,b)=>a-b):/^b/.test(k)?k.split('.')[0].replace('b','a'):k.replace(/^q/,'p').replace(/^n/,'m')};
const fak=()=>Math.random()<.08?10:rnd(2,9);
function muster(){for(;;){const v=Math.random()<.65,rows=v?4:3,cols=v?3:4,on=new Set(),n=rnd(4,6);
  on.add(v?rnd(0,3)*3+2:8+rnd(0,3)); // ein Kästchen direkt an der Achse, dann zusammenhängend weiter
  while(on.size<n){const c=[...on][rnd(0,on.size-1)],[dy,dx]=[[0,1],[0,-1],[1,0],[-1,0]][rnd(0,3)],y=Math.floor(c/cols)+dy,x=c%cols+dx;if(y>=0&&y<rows&&x>=0&&x<cols)on.add(y*cols+x)}
  const s=[...Array(12)].map((_,i)=>on.has(i)?1:0),sp=s.map((_,i)=>{const y=Math.floor(i/cols),x=i%cols;return v?s[y*cols+cols-1-x]:s[(rows-1-y)*cols+x]});
  if(s.join()!==sp.join())return`g${v?'v':'h'}.${s.join('')}`}} // verschoben und gespiegelt müssen verschieden aussehen
// Plus und Minus bis 100, meist mit Zehnerübergang
function plus(){for(;;){const a=rnd(12,89),b=rnd(4,100-a);if(a%10+b%10>10||Math.random()<.2)return`${a}.${b}`}}
function minus(){for(;;){const a=rnd(25,100),b=rnd(4,a-3);if(a%10<b%10||Math.random()<.2)return`${a}.${b}`}}
// i = wievielte Aufgabe dieser Art: jede vierte ist eine Lücken-Aufgabe; Symmetrie: zwei Muster, dann eine Figur
const neu={x:i=>(i%4===3?'l':'x')+fak()+'.'+fak(),d:i=>(i%4===3?'e':'d')+fak()+'.'+fak(),p:i=>(i%4===3?'q':'p')+plus(),m:i=>(i%4===3?'n':'m')+minus(),
  s:i=>{if(i%3<2)return muster();const f=rnd(0,FIG.length-1),F=FIG[f];return Math.random()<.5&&!F.nz?'a'+f:`b${f}.${rnd(0,F.ax.length+F.no.length-1)}`}};
// Runde: q = {art:anzahl}, wr = frühere Fehler (höchstens max kommen wieder dran). Symmetrie steht als Abwechslung zwischen den Rechenblöcken.
function runde(q,wr,max){const got=new Set(),re=[],sy=[],n={};
  const nimm=k=>{const w=same(k);if(got.has(w))return false;got.add(w);(cat(k)==='s'?sy:re).push(k);n[cat(k)]=(n[cat(k)]||0)+1;return true};
  let c=0;for(const k of shuf(wr||[]))if(c<max&&step(k)&&(n[cat(k)]||0)<(q[cat(k)]||0)&&nimm(k))c++;
  for(const a in q)for(let i=n[a]||0;i<q[a];)if(nimm(neu[a](i)))i++;
  const r=shuf(re),s=shuf(sy);if(!r.length||!s.length)return[...r,...s];
  const b=Math.ceil(r.length/s.length),o=[];s.forEach((k,i)=>o.push(...r.slice(i*b,(i+1)*b),k));return o}

window.M3={id:'mat3',fach:'mat3',name:'Mathe',c:'blue',lessons:[],FIG,step,runde,TAG:{x:8,d:5,p:4,m:4,s:3},
  FREI:[['✖️','Einmaleins',{x:10}],['➗','Geteilt',{d:10}],['➕','Plus und Minus',{p:5,m:5}],['🦋','Spiegeln',{s:6}]]};
})();
