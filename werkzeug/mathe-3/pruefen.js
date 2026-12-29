// Prüft faecher/mathe-3.js: Lösungen, Rechenwege, Zahlenraum, Spiegelachsen. Aufruf: node werkzeug/mathe-3/pruefen.js
global.window={};require('../../faecher/mathe-3.js');const M=window.M3;let bad=0;const no=(...a)=>{bad++;if(bad<20)console.log('FEHLER',...a)};
// Achsen: Umriss abtasten, spiegeln, Abstand zum Umriss
const dens=p=>p.flatMap((a,i)=>{const b=p[(i+1)%p.length];return[...Array(40)].map((_,j)=>[a[0]+(b[0]-a[0])*j/40,a[1]+(b[1]-a[1])*j/40])});
const bez=d=>{const n=d.match(/[\d.]+/g).map(Number);let c=[n[0],n[1]],o=[];for(let i=2;i<n.length;i+=6){const q=[c,[n[i],n[i+1]],[n[i+2],n[i+3]],[n[i+4],n[i+5]]];for(let j=0;j<60;j++){const t=j/60,u=1-t;o.push([0,1].map(k=>u**3*q[0][k]+3*u*u*t*q[1][k]+3*u*t*t*q[2][k]+t**3*q[3][k]))}c=q[3]}return o};
const refl=(P,[a,b,c,d])=>{const x=c-a,y=d-b,l=x*x+y*y;return P.map(([p,q])=>{const t=((p-a)*x+(q-b)*y)/l;return[2*(a+t*x)-p,2*(b+t*y)-q]})};
const segd=(p,a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/(x*x+y*y)));return Math.hypot(p[0]-a[0]-t*x,p[1]-a[1]-t*y)};
for(const f of M.FIG){const poly=f.p||bez(f.d),P=dens(poly),e=l=>Math.max(...refl(P,l).map(p=>Math.min(...poly.map((a,i)=>segd(p,a,poly[(i+1)%poly.length])))));
 f.ax.forEach(l=>e(l)>.7&&no(f.n,'Achse falsch',l,e(l)));f.no.forEach(l=>e(l)<6&&no(f.n,'doch Achse',l));
 // alle Achsen durch den Flächenschwerpunkt zählen
 let A=0,X=0,Y=0;poly.forEach((a,i)=>{const b=poly[(i+1)%poly.length],c=a[0]*b[1]-b[0]*a[1];A+=c;X+=(a[0]+b[0])*c;Y+=(a[1]+b[1])*c});X/=3*A;Y/=3*A;
 const E=[...Array(720)].map((_,i)=>e([X,Y,X+Math.cos(i*Math.PI/720),Y+Math.sin(i*Math.PI/720)])),n=E.filter((v,i)=>v<1&&v<=E[(i+719)%720]&&v<E[(i+1)%720]).length;
 console.log(f.n,f.ax.length,'gefunden',n);if(!f.nz&&n!==f.ax.length)no(f.n,'Anzahl')}
const ev=t=>t.replace(/−/g,'-').replace(/·/g,'*').replace(/:/g,'/');const c={};
for(let r=0;r<20000;r++){const K=M.runde(M.TAG,r%2?['x7.8','d8.7','p47.8','gv.000001011001','a5','quatsch','1.2']:[],5);if(K.length!==24)no('Länge',K.length);
 const w=[7,15,23].map(i=>K[i][0]);if(w.some(x=>!'gab'.includes(x)))no('Platz',K);
 for(const k of K){c[k[0]]=(c[k[0]]||0)+1;const s=M.step(k);if(!s){no('leer',k);continue}
  if(s[0]==='num'){const t=s[1].match(/rech">(.*)<\/span>$/)[1].replace(/<span class="lk".*?<\/span>/,s[2]),[l,q]=t.split('=');if(eval(ev(l))!==(q?+q:+s[2]))no(k,t);
   if((t.match(/\d+/g)||[]).some(x=>+x>100)||+s[2]>100||+s[2]<2)no('Bereich',k,s[2]);
   for(const g of s[3].match(/\d[\d ·+−:]*= \d+/g)||[]){const[a,b]=g.split('=');if(eval(ev(a))!==+b)no('Weg',k,g)}}}}
for(const[, ,q]of M.FREI)if(M.runde(q,[],5).length!==Object.values(q).reduce((a,b)=>a+b))no('frei');
for(const k of['x7.8','x9.6','x4.7','p47.8','p47.38','p60.7','m53.8','m53.28','m80.7','m100.36'])console.log(k,M.step(k)[3]);console.log(c,'Fehler:',bad);process.exit(bad?1:0)
