// Mathe · Klasse 7 (Kurs mit Themen, Klassenarbeits-Vorbereitung, Übungsaufgaben im Buch) → window.MA
// Quelle: Aufschrieb „Mathe Klasse 7“ (I Terme, II Lineare Funktionen, III Geometrische Figuren konstruieren).
// Ausnahme: Zur Antiproportionalität steht im Aufschrieb nur die Überschrift – Merk-Karte dazu selbst geschrieben (Schulbuch-Standard).
// Die Rechenaufgaben sind selbst erstellt (nicht aus dem Buch).
//
// 📖 BUCHAUFGABEN fest einpflegen: beim Thema  buch:[['24','3 a–d'],['25','7']]  = [Seite, Nummer].
//    Der Haken hängt an Seite + Nummer → bestehende Einträge nicht umschreiben (Reihenfolge egal).
//
// Schritte: ['card', Symbol, Titel, HTML] · ['mc', Frage, richtig, falsch…, {w:Erklärung}] · ['tf', Aussage, true/false, {w}]
//           ['order', Frage, [Reihenfolge]]
//           ['num', Frage, 'Lösung', Erklärung]  → Zahl mit Rechen-Tastatur (Minus, Komma, Bruch a/b; gleicher Wert zählt)
//           ['term', Frage, 'Lösung', Erklärung] → vereinfachter Term mit x (Reihenfolge der Summanden egal)
//           ['pkt', Frage, [[x,y]…], Bild-Optionen für G(), Erklärung] → Punkt im Koordinatensystem antippen (jeder Punkt der Liste zählt)
// Themen-Reihenfolge und Schritt-Reihenfolge nie ändern, Neues nur hinten anhängen (Fortschritt!), Platz in der Anzeige mit n.
(()=>{
const U=26;
// Koordinatensystem: x,y = [von,bis] · l = Geraden [m,c,Name] · f = Streckenzüge [[x,y]…] · v = senkrechte Gerade · k = Kurve y = k : x · p = Punkte [x,y,Name]
function G(o){const[x0,x1]=o.x||[-1,6],[y0,y1]=o.y||[-1,6],X=x=>(x-x0+.5)*U,Y=y=>(y1-y+.5)*U,W=(x1-x0+1)*U,H=(y1-y0+1)*U;let s='';
  for(let x=x0;x<=x1;x++)s+=`<line class="gr" x1="${X(x)}" y1="0" x2="${X(x)}" y2="${H}"/>`;
  for(let y=y0;y<=y1;y++)s+=`<line class="gr" x1="0" y1="${Y(y)}" x2="${W}" y2="${Y(y)}"/>`;
  s+=`<path class="ax" d="M0 ${Y(0)}H${W-3}m-7 -4l7 4l-7 4M${X(0)} ${H}V3m-4 7l4 -7l4 7"/>`;
  for(let x=x0;x<=x1;x++)if(x)s+=`<text x="${X(x)}" y="${Y(0)+12}">${x<0?'−'+-x:x}</text>`;
  for(let y=y0;y<=y1;y++)if(y)s+=`<text x="${X(0)-8}" y="${Y(y)+4}">${y<0?'−'+-y:y}</text>`;
  s+=`<text class="nm" x="${W-6}" y="${Y(0)-7}">x</text><text class="nm" x="${X(0)+10}" y="11">y</text>`;
  const a=x0-.5,b=x1+.5,lo=y0-.5,hi=y1+.5,cl=(m,c)=>{let p=a,q=b;if(m){const r=[(lo-c)/m,(hi-c)/m].sort((u,v)=>u-v);p=Math.max(p,r[0]);q=Math.min(q,r[1])}return[p,q]};
  (o.l||[]).forEach(([m,c,n],i)=>{const[p,q]=cl(m,c);s+=`<line class="g${i}" x1="${X(p)}" y1="${Y(m*p+c)}" x2="${X(q)}" y2="${Y(m*q+c)}"/>`;if(n)s+=`<text class="nm n${i}" x="${X(q)+14}" y="${Y(m*q+c)+18}">${n}</text>`});
  if(o.v!=null)s+=`<line class="g0" x1="${X(o.v)}" y1="0" x2="${X(o.v)}" y2="${H}"/>`;
  if(o.k){let d='';for(let x=o.k/hi;x<=b;x+=.1)d+=(d?'L':'M')+X(x).toFixed(1)+' '+Y(o.k/x).toFixed(1);s+=`<path class="g0" d="${d}"/>`}
  (o.f||[]).forEach(f=>s+=`<path class="g0" d="M${f.map(p=>X(p[0])+' '+Y(p[1])).join('L')}"/>`);
  (o.p||[]).forEach(([x,y,n,un])=>s+=`<circle class="pt" cx="${X(x)}" cy="${Y(y)}" r="4.5"/>${n?`<text class="nm" x="${X(x)+(un?26:11)}" y="${Y(y)+(un?15:-7)}">${n}</text>`:''}`);
  return `<svg class="kos" viewBox="0 0 ${W} ${H}" role="img" aria-label="Koordinatensystem">${s}<g class="tap"></g></svg>`}
// Lage im Bild → Gitterpunkt und zurück (für 'pkt')
G.at=(o,fx,fy)=>{const[x0,x1]=o.x||[-1,6],[y0,y1]=o.y||[-1,6],c=(v,a,b)=>Math.min(b,Math.max(a,v));return[c(Math.round(fx*(x1-x0+1)-.5)+x0,x0,x1),c(y1-Math.round(fy*(y1-y0+1)-.5),y0,y1)]};
G.dot=(o,x,y,c)=>`<circle class="${c}" cx="${(x-(o.x||[-1])[0]+.5)*U}" cy="${((o.y||[0,6])[1]-y+.5)*U}" r="7"/>`;
const B=(a,b)=>`<span class="fr"><i>${a}</i><i>${b}</i></span>`,R=s=>`<span class="rech">${s}</span>`,be=s=>'Berechne:'+R(s),ve=s=>'Vereinfache:'+R(s);
const fig=(s,l)=>`<svg class="fig" viewBox="0 0 260 150" role="img" aria-label="${l}">${s}</svg>`;
const tab=(x,y)=>`<table class="btab"><tr><th>x</th>${x.map(v=>`<td>${v}</td>`).join('')}</tr><tr><th>y</th>${y.map(v=>`<td>${v}</td>`).join('')}</tr></table>`;
const merk=s=>`<p class="merk">⭐ ${s}</p>`;
const KREIS=fig('<circle class="ort" cx="130" cy="75" r="60"/><circle class="pt" cx="130" cy="75" r="4"/><line class="hl" x1="130" y1="75" x2="182" y2="45"/><text x="118" y="92">P</text>','Kreis um den Punkt P');
const PAAR=fig('<line class="ort" x1="15" y1="35" x2="245" y2="35"/><line class="ln" x1="15" y1="75" x2="245" y2="75"/><line class="ort" x1="15" y1="115" x2="245" y2="115"/><path class="hl" d="M90 35V115"/><text x="236" y="69">g</text>','Zwei Parallelen zur Geraden g');
const MPAR=fig('<line class="ln" x1="15" y1="30" x2="245" y2="30"/><line class="ort" x1="15" y1="75" x2="245" y2="75"/><line class="ln" x1="15" y1="120" x2="245" y2="120"/><path class="hl" d="M90 30V120"/><text x="236" y="24">g</text><text x="236" y="114">h</text>','Mittelparallele zwischen g und h');
const MSEN=fig('<line class="ln" x1="50" y1="80" x2="210" y2="80"/><line class="ort" x1="130" y1="8" x2="130" y2="142"/><path class="hl" d="M50 80L130 28L210 80"/><circle class="pt" cx="50" cy="80" r="4"/><circle class="pt" cx="210" cy="80" r="4"/><path class="rw" d="M130 66h14v14"/><text x="40" y="99">A</text><text x="218" y="99">B</text><text x="152" y="138">m<tspan dy="4" font-size="9">AB</tspan></text>','Mittelsenkrechte der Strecke AB');
const WINK=fig('<path class="ln" d="M225 138H35L190 12"/><line class="ort" x1="35" y1="138" x2="232" y2="67.8"/><path class="rw" d="M80 138A45 45 0 0 0 69.9 109.6"/><text x="106" y="132">½ α</text><text x="109" y="105">½ α</text><text x="238" y="58">w<tspan dy="4" font-size="9">α</tspan></text>','Winkelhalbierende des Winkels Alpha');

const arc=(x,y,r,a,b)=>{const f=w=>(x+r*Math.cos(w*Math.PI/180)).toFixed(1)+' '+(y-r*Math.sin(w*Math.PI/180)).toFixed(1);return `<path class="rw" d="M${f(a)}A${r} ${r} 0 0 0 ${f(b)}"/>`};
const ABST=fig('<line class="ln" x1="15" y1="120" x2="245" y2="120"/><path class="hl" d="M130 30L200 120"/><line class="ort" x1="130" y1="30" x2="130" y2="120"/><circle class="pt" cx="130" cy="30" r="4"/><path class="rw" d="M130 106h14v14"/><text x="118" y="28">P</text><text x="236" y="113">g</text><text x="116" y="82">d</text>','Abstand des Punktes P von der Geraden g');
const KMS=fig('<line class="ln" x1="70" y1="80" x2="190" y2="80"/>'+arc(70,80,75,-52,52)+arc(190,80,75,128,232)+'<line class="ort" x1="130" y1="8" x2="130" y2="146"/><circle class="pt" cx="70" cy="80" r="4"/><circle class="pt" cx="190" cy="80" r="4"/><circle class="pt" cx="130" cy="35" r="3.5"/><circle class="pt" cx="130" cy="125" r="3.5"/><text x="60" y="98">A</text><text x="200" y="98">B</text>','Konstruktion der Mittelsenkrechten');
const KWH=fig('<path class="ln" d="M225 138H35L190 12"/>'+arc(35,138,70,-4,44)+arc(105,138,60,25,62)+arc(89.3,93.8,60,-22,15)+'<line class="ort" x1="35" y1="138" x2="232" y2="67.8"/><circle class="pt" cx="35" cy="138" r="3.5"/><circle class="pt" cx="105" cy="138" r="3.5"/><circle class="pt" cx="89.3" cy="93.8" r="3.5"/><circle class="pt" cx="149.2" cy="97.4" r="3.5"/><text x="22" y="136">S</text><text x="112" y="131">P</text><text x="82" y="86">Q</text>','Konstruktion der Winkelhalbierenden');

window.MA={id:'mat7',fach:'mat7',name:'Mathe',title:'Mathe · Klasse 7',min:'ca. 5 Minuten',G,
 // 📝 Fertige Klassenarbeiten (vom Vorbereitungsblatt): ids = Themen, tr = Training im Buch (nach den Themen, je 4 pro Tag), te = Test für den Tag davor.
 //    Kein Datum im Repo – das wird auf dem Gerät gewählt. id nie ändern.
 ka:[{id:'ka2',name:'2. Klassenarbeit',sub:'Lineare Funktionen und Geometrie',ids:[7,8,9,10,11,12,13,14,15,16,17],
  tr:[1,2,3,4,5,6,7,8,9,10,11,12,13].map(n=>['80–81',''+n]),te:[['83','Runde 1'],['83','Runde 2']],pack:'Bleistift (HB oder 2B), Geodreieck und Zirkel'}],
 gr:['I · Terme','II · Lineare Funktionen','III · Geometrische Figuren konstruieren'],
 lessons:[
 // ================= I Zahlterme – Terme mit einer Variablen =================
 {g:0,t:'Mit rationalen Zahlen rechnen',ic:'➗',buch:[],steps:[
  ['card','➗','Rationale Zahlen',`<p><b>Rationale Zahlen</b> sind Zahlen, die man als <mark>Bruch</mark> schreiben kann.</p><p>Zum Beispiel: 3 = ${B(3,1)} &nbsp; 0,5 = ${B(1,2)} &nbsp; −4 = ${B('−4',1)}</p><table class="btab"><tr><td>a + b</td><td><b>Summe</b></td></tr><tr><td>a − b</td><td><b>Differenz</b></td></tr><tr><td>a · b</td><td><b>Produkt</b></td></tr><tr><td>a : b</td><td><b>Quotient</b></td></tr></table><p>Das Ergebnis ist immer wieder eine rationale Zahl.</p>${merk('Die Division a : b ist nur für <mark>b ≠ 0</mark> möglich.')}`],
  ['mc','Was sind rationale Zahlen?','Zahlen, die man als Bruch schreiben kann','nur Zahlen mit einem Komma','nur positive Zahlen','nur ganze Zahlen'],
  ['tf','−4 ist eine rationale Zahl.',true,{w:`−4 = ${B('−4',1)}`}],
  ['mc','Wie heißt a : b?','Quotient','Produkt','Differenz','Summe'],
  ['mc','Wie heißt a − b?','Differenz','Summe','Quotient','Produkt'],
  ['tf','Man kann jede rationale Zahl durch 0 teilen.',false,{w:'Die Division a : b ist nur für b ≠ 0 möglich.'}],
  ['num',be('5 − 8'),'-3','Von 5 aus 8 Schritte nach links: −3'],
  ['num',be('(−4) · (−6)'),'24','Minus mal minus ergibt plus.'],
  ['num',be('−18 : 3'),'-6','Verschiedene Vorzeichen: Das Ergebnis ist negativ.'],
  ['num',be('−2,5 + 1'),'-1,5','Von −2,5 aus 1 nach rechts: −1,5'],
  ['num',be(`${B(1,2)} + ${B(1,4)}`),'3/4',`Gleicher Nenner: ${B(2,4)} + ${B(1,4)} = ${B(3,4)}`],
  ['num',be(`${B(2,3)} · ${B(3,4)}`),'1/2',`Zähler mal Zähler, Nenner mal Nenner: ${B(6,12)} = ${B(1,2)}`]]},
 {g:0,t:'Rechenregeln',ic:'🔢',buch:[],steps:[
  ['card','🔢','Reihenfolge beim Rechnen',`<p>So berechnest du einen <b>Term</b>:</p><ol><li><b>Klammern</b> werden zuerst berechnet.</li><li><b>Potenzrechnungen</b> vor Punktrechnungen.</li><li><b>Punktrechnungen</b> (· und :) vor Strichrechnungen.</li><li><b>Strichrechnungen</b> (+ und −)</li></ol>${merk('Kommen <b>nur</b> Strichrechnungen oder <b>nur</b> Punktrechnungen vor, rechnest du <mark>von links nach rechts</mark>.')}`],
  ['order','Was kommt zuerst? Tippe in der richtigen Reihenfolge an.',['Klammern','Potenzrechnungen','Punktrechnungen','Strichrechnungen']],
  ['mc',`Was rechnest du zuerst?${R('7 + 2 · (9 − 4)')}`,'9 − 4','7 + 2','2 · 9','7 + 9',{w:'Klammern werden zuerst berechnet.'}],
  ['num',be('3 + 4 · 5'),'23','Punkt vor Strich: 3 + 20'],
  ['num',be('(3 + 4) · 5'),'35','Klammer zuerst: 7 · 5'],
  ['num',be('2 · 3²'),'18','Potenz zuerst: 2 · 9'],
  ['num',be('24 : 4 · 2'),'12','Nur Punktrechnungen, also von links nach rechts: 6 · 2'],
  ['tf','Bei 12 − 5 + 3 rechnet man zuerst 5 + 3.',false,{w:'Nur Strichrechnungen, also von links nach rechts: 7 + 3 = 10'}],
  ['num',be('20 − (2 + 3) · 2'),'10','Klammer: 5, dann Punkt: 10, dann Strich: 20 − 10'],
  ['num',be('5 − 2³'),'-3','Potenz zuerst: 5 − 8']]},
 {g:0,t:'Regeln zum geschickten Rechnen',ic:'💡',buch:[],steps:[
  ['card','💡','Rechengesetze',`<p>Für alle rationalen Zahlen a, b und c gilt:</p><div class="fam f2"><b>Kommutativgesetze (KG)</b>a + b = b + a<br>a · b = b · a</div><div class="fam f2"><b>Assoziativgesetze (AG)</b>a + (b + c) = (a + b) + c<br>a · (b · c) = (a · b) · c</div><div class="fam f2"><b>Distributivgesetz (DG)</b>a · (b + c) = a · b + a · c</div><p>Damit kannst du <b>geschickt</b> rechnen:<br>4 · 17 · 25 = 4 · 25 · 17 = 100 · 17 = 1700</p>`],
  ['mc',`Welches Gesetz ist das?${R('a + b = b + a')}`,'Kommutativgesetz','Assoziativgesetz','Distributivgesetz'],
  ['mc',`Welches Gesetz ist das?${R('17 · (5 · 2) = (17 · 5) · 2')}`,'Assoziativgesetz','Kommutativgesetz','Distributivgesetz',{w:'Nur die Klammern sind anders gesetzt.'}],
  ['mc',`Welches Gesetz ist das?${R('4 · (10 + 3) = 4 · 10 + 4 · 3')}`,'Distributivgesetz','Assoziativgesetz','Kommutativgesetz'],
  ['tf','Es gilt immer: a − b = b − a',false,{w:'Zum Beispiel 5 − 3 = 2, aber 3 − 5 = −2. Das Kommutativgesetz gilt für + und ·'}],
  ['num','Rechne geschickt:'+R('37 + 58 + 63'),'158','37 + 63 = 100, dann + 58'],
  ['num','Rechne geschickt:'+R('2,5 · 9 · 4'),'90','2,5 · 4 = 10, dann · 9'],
  ['num','Rechne geschickt:'+R('7 · 13 + 7 · 7'),'140','Distributivgesetz: 7 · (13 + 7) = 7 · 20'],
  ['num','Rechne geschickt:'+R('8 · 99'),'792','8 · (100 − 1) = 800 − 8']]},
 {g:0,t:'Terme mit einer Variablen',ic:'🔤',buch:[],steps:[
  ['card','🔤','Term mit Variable',`<p>Ein Ausdruck wie <b>2 · x</b>, <b>3 · x + 5</b> oder <b>2 · x + 4 + x</b> heißt <mark>Term mit Variable</mark>.</p><p>Wenn man für die Variable eine Zahl einsetzt, kann man den <mark>Wert des Terms</mark> berechnen.</p><p>Beispiel: 3 · x + 5 für x = 2<br>3 · <b>2</b> + 5 = 6 + 5 = <b>11</b></p><p class="hint">Negative Zahlen beim Einsetzen in Klammern schreiben: 3 · (−2)</p>`],
  ['mc','Was ist ein Term mit Variable?','3 · x + 5','3 · 7 + 5','(4 + 2) : 3','12'],
  ['num',`Berechne den Wert des Terms für x = 4:${R('3 · x + 5')}`,'17','3 · 4 + 5 = 12 + 5'],
  ['num',`Berechne den Wert des Terms für x = 4:${R('10 − 3 · x')}`,'-2','10 − 3 · 4 = 10 − 12'],
  ['num',`Berechne den Wert des Terms für x = −2:${R('2 · x + 4 + x')}`,'-2','2 · (−2) + 4 + (−2) = −4 + 4 − 2'],
  ['num',`Berechne den Wert des Terms für x = 4,5:${R('2 · x')}`,'9','2 · 4,5 = 9'],
  ['mc','Welcher Term passt?<br><small>„Das 3-Fache einer Zahl, vermehrt um 5“</small>','3 · x + 5','3 · (x + 5)','5 · x + 3','x + 3 + 5'],
  ['mc','Welcher Term passt?<br><small>„Die Hälfte einer Zahl, vermindert um 2“</small>','x : 2 − 2','2 − x : 2','(x − 2) : 2','2 · x − 2'],
  ['mc','Eine Taxifahrt kostet 4 € Grundpreis und 2 € für jeden Kilometer. Welcher Term gibt den Preis für x Kilometer an?','2 · x + 4','4 · x + 2','(2 + 4) · x','2 + 4 + x',{w:'x Kilometer kosten 2 · x Euro, dazu kommen einmal 4 €.'}]]},
 {g:0,t:'Terme umformen',ic:'🔄',buch:[],steps:[
  ['card','🔄','Umformen und vereinfachen',`<p>Einen Term kann man mit den üblichen Rechengesetzen <b>umformen</b> bzw. <b>vereinfachen</b>.</p><p>Beispiel: 2x + 4 + x = 2x + x + 4 = <b>3x + 4</b></p>${merk('Zwei Terme heißen <mark>gleichwertig</mark> oder <mark>äquivalent</mark>, wenn man bei <b>jedem</b> Einsetzen von Zahlen in beide Terme denselben Wert erhält.')}<p>Beim Umformen erhält man einen gleichwertigen Term.</p>`],
  ['mc','Wann sind zwei Terme gleichwertig (äquivalent)?','wenn man bei jedem Einsetzen in beide Terme denselben Wert erhält','wenn sie gleich lang sind','wenn beide ein x haben','wenn man bei einer einzigen Zahl denselben Wert erhält'],
  ['term',ve('5x − 2x'),'3x','5x minus 2x sind 3x.'],
  ['term',ve('7x + 3 − 4x + 2'),'3x+5','Ordnen: 7x − 4x + 3 + 2'],
  ['term',ve('4 − x + 6x'),'5x+4','−x + 6x = 5x, die 4 bleibt.'],
  ['term',ve('−3x + 8 + x − 10'),'-2x-2','Ordnen: −3x + x + 8 − 10'],
  ['tf','3x + 4 und 7x sind gleichwertig.',false,{w:'Für x = 2: 3 · 2 + 4 = 10, aber 7 · 2 = 14. Zahlen mit x und ohne x darf man nicht zusammenfassen.'}],
  ['tf','x + x und 2 · x sind gleichwertig.',true],
  ['mc',`Welcher Term ist gleichwertig?${R('6x + 2')}`,'2 + 6x','8x','2x + 6','6 · (x + 2)']]},
 {g:0,t:'Vereinfachen von Produkten',ic:'✖️',buch:[],steps:[
  ['card','✖️','Produkte vereinfachen',`<p>Ein Produkt von Zahlen und einer Variablen vereinfachst du so:</p>${merk('<mark>Zahlen multiplizieren</mark>, Variable <mark>beibehalten</mark>.')}<p>Beispiel:</p><p>(${B(4,3)}x) · 6 = 6 · (${B(4,3)}x) = (6 · ${B(4,3)}) · x = <b>8x</b></p>`],
  ['term',ve('3 · 5x'),'15x','3 · 5 = 15, das x bleibt.'],
  ['term',ve('4x · 7'),'28x','4 · 7 = 28, das x bleibt.'],
  ['term',ve('−2 · 6x'),'-12x','−2 · 6 = −12'],
  ['term',ve('0,5x · 6'),'3x','0,5 · 6 = 3'],
  ['term',ve(`8 · ${B(1,2)}x`),'4x',`8 · ${B(1,2)} = 4`],
  ['term',ve(`(${B(2,3)}x) · 9`),'6x',`${B(2,3)} · 9 = ${B(18,3)} = 6`],
  ['mc',ve('−3x · (−5)'),'15x','−15x','−8x','15',{w:'(−3) · (−5) = 15, das x bleibt.'}],
  ['tf','4 · 3x = 12x',true],
  ['tf','4 · 3x = 7x',false,{w:'Hier wird malgenommen: 4 · 3 = 12, also 12x.'}]]},
 {g:0,t:'Distributivgesetz',ic:'↔️',buch:[],steps:[
  ['card','↔️','Ausmultiplizieren und Ausklammern',`<p>Das <b>Distributivgesetz</b> geht in beide Richtungen:</p><p class="dg"><span>4 · (3x − 5)</span><span>=</span><span>12x − 20</span></p><div class="fam f2"><b>→ Ausmultiplizieren</b>Jeden Teil in der Klammer malnehmen: 4 · 3x − 4 · 5</div><div class="fam f2"><b>← Ausklammern</b>Den gemeinsamen Faktor vor die Klammer schreiben: 12x − 20 = 4 · 3x − 4 · 5</div>`],
  ['mc',`Wie heißt diese Umformung?${R('4 · (3x − 5) → 12x − 20')}`,'Ausmultiplizieren','Ausklammern','Einsetzen'],
  ['term','Multipliziere aus:'+R('3 · (2x + 4)'),'6x+12','3 · 2x + 3 · 4'],
  ['term','Multipliziere aus:'+R('5 · (x − 3)'),'5x-15','5 · x − 5 · 3'],
  ['term','Multipliziere aus:'+R('−2 · (3x − 4)'),'-6x+8','−2 · 3x = −6x und −2 · (−4) = +8'],
  ['mc','Klammere aus:'+R('6x + 15'),'3 · (2x + 5)','3 · (2x + 15)','6 · (x + 15)','3 · (3x + 5)',{w:'Gemeinsamer Faktor 3: 3 · 2x + 3 · 5'}],
  ['mc','Klammere aus:'+R('8x − 12'),'4 · (2x − 3)','4 · (2x − 12)','8 · (x − 12)','4 · (4x − 3)',{w:'Gemeinsamer Faktor 4: 4 · 2x − 4 · 3'}],
  ['num','Welche Zahl gehört vor die Klammer?'+R('10x + 25 = ☐ · (2x + 5)'),'5','5 · 2x = 10x und 5 · 5 = 25'],
  ['term',ve('2 · (x + 3) + 4x'),'6x+6','Erst ausmultiplizieren: 2x + 6 + 4x']]},
 // ================= II Lineare Funktionen =================
 {g:1,t:'Graphen im Koordinatensystem',ic:'📈',buch:[['62','4 a, b'],['65','8 a, b, c']],steps:[
  ['card','📈','Punkte und Graphen',`<p>Den Zusammenhang zwischen zwei Größen x und y kann man mit einem <b>Graphen</b> im Koordinatensystem veranschaulichen.</p>${tab([1,2,4],[2,3,5])}<p>Jedem <b>Wertepaar</b> aus der Wertetabelle entspricht ein Punkt <mark>P(x |⁠ y)</mark>.</p>${G({p:[[1,2,''],[2,3,'P(2|3)',1],[4,5,'']],l:[[1,1]]})}<p class="hint">Zuerst nach rechts (x), dann nach oben (y). Beim Zeichnen: sinnvolle Einheiten auf den Achsen wählen, sauber und exakt zeichnen!</p>`],
  ['pkt','Tippe auf den Punkt P(4 |⁠ 1).',[[4,1]],{},'x = 4 nach rechts, y = 1 nach oben'],
  ['pkt','Tippe auf den Punkt Q(−2 |⁠ 3).',[[-2,3]],{x:[-4,4],y:[-3,4]},'−2 heißt 2 nach links, dann 3 nach oben'],
  ['mc',`Welche Koordinaten hat P?${G({p:[[5,2,'P']]})}`,'P(5 |⁠ 2)','P(2 |⁠ 5)','P(5 |⁠ 5)','P(2 |⁠ 2)',{w:'Zuerst kommt der x-Wert, dann der y-Wert.'}],
  ['tf','P(2 |⁠ 5) und Q(5 |⁠ 2) sind derselbe Punkt.',false,{w:'Die Reihenfolge zählt: zuerst x, dann y.'}],
  ['num',`Lies ab: Welcher y-Wert gehört zu x = 3?${G({f:[[[0,1],[2,2],[3,5],[6,5]]]})}`,'5','Bei x = 3 nach oben bis zum Graphen, dann nach links zur y-Achse.'],
  ['num',`Lies ab: Welcher x-Wert gehört zu y = 4?${G({f:[[[0,0],[2,4],[6,6]]]})}`,'2','Bei y = 4 nach rechts bis zum Graphen, dann nach unten zur x-Achse.'],
  ['mc',`Welcher Punkt gehört zu dieser Wertetabelle?${tab([0,1,3],[2,4,1])}`,'(3 |⁠ 1)','(1 |⁠ 3)','(2 |⁠ 0)','(4 |⁠ 1)'],
  ['mc',`Eine Gruppe wandert: x = Zeit in Stunden, y = Weg in Kilometern. Was passiert zwischen x = 2 und x = 3?${G({f:[[[0,0],[2,4],[3,4],[5,6]]]})}`,'Die Gruppe macht Pause.','Die Gruppe geht zurück.','Die Gruppe geht am schnellsten.','Die Gruppe geht bergauf.',{w:'Der Weg bleibt bei 4 km, also bewegt sie sich nicht.'}],
  ['num',`x = Zeit in Stunden, y = Weg in Kilometern. Wie viele Kilometer ist die Gruppe nach 5 Stunden gewandert?${G({f:[[[0,0],[2,4],[3,4],[5,6]]]})}`,'6','Bei x = 5 nach oben bis zum Graphen, dann nach links zur y-Achse.']]},
 {g:1,t:'Funktionen',ic:'🎯',buch:[['66','4'],['66','5'],['66','9']],steps:[
  ['card','🎯','Was ist eine Funktion?',`<p>Eine <b>Funktion</b> ist eine Zuordnung, bei der <mark>jedem x-Wert genau ein y-Wert</mark> zugeordnet werden kann.</p><div class="fam f2"><b>✅ Funktion</b>${tab([1,2,3],[4,4,6])}Jeder x-Wert hat genau einen y-Wert.</div><div class="fam f2"><b>❌ keine Funktion</b>${tab([1,1,2],[3,5,4])}Der x-Wert 1 hat zwei y-Werte: 3 und 5.</div>`],
  ['mc','Was ist eine Funktion?','Jedem x-Wert ist genau ein y-Wert zugeordnet.','Jedem x-Wert sind mindestens zwei y-Werte zugeordnet.','Jeder y-Wert kommt genau einmal vor.','Der Graph ist immer eine Gerade.'],
  ['tf',`Diese Tabelle gehört zu einer Funktion.${tab([2,2,3],[1,7,5])}`,false,{w:'Der x-Wert 2 hat zwei y-Werte: 1 und 7.'}],
  ['tf',`Diese Tabelle gehört zu einer Funktion.${tab([1,2,3],[5,5,5])}`,true,{w:'Jeder x-Wert hat genau einen y-Wert. Dass die y-Werte gleich sind, macht nichts.'}],
  ['tf',`Dieser Graph gehört zu einer Funktion.${G({f:[[[0,5],[3,1],[6,4]]]})}`,true,{w:'Über jedem x-Wert liegt genau ein Punkt.'}],
  ['tf',`Dieser Graph gehört zu einer Funktion.${G({f:[[[5,5],[1,3],[5,1]]]})}`,false,{w:'Zu x = 5 gehören zwei y-Werte: 1 und 5.'}],
  ['tf','Jeder Person wird ihr Geburtsdatum zugeordnet. Das ist eine Funktion.',true,{w:'Jede Person hat genau ein Geburtsdatum.'}],
  ['tf','Jedem Monat werden alle Kinder der Klasse zugeordnet, die in diesem Monat Geburtstag haben. Das ist immer eine Funktion.',false,{w:'In einem Monat können mehrere Kinder Geburtstag haben.'}],
  ['num','Eine Funktion ordnet jeder Zahl x die Zahl 2 · x + 1 zu. Welcher y-Wert gehört zu x = 5?','11','2 · 5 + 1 = 11']]},
 {g:1,t:'Funktionen der Form y = m · x',ic:'📐',buch:[['69','6'],['69','7'],['70','14'],['70','15']],steps:[
  ['card','📐','Gerade durch den Ursprung',`<p>Der Graph zur Funktion mit der Vorschrift <b>y = m · x</b> ist eine <mark>Gerade durch den Ursprung O(0 |⁠ 0)</mark> (Ursprungsgerade).</p><p>Die Zahl <b>m</b> heißt <mark>Steigung</mark> der Geraden.</p>${G({x:[-1,5],y:[-1,5],l:[[2,0,'g']],f:[[[0,0],[1,0],[1,2]]]})}<p>Vom Ursprung <b>1 nach rechts</b>, dann <b>m nach oben</b>. Hier ist m = 2.</p><p>Man schreibt kurz g: y = 2 · x und nennt dies <b>Gleichung</b> der Geraden g.</p><p class="hint">Ist m negativ, geht es nach unten.</p>`],
  ['num','Wie groß ist die Steigung m?'+R('y = 3 · x'),'3','Die Steigung ist die Zahl vor dem x.'],
  ['tf','Der Graph von y = 4 · x geht durch den Ursprung O(0 |⁠ 0).',true,{w:'Für x = 0 ist y = 4 · 0 = 0.'}],
  ['num',`Lies die Steigung m ab.${G({l:[[3,0]]})}`,'3','1 nach rechts, 3 nach oben'],
  ['num',`Lies die Steigung m ab.${G({x:[-4,4],y:[-4,4],l:[[-1,0]]})}`,'-1','1 nach rechts, 1 nach unten'],
  ['mc',`Welche Gleichung passt zur Geraden?${G({l:[[.5,0]]})}`,'y = 0,5 · x','y = 2 · x','y = −0,5 · x','y = 5 · x',{w:'2 nach rechts, 1 nach oben, also 1 nach rechts, 0,5 nach oben.'}],
  ['num','Berechne y für x = 4:'+R('y = 1,5 · x'),'6','1,5 · 4 = 6'],
  ['pkt',`Tippe auf den Punkt der Geraden mit x = 2.${R('y = 2 · x')}`,[[2,4]],{},'y = 2 · 2 = 4, also (2 |⁠ 4)'],
  ['mc','Welcher Punkt liegt auf der Geraden?'+R('y = 3 · x'),'(2 |⁠ 6)','(6 |⁠ 2)','(3 |⁠ 3)','(1 |⁠ 4)',{w:'3 · 2 = 6'}],
  ['num','Eine Gerade durch den Ursprung geht durch P(2 |⁠ 5). Wie groß ist m?','2,5','2 nach rechts, 5 nach oben, also m = 5 : 2']]},
 {g:1,t:'Lineare Funktionen',ic:'📏',buch:[['73','6'],['73','7'],['74','14'],['74','15']],steps:[
  ['card','📏','y = m · x + c',`<p>Eine <b>lineare Funktion</b> hat die Vorschrift <mark>y = m · x + c</mark>.</p><p>Ihr Graph ist eine Gerade mit der <b>Steigung m</b>, die durch den Punkt <b>P(0 |⁠ c)</b> geht.</p>${merk('<b>c</b> heißt <mark>y-Achsenabschnitt</mark>.')}${G({x:[-1,5],y:[-1,6],l:[[1,2]],p:[[0,2,'P(0|2)',1]]})}<p>Hier: y = 1 · x + 2, also m = 1 und c = 2.</p>`],
  ['num','Wie groß ist der y-Achsenabschnitt c?'+R('y = 2 · x − 3'),'-3','y = 2 · x + (−3), also c = −3'],
  ['num','Wie groß ist die Steigung m?'+R('y = −4 · x + 7'),'-4','Die Steigung ist die Zahl vor dem x.'],
  ['pkt','Tippe auf den Punkt, in dem die Gerade die y-Achse schneidet.'+R('y = 2 · x + 3'),[[0,3]],{},'c = 3, also P(0 |⁠ 3)'],
  ['pkt','Tippe auf den Punkt der Geraden mit x = 3.'+R('y = x + 2'),[[3,5]],{},'y = 3 + 2 = 5, also (3 |⁠ 5)'],
  ['mc',`Welche Gleichung passt zur Geraden?${G({l:[[2,1]]})}`,'y = 2 · x + 1','y = x + 2','y = 2 · x','y = −2 · x + 1',{w:'Die Gerade schneidet die y-Achse bei 1 (c = 1). 1 nach rechts, 2 nach oben (m = 2).'}],
  ['mc',`Welche Gleichung passt zur Geraden?${G({l:[[-1,5]]})}`,'y = −x + 5','y = x + 5','y = 5 · x − 1','y = −5 · x + 1',{w:'c = 5. 1 nach rechts, 1 nach unten: m = −1.'}],
  ['tf','y = 4 · x ist auch eine lineare Funktion.',true,{w:'Dann ist c = 0: y = 4 · x + 0'}],
  ['mc','Eine Kerze ist 12 cm hoch und wird jede Stunde 2 cm kürzer. Welche Vorschrift gibt die Höhe y nach x Stunden an?','y = −2 · x + 12','y = 12 · x − 2','y = 2 · x + 12','y = 2 · x − 12',{w:'Start bei 12 (c = 12), jede Stunde 2 weniger (m = −2).'}],
  ['num','Berechne y für x = 4:'+R('y = −2 · x + 12'),'4','−2 · 4 + 12 = −8 + 12']]},
 {g:1,t:'Proportionalität und Antiproportionalität',ic:'⚖️',buch:[['77','5'],['77','6'],['78','12']],steps:[
  ['card','↗️','Proportionalität',`<p>Die <b>Proportionalität</b> zweier Größen x und y erkennst du so:</p><ul><li>Dem 2-Fachen, 3-Fachen usw. jedes x-Wertes entspricht <mark>das 2-Fache, 3-Fache</mark> usw. des y-Wertes.</li><li>Vorschrift: <mark>y = m · x</mark></li><li>Der Graph ist eine <b>Gerade durch den Ursprung</b>.</li></ul><p>Beispiel: 1 Heft kostet 2 €</p>${tab([1,2,3],[2,4,6])}`],
  ['tf','Bei einer Proportionalität gehört zum 3-Fachen des x-Wertes das 3-Fache des y-Wertes.',true],
  ['num','3 Hefte kosten 4,50 €. Wie viel Euro kosten 5 Hefte?','7,5','1 Heft: 4,50 : 3 = 1,50 €, 5 Hefte: 5 · 1,50 €'],
  ['num',`Die Zuordnung ist proportional. Welcher Wert fehlt?${tab([2,4,6],[5,10,'?'])}`,'15','Zum 3-Fachen von 2 gehört das 3-Fache von 5.'],
  ['mc','Woran erkennst du den Graphen einer Proportionalität?','Er ist eine Gerade durch den Ursprung.','Er ist eine Gerade, die bei c = 3 startet.','Er ist ein Kreis.','Er ist eine gebogene Kurve.'],
  ['card','↘️','Antiproportionalität',`<p>Bei der <b>Antiproportionalität</b> ist es umgekehrt:</p><ul><li>Dem 2-Fachen, 3-Fachen usw. jedes x-Wertes entspricht <mark>die Hälfte, ein Drittel</mark> usw. des y-Wertes.</li><li>Das <b>Produkt x · y</b> ist immer gleich groß.</li><li>Der Graph ist <b>keine Gerade</b>, sondern eine gebogene Kurve: eine <mark>Hyperbel</mark>.</li></ul><p>Beispiel: 12 Kekse gerecht verteilt (x Kinder, y Kekse für jedes Kind)</p>${tab([2,3,4,6],[6,4,3,2])}<p>2 · 6 = 3 · 4 = 4 · 3 = 6 · 2 = <b>12</b></p><p>Vorschrift: y = ${B(12,"x")}</p>${G({x:[-1,7],y:[-1,7],k:12,p:[[2,6,''],[3,4,''],[4,3,''],[6,2,'']]})}`],
  ['tf','Bei einer Antiproportionalität gehört zum 2-Fachen des x-Wertes die Hälfte des y-Wertes.',true],
  ['num','4 Pumpen leeren ein Becken in 6 Stunden. Wie viele Stunden brauchen 3 gleich starke Pumpen?','8','4 · 6 = 24, dann 24 : 3 = 8. Weniger Pumpen brauchen länger.'],
  ['num',`Die Zuordnung ist antiproportional. Welcher Wert fehlt?${tab([2,4,5],[10,5,'?'])}`,'4','Das Produkt ist immer 20: 20 : 5 = 4'],
  ['mc',`Was ist das für eine Zuordnung?${tab([1,2,4],[8,4,2])}`,'antiproportional','proportional','keins von beiden',{w:'Das Produkt ist immer gleich: 1 · 8 = 2 · 4 = 4 · 2 = 8'}],
  ['mc',`Was ist das für eine Zuordnung?${tab([1,2,4],[3,6,12])}`,'proportional','antiproportional','keins von beiden',{w:'Es gilt immer y = 3 · x.'}],
  ['mc',`Was ist das für eine Zuordnung?${tab([1,2,4],[5,6,8])}`,'keins von beiden','proportional','antiproportional',{w:'Zum 2-Fachen von x gehört hier weder das 2-Fache noch die Hälfte von y.'}],
  ['mc','Je mehr Kinder sich eine Pizza gerecht teilen, desto kleiner ist das Stück für jedes Kind. Das ist …','antiproportional','proportional','keins von beiden',{w:'Doppelt so viele Kinder: halb so viel für jedes Kind.'}],
  ['mc',`Wie heißt das Schaubild dieser Funktion?${R(`y = ${B(12,'x')}`)}`,'Hyperbel','Ursprungsgerade','Parallele zur x-Achse','Kreis',{w:'Sie ist antiproportional: x · y = 12.'}]]},
 // ================= III Geometrische Figuren konstruieren =================
 {g:2,t:'Abstände von Punkten und Geraden',ic:'📍',buch:[['36','5'],['36','9']],steps:[
  ['card','⭕','Ortslinie Kreis',`${KREIS}<p>Alle Punkte, die von einem gegebenen <b>Punkt</b> einen vorgegebenen Abstand haben, liegen auf einem <mark>Kreis</mark> um den Mittelpunkt P.</p>`],
  ['mc','Alle Punkte, die von einem Punkt P genau 3 cm Abstand haben, liegen auf …','einem Kreis um P','einer Geraden durch P','einem Parallelenpaar','einer Mittelparallelen',{w:'Der Kreis hat den Mittelpunkt P und den Radius 3 cm.'}],
  ['pkt','Tippe auf einen Punkt, der von M genau 2 Einheiten Abstand hat.',[[5,3],[1,3],[3,5],[3,1]],{p:[[3,3,'M']]},'Diese Punkte liegen alle auf dem Kreis um M mit Radius 2.'],
  ['card','🟰','Parallelenpaar und Mittelparallele',`${PAAR}<p><b>Ortslinie Parallelenpaar:</b> Alle Punkte, die von einer gegebenen <b>Geraden g</b> einen vorgegebenen Abstand haben, liegen auf einem <mark>Paar von Parallelen</mark> zu g.</p>${MPAR}<p><b>Ortslinie Mittelparallele:</b> Alle Punkte, die von zwei gegebenen <b>parallelen Geraden g und h</b> den gleichen Abstand haben, liegen auf der <mark>Mittelparallelen</mark> von g und h.</p>`],
  ['mc',`Welche Ortslinie ist hier rot?${PAAR}`,'Parallelenpaar','Mittelparallele','Kreis','Mittelsenkrechte'],
  ['mc','Alle Punkte, die von einer Geraden g genau 2 cm Abstand haben, liegen auf …','einem Paar von Parallelen zu g','einem Kreis','nur einer Parallelen zu g','einer Senkrechten zu g',{w:'Auf jeder Seite von g liegt eine Parallele.'}],
  ['mc','Alle Punkte, die von zwei parallelen Geraden g und h den gleichen Abstand haben, liegen auf …','der Mittelparallelen von g und h','einem Kreis','einem Parallelenpaar','einer Senkrechten zu g'],
  ['num','Zwei parallele Geraden g und h haben 6 cm Abstand. Wie viele cm ist die Mittelparallele von g entfernt?','3','Sie liegt genau in der Mitte: 6 : 2'],
  ['mc','Ein Hund ist an einem Pflock angeleint, die Leine ist 5 m lang und straff gespannt. Auf welcher Ortslinie läuft er?','Kreis','Parallelenpaar','Mittelparallele',{w:'Er hat immer 5 m Abstand vom Pflock, also von einem Punkt.'}]]},
 {g:2,t:'Die Mittelsenkrechte',ic:'✂️',buch:[['39','6'],['40','16']],steps:[
  ['card','✂️','Die Mittelsenkrechte',`${MSEN}<p>Eine Gerade heißt <b>Mittelsenkrechte</b> m<sub>AB</sub> der Strecke AB, wenn sie durch den <mark>Mittelpunkt</mark> der Strecke geht und zu ihr <mark>senkrecht</mark> ist.</p><p><b>Ortslinie Mittelsenkrechte:</b> Alle Punkte, die von zwei gegebenen <b>Punkten A und B</b> den <mark>gleichen Abstand</mark> haben, liegen auf der Mittelsenkrechten m<sub>AB</sub>.</p>`],
  ['mc','Welche zwei Eigenschaften hat die Mittelsenkrechte der Strecke AB?','Sie geht durch den Mittelpunkt von AB und ist senkrecht zu AB.','Sie geht durch A und ist senkrecht zu AB.','Sie geht durch den Mittelpunkt von AB und ist parallel zu AB.','Sie geht durch A und B.'],
  ['num','Die Strecke AB ist 7 cm lang. Wie viele cm von A entfernt schneidet die Mittelsenkrechte die Strecke?','3,5','Im Mittelpunkt: 7 : 2'],
  ['pkt','Tippe auf den Mittelpunkt der Strecke AB.',[[3,2]],{f:[[[1,2],[5,2]]],p:[[1,2,'A'],[5,2,'B']]},'Von (3 |⁠ 2) sind es 2 Einheiten nach A und 2 Einheiten nach B.'],
  ['pkt','Tippe auf einen anderen Punkt, der von A und B gleich weit entfernt ist – nicht auf den Mittelpunkt.',[[3,-1],[3,0],[3,1],[3,3],[3,4],[3,5],[3,6]],{f:[[[1,2],[5,2]]],p:[[1,2,'A'],[5,2,'B']]},'Alle diese Punkte liegen auf der Mittelsenkrechten bei x = 3.'],
  ['tf','Ein Punkt liegt auf der Mittelsenkrechten von AB. Dann ist er von A und von B gleich weit entfernt.',true],
  ['tf','Die Mittelsenkrechte ist parallel zur Strecke AB.',false,{w:'Sie ist senkrecht zu ihr.'}],
  ['mc','Ein Brunnen soll von Haus A und Haus B gleich weit entfernt sein. Wo kann er stehen?','auf der Mittelsenkrechten der Strecke AB','auf einem Kreis um A','auf einer Parallelen zu AB','nur genau in der Mitte zwischen A und B',{w:'Jeder Punkt der Mittelsenkrechten ist von A und B gleich weit entfernt, nicht nur der Mittelpunkt.'}]]},
 {g:2,t:'Die Winkelhalbierende',ic:'🍕',buch:[['43','6'],['43','7'],['43','12']],steps:[
  ['card','🍕','Die Winkelhalbierende',`${WINK}<p>Eine Gerade heißt <b>Winkelhalbierende</b> w<sub>α</sub> des Winkels α, wenn sie den Winkel α <mark>halbiert</mark>.</p><p><b>Ortslinie Winkelhalbierende:</b> Alle Punkte, die von beiden <b>Schenkeln</b> eines gegebenen Winkels α den <mark>gleichen Abstand</mark> haben, liegen auf der Winkelhalbierenden w<sub>α</sub>.</p>`],
  ['mc','Was macht die Winkelhalbierende w<sub>α</sub>?','Sie halbiert den Winkel α.','Sie halbiert eine Strecke.','Sie ist senkrecht zu einem Schenkel.','Sie ist parallel zu einem Schenkel.'],
  ['num','Der Winkel α ist 70° groß. Wie viel Grad hat jeder Teil, wenn die Winkelhalbierende eingezeichnet ist?','35','70° : 2 = 35°'],
  ['num','Die Winkelhalbierende teilt α in zwei Winkel mit je 48°. Wie viel Grad hat α?','96','2 · 48° = 96°'],
  ['mc','Alle Punkte, die von beiden Schenkeln eines Winkels den gleichen Abstand haben, liegen auf …','der Winkelhalbierenden','der Mittelsenkrechten','der Mittelparallelen','einem Kreis'],
  ['mc','Gleicher Abstand von zwei <b>Punkten</b> A und B: Welche Ortslinie ist das?','Mittelsenkrechte','Winkelhalbierende','Mittelparallele','Parallelenpaar'],
  ['mc','Gleicher Abstand von zwei <b>parallelen Geraden</b>: Welche Ortslinie ist das?','Mittelparallele','Winkelhalbierende','Mittelsenkrechte','Kreis'],
  ['tf','Ein Punkt liegt auf der Winkelhalbierenden. Dann hat er von beiden Schenkeln den gleichen Abstand.',true]]},
 // ================= später dazu (Vorbereitungsblatt 2. Klassenarbeit); n = Platz in der Reihenfolge, buch:null = keine Buchaufgaben nötig =================
 {g:1,n:10.5,t:'Punktprobe und fehlende Koordinate',ic:'🔎',buch:[['73','11 b']],steps:[
  ['card','🔎','Punktprobe',`<p>Liegt ein Punkt P auf dem Schaubild einer Funktion? Das prüfst du <b>rechnerisch</b>:</p><ol><li>Den <mark>x-Wert von P</mark> für x einsetzen.</li><li>Prüfen, ob der gegebene <mark>y-Wert von P</mark> herauskommt.</li></ol><p>Beispiel: y = 3 · x + 1</p><div class="fam f2"><b>P(2 |⁠ 7)</b>3 · 2 + 1 = 7 ✅ P liegt auf der Geraden.</div><div class="fam f2"><b>Q(1 |⁠ 5)</b>3 · 1 + 1 = 4, nicht 5 ❌ Q liegt nicht auf der Geraden.</div>`],
  ['tf','P(3 |⁠ 7) liegt auf der Geraden y = 2 · x + 1.',true,{w:'2 · 3 + 1 = 7'}],
  ['tf','P(2 |⁠ 5) liegt auf der Geraden y = 4 · x − 2.',false,{w:'4 · 2 − 2 = 6, nicht 5'}],
  ['tf','P(−2 |⁠ 5) liegt auf der Geraden y = −x + 3.',true,{w:'−(−2) + 3 = 2 + 3 = 5'}],
  ['mc','Welcher Punkt liegt auf der Geraden?'+R('y = −2 · x + 6'),'(1 |⁠ 4)','(4 |⁠ 1)','(2 |⁠ 4)','(0 |⁠ 3)',{w:'−2 · 1 + 6 = 4'}],
  ['card','❓','Fehlende Koordinate',`<p>Der Punkt soll auf der Geraden <b>y = 2 · x + 1</b> liegen. Eine Koordinate fehlt.</p><div class="fam f2"><b>y fehlt: P(3 |⁠ ?)</b>x einsetzen: 2 · 3 + 1 = <b>7</b></div><div class="fam f2"><b>x fehlt: P(? |⁠ 9)</b>Rückwärts rechnen: 2 · x + 1 = 9<br>9 − 1 = 8, dann 8 : 2 = <b>4</b></div>`],
  ['num','P(5 |⁠ ☐) soll auf der Geraden liegen. Welche Zahl fehlt?'+R('y = 2 · x − 3'),'7','2 · 5 − 3 = 7'],
  ['num','P(−3 |⁠ ☐) soll auf der Geraden liegen. Welche Zahl fehlt?'+R('y = −2 · x + 1'),'7','−2 · (−3) + 1 = 6 + 1'],
  ['num','P(☐ |⁠ 11) soll auf der Geraden liegen. Welche Zahl fehlt?'+R('y = 3 · x + 2'),'3','Rückwärts: 11 − 2 = 9, dann 9 : 3 = 3'],
  ['num','P(☐ |⁠ 0) soll auf der Geraden liegen. Welche Zahl fehlt?'+R('y = 2 · x − 8'),'4','Rückwärts: 0 + 8 = 8, dann 8 : 2 = 4']]},
 {g:1,n:10.3,t:'Steigungsdreieck und Geraden zeichnen',ic:'⛰️',buch:null,steps:[
  ['card','⛰️','Das Steigungsdreieck',`<p>Steigung m bedeutet: <mark>1 nach rechts, m nach oben oder unten</mark>.</p><p>Bei einem Bruch: Nenner nach rechts, Zähler nach oben oder unten. m = ${B(3,4)} heißt <b>4 nach rechts und 3 nach oben</b>.</p>${G({l:[[.75,0]],f:[[[0,0],[4,0],[4,3]]]})}<div class="fam f2"><b>m positiv</b>Die Gerade steigt.</div><div class="fam f2"><b>m negativ</b>Die Gerade fällt.</div><div class="fam f2"><b>m = 0</b>Die Gerade ist parallel zur x-Achse.</div>`],
  ['mc',`Was bedeutet diese Steigung?${R(`m = ${B(2,3)}`)}`,'3 nach rechts, 2 nach oben','2 nach rechts, 3 nach oben','3 nach rechts, 2 nach unten','2 nach rechts, 3 nach unten',{w:'Nenner nach rechts, Zähler nach oben.'}],
  ['mc',`Was bedeutet diese Steigung?${R(`m = −${B(1,4)}`)}`,'4 nach rechts, 1 nach unten','4 nach rechts, 1 nach oben','1 nach rechts, 4 nach unten','1 nach rechts, 4 nach oben',{w:'Negative Steigung: Es geht nach unten.'}],
  ['mc','Wie verläuft diese Gerade?'+R('y = −3 · x + 2'),'Sie fällt.','Sie steigt.','Sie ist parallel zur x-Achse.',{w:'m = −3 ist negativ.'}],
  ['mc','Wie verläuft diese Gerade?'+R('y = 5'),'Sie ist parallel zur x-Achse.','Sie steigt.','Sie fällt.','Sie geht durch den Ursprung.',{w:'y = 0 · x + 5, also m = 0.'}],
  ['num',`Lies die Steigung m ab. (Tipp: Bruch)${G({l:[[.75,1]],p:[[0,1,''],[4,4,'']]})}`,'3/4','4 nach rechts, 3 nach oben'],
  ['card','✏️','Eine Gerade zeichnen',`<p>So zeichnest du y = m · x + c:</p>${merk('<mark>c nach oben oder unten</mark>, dann <mark>1 nach rechts und m nach oben oder unten</mark>.')}<p>Beispiel: y = 2 · x − 1</p>${G({x:[-1,5],y:[-2,5],l:[[2,-1]],p:[[0,-1,''],[1,1,'']]})}<p>1 nach unten: (0 |⁠ −1). Dann 1 nach rechts und 2 nach oben: (1 |⁠ 1).</p><p>Ist m ein Bruch: Nenner nach rechts, Zähler nach oben oder unten.</p><p>Geraden sind <b>parallel</b>, wenn sie die <mark>gleiche Steigung</mark> haben.</p>`],
  ['pkt','Du zeichnest diese Gerade. Tippe auf den ersten Punkt (auf der y-Achse).'+R('y = 2 · x + 1'),[[0,1]],{},'c = 1: 1 nach oben'],
  ['pkt','Der erste Punkt ist da. Jetzt 1 nach rechts: Tippe auf den nächsten Punkt.'+R('y = 2 · x + 1'),[[1,3]],{p:[[0,1,'']]},'1 nach rechts, 2 nach oben'],
  ['pkt',`Der erste Punkt ist da. Jetzt 4 nach rechts: Tippe auf den nächsten Punkt.${R(`y = −${B(1,4)} · x + 3`)}`,[[4,2]],{p:[[0,3,'']]},'4 nach rechts, 1 nach unten'],
  ['mc','Welche Gerade ist parallel zu dieser?'+R('y = 2 · x + 1'),'y = 2 · x − 4','y = −2 · x + 1','y = x + 1','y = 3 · x + 1',{w:'Beide haben die Steigung m = 2.'}],
  ['tf','Die Geraden y = 3 · x und y = −3 · x sind parallel.',false,{w:'Die Steigungen 3 und −3 sind verschieden.'}]]},
 {g:2,n:14.5,t:'Konstruieren mit Zirkel und Lineal',ic:'🧭',buch:null,steps:[
  ['card','📏','Abstand eines Punktes von einer Geraden',`${ABST}<p>Der <b>Abstand</b> des Punktes P von der Geraden g ist die Länge der Strecke von P zu g, die <mark>senkrecht</mark> auf g steht. Das ist der kürzeste Weg.</p><p class="hint">Mit dem Geodreieck: Mittellinie auf g legen, bis zu P schieben und messen.</p>`],
  ['mc','Wie misst man den Abstand eines Punktes P von einer Geraden g?','senkrecht zu g','parallel zu g','schräg zu g','von P zum Rand des Blattes'],
  ['card','🧭','Mittelsenkrechte konstruieren',`${KMS}<ol><li>Zirkel weiter öffnen als die <b>Hälfte</b> der Strecke AB.</li><li>Kreis um A zeichnen.</li><li>Mit der <mark>gleichen Zirkelweite</mark> einen Kreis um B zeichnen.</li><li>Gerade durch die beiden <b>Schnittpunkte</b> zeichnen.</li></ol>`],
  ['order','Mittelsenkrechte von AB: Tippe die Schritte in der richtigen Reihenfolge an.',['Zirkel weiter öffnen als die Hälfte von AB','Kreis um A','Kreis um B, gleiche Zirkelweite','Gerade durch die beiden Schnittpunkte']],
  ['tf','Die Kreise um A und B müssen den gleichen Radius haben.',true,{w:'Nur dann sind die Schnittpunkte von A und B gleich weit entfernt.'}],
  ['num','Die Strecke AB ist 8 cm lang. Der Zirkel muss weiter offen sein als wie viele cm?','4','Mehr als die Hälfte von 8 cm, sonst schneiden sich die Kreise nicht in zwei Punkten.'],
  ['card','🧭','Winkelhalbierende konstruieren',`${KWH}<ol><li>Kreis um den <b>Scheitel S</b> zeichnen. Er schneidet die Schenkel in P und Q.</li><li>Kreise um P und um Q mit der <mark>gleichen Zirkelweite</mark> zeichnen, sodass sie sich schneiden.</li><li>Gerade durch S und den <b>Schnittpunkt</b> zeichnen.</li></ol>`],
  ['order','Winkelhalbierende: Tippe die Schritte in der richtigen Reihenfolge an.',['Kreis um den Scheitel S','Kreise um P und Q, gleiche Zirkelweite','Gerade durch S und den Schnittpunkt']],
  ['mc','Winkelhalbierende: Wo stichst du den Zirkel zuerst ein?','im Scheitel S','im Schnittpunkt der Kreise','irgendwo auf einem Schenkel','neben dem Winkel'],
  ['mc','Was haben alle Punkte auf einer Mittelsenkrechten gemeinsam?','Sie sind von A und B gleich weit entfernt.','Sie sind von beiden Schenkeln gleich weit entfernt.','Sie sind alle gleich weit vom Mittelpunkt entfernt.'],
  ['mc','Was haben alle Punkte auf einer Winkelhalbierenden gemeinsam?','Sie haben von beiden Schenkeln den gleichen Abstand.','Sie sind von A und B gleich weit entfernt.','Sie sind alle gleich weit vom Scheitel entfernt.']]}
 ]};
})();
