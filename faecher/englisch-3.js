// Englisch · Klasse 3 (1. Lernjahr): tägliche Englisch-Runde → window.E3
// Einfache Wörter mit Bild und kurze Sätze, alles wird vorgelesen (Stimme des Geräts). Inhalte selbst erstellt, britisches Englisch (rubber, trousers, colour).
//
// T = Themen. Reihenfolge der Themen, Wörter, Sätze und Fragen nicht ändern (stehen in der Fehler-Liste auf dem Gerät), Neues nur hinten anhängen.
//   w: [Englisch, Deutsch, Bild, Form im Satz]   Bild = Emoji oder SVG, '' = ohne Bild. Form im Satz: fehlt = wie Englisch, mit Punkt am Ende = eigener Satz
//   s: Satz für „Lies den Satz und tippe auf das Bild“, * = Wort     x: Wörter, die nie zusammen zur Auswahl stehen (Bilder zu ähnlich)
//   p: [Satz, Deutsch]     q: [Frage, richtige Antwort, drei falsche]
// Schlüssel: <Art><Thema>.<Nummer>
//   h hören → Bild     b Bild → Wort     w Wort → Deutsch     r Satz lesen → Bild     t<Thema>.<Wort>.<gezeigtes Bild> passt das?     s Buchstaben legen
//   f Satz → Deutsch   a Frage → Antwort o Satz bauen         L<Thema> = Lern-Seite am Anfang (keine Frage)
// step(schlüssel) → ['lern',…] · ['pick', Frage, {say,hide,bild,fest}, richtig, falsche…] · ['leg',…] · ['bau',…]; {say:…} = wird vorgelesen, {w:…} = Erklärung bei Fehlern
(()=>{
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};

// ---------- Bilder, für die es kein Emoji gibt ----------
const svg=s=>`<svg viewBox="0 0 100 100" aria-hidden="true">${s}</svg>`;
const farbe=c=>svg(`<circle cx="50" cy="50" r="38" fill="${c}" stroke="#8a8578" stroke-width="3"/>`);
const zahl=n=>`<b class="zz">${n}</b>`;
const kind=(...an)=>{const c=(k,n)=>an.includes(k)?'#e2382e':n;return svg(`<g stroke="#5b554a" stroke-width="1.5" stroke-linejoin="round">
<rect x="40" y="60" width="8" height="30" rx="4" fill="${c('leg','#f0d3b8')}"/><rect x="52" y="60" width="8" height="30" rx="4" fill="${c('leg','#f0d3b8')}"/>
<ellipse cx="41" cy="92" rx="8" ry="4" fill="#c9c3b6"/><ellipse cx="59" cy="92" rx="8" ry="4" fill="#c9c3b6"/>
<rect x="24" y="36" width="8" height="28" rx="4" fill="#f0d3b8"/><rect x="68" y="36" width="8" height="28" rx="4" fill="#f0d3b8"/>
<path d="M30 36h40l-4 30H34z" fill="#c9c3b6"/>${an.includes('sh')?'<ellipse cx="30" cy="38" rx="9" ry="6" fill="#e2382e"/><ellipse cx="70" cy="38" rx="9" ry="6" fill="#e2382e"/>':''}${an.includes('knee')?'<circle cx="43" cy="75" r="7" fill="#e2382e"/><circle cx="57" cy="75" r="7" fill="#e2382e"/>':''}
<circle cx="50" cy="20" r="14" fill="${c('head','#f0d3b8')}"/><path d="M34 26C30 4 42 2 50 2s20 2 16 24c-3-6-4-10-6-13-6 3-14 3-20 0-2 3-3 7-6 13z" fill="${an.includes('head')?'#e2382e':c('hair','#c9c3b6')}"/></g><g fill="#3a352c"><circle cx="45" cy="21" r="1.6"/><circle cx="55" cy="21" r="1.6"/></g><path d="M45 27q5 4 10 0" fill="none" stroke="#3a352c" stroke-width="1.6"/>`)};
const zehen=svg(`<g stroke="#5b554a" stroke-width="2"><path d="M30 92C22 70 26 50 24 38h54c0 14-10 24-10 38 0 10-4 16-14 16z" fill="#f0d3b8"/><g fill="#e2382e"><ellipse cx="30" cy="27" rx="9" ry="13"/><ellipse cx="46" cy="25" rx="6" ry="10"/><ellipse cx="58" cy="27" rx="5.5" ry="9"/><ellipse cx="69" cy="30" rx="5" ry="8"/><ellipse cx="78" cy="35" rx="4.5" ry="7"/></g></g>`);
const radierer=svg('<g transform="rotate(-20 50 50)" stroke="#5b554a" stroke-width="2.5"><rect x="12" y="34" width="76" height="34" rx="7" fill="#fff"/><path d="M40 34h41a7 7 0 0 1 7 7v20a7 7 0 0 1-7 7H40z" fill="#3f7fd0"/></g>');
const mappe=svg('<g stroke="#5b554a" stroke-width="2.5" stroke-linejoin="round"><path d="M24 40l6-26 9 3-5 24M44 40V12h9v28M64 40l3-25 10 2-5 24" fill="#f3c443"/><rect x="8" y="36" width="84" height="42" rx="14" fill="#d9534a"/><path d="M16 48h62" stroke-dasharray="4 3" stroke="#fff"/><rect x="76" y="44" width="8" height="14" rx="3" fill="#f3c443"/></g>');
const kleber=svg('<g stroke="#5b554a" stroke-width="2.5" stroke-linejoin="round"><rect x="38" y="10" width="24" height="24" rx="5" fill="#fff"/><rect x="34" y="30" width="32" height="12" fill="#c9c3b6"/><rect x="30" y="42" width="40" height="48" rx="5" fill="#f3c443"/><path d="M50 53c-7 9-9 13-9 17a9 9 0 0 0 18 0c0-4-2-8-9-17z" fill="#3f7fd0"/></g>');
const spitzer=svg('<g stroke="#5b554a" stroke-width="2.5" stroke-linejoin="round"><path d="M22 34h56l-7 16 7 16v12H22V66l7-16-7-16z" fill="#3f9f63"/><path d="M34 40l32 8v14l-32 10z" fill="#dfe4ea"/><circle cx="50" cy="56" r="4" fill="#8a8f96"/><path d="M44 34L49 8l7 0 5 26z" fill="#f3c443"/></g>');

// ---------- Themen ----------
const Z1=['one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'],D1=['eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn','elf','zwölf'];
const Z2=['thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'],D2=['dreizehn','vierzehn','fünfzehn','sechzehn','siebzehn','achtzehn','neunzehn','zwanzig'];
const T=[
{t:'Hallo!',e:'Hello!',ic:'👋',s:'',
 w:[['hello','hallo',''],['goodbye','auf Wiedersehen',''],['good morning','guten Morgen',''],['good night','gute Nacht',''],['please','bitte',''],['thank you','danke',''],['yes','ja',''],['no','nein',''],['sorry','Entschuldigung','']],
 p:[["What's your name?",'Wie heißt du?'],['My name is Foxy.','Ich heiße Foxy.'],['How are you?','Wie geht es dir?'],["I'm fine, thank you.",'Mir geht es gut, danke.'],['How old are you?','Wie alt bist du?'],["I'm nine years old.",'Ich bin neun Jahre alt.'],['Where are you from?','Woher kommst du?'],["I'm from Germany.",'Ich komme aus Deutschland.']],
 q:[["What's your name?",'My name is Foxy.',"I'm fine, thank you.","I'm nine years old.","It's blue."],['How are you?',"I'm fine, thank you.",'My name is Foxy.',"I'm from Germany.","It's a dog."],['How old are you?',"I'm nine years old.","I'm fine, thank you.",'My name is Foxy.',"It's a pencil."],['Where are you from?',"I'm from Germany.","I'm nine years old.","It's red.","I'm fine, thank you."]]},
{t:'Farben',e:'Colours',ic:'🎨',s:'My favourite colour is *.',
 w:[['red','rot',farbe('#e02b20')],['blue','blau',farbe('#1f5fd0')],['green','grün',farbe('#2c9a45')],['yellow','gelb',farbe('#ffdd1f')],['orange','orange',farbe('#ff8a14')],['pink','rosa',farbe('#ff8fc0')],['purple','lila',farbe('#7d32a8')],['brown','braun',farbe('#7a4a22')],['black','schwarz',farbe('#111')],['white','weiß',farbe('#fff')],['grey','grau',farbe('#9a9a9a')]],
 p:[['What colour is it?','Welche Farbe hat es?'],["It's red and blue.",'Es ist rot und blau.'],["What's your favourite colour?",'Was ist deine Lieblingsfarbe?'],['My favourite colour is green.','Meine Lieblingsfarbe ist Grün.'],['I like yellow.','Ich mag Gelb.']],
 q:[['What colour is a banana?',"It's yellow.","It's blue.","It's a banana.","I'm yellow."],["What's your favourite colour?",'My favourite colour is green.','My name is Foxy.',"I'm nine years old.","I'm fine, thank you."],['What colour is a frog?',"It's green.","It's pink.","It's a frog.","I'm fine."],['What colour is snow?',"It's white.","It's black.","It's red.","It's cold."]]},
{t:'Zahlen 1 bis 12',e:'Numbers 1–12',ic:'🔢',s:'My number is *.',
 w:Z1.map((e,i)=>[e,D1[i],zahl(i+1)]),
 p:[['How many cats can you see?','Wie viele Katzen siehst du?'],['I can see three cats.','Ich sehe drei Katzen.'],["What's your phone number?",'Wie ist deine Telefonnummer?'],["Let's count to ten.",'Lass uns bis zehn zählen.'],['How many books have you got?','Wie viele Bücher hast du?']],
 q:[['How many fingers have you got?',"I've got ten fingers.","I'm ten years old.","I've got two fingers.","I'm fine, thank you."],['How many legs has a dog got?','A dog has got four legs.','A dog has got two legs.',"It's a dog.","I'm four years old."],["What's two and three?","It's five.","It's six.","It's four.","It's blue."],["What's six and four?","It's ten.","It's nine.","It's twelve.","It's green."]]},
{t:'Schulsachen',e:"What's in your schoolbag?",ic:'🎒',s:"I've got * in my schoolbag.",x:[['book','exercise book']],
 w:[['pencil','der Bleistift','✏️','a pencil'],['pen','der Stift','🖊️','a pen'],['rubber','der Radiergummi',radierer,'a rubber'],['ruler','das Lineal','📏','a ruler'],['book','das Buch','📕','a book'],['exercise book','das Heft','📓','an exercise book'],['pencil case','das Federmäppchen',mappe,'a pencil case'],['scissors','die Schere','✂️','scissors'],['glue stick','der Klebestift',kleber,'a glue stick'],['sharpener','der Anspitzer',spitzer,'a sharpener'],['folder','die Mappe','📁','a folder'],['schoolbag','die Schultasche','🎒','This is my schoolbag.']],
 p:[["What's in your schoolbag?",'Was ist in deiner Schultasche?'],["I've got a book and a ruler.",'Ich habe ein Buch und ein Lineal.'],['Can I have your rubber, please?','Kann ich bitte deinen Radiergummi haben?'],['Here you are.','Bitte schön.'],['Open your books, please.','Öffnet bitte eure Bücher.'],['My pencil case is blue.','Mein Federmäppchen ist blau.']],
 q:[["What's in your schoolbag?","I've got a pen and a book.","I'm fine, thank you.","It's sunny.",'My name is Foxy.'],['Can I have your ruler, please?','Yes, here you are.',"I'm nine years old.","It's a dog.","I'm from Germany."],['What colour is your pencil case?',"It's blue.","It's a pencil case.","I'm blue.","It's nine."]]},
{t:'Mein Körper',e:'My body',ic:'🧍',s:'Touch your *.',x:[['foot','toes'],['leg','knee']],
 w:[['head','der Kopf',kind('head')],['hair','die Haare',kind('hair')],['eyes','die Augen','👀'],['ears','die Ohren','👂'],['nose','die Nase','👃'],['mouth','der Mund','👄'],['shoulders','die Schultern',kind('sh')],['hand','die Hand','✋'],['leg','das Bein',kind('leg')],['knee','das Knie',kind('knee')],['foot','der Fuß','🦶'],['toes','die Zehen',zehen]],
 p:[['Touch your nose.','Berühre deine Nase.'],['Clap your hands.','Klatsche in die Hände.'],['Stamp your feet.','Stampfe mit den Füßen.'],["I've got brown eyes.",'Ich habe braune Augen.'],['Close your eyes.','Mach die Augen zu.'],['My hair is long.','Meine Haare sind lang.']],
 q:[['What colour are your eyes?','My eyes are brown.',"I've got two eyes.",'My name is Foxy.',"I'm fine, thank you."],['How many ears have you got?',"I've got two ears.","I've got ten ears.",'My ears are blue.',"I'm two years old."],['How many toes have you got?',"I've got ten toes.","I've got two toes.","I'm ten years old.","It's a foot."]]},
{t:'Familie',e:'My family',ic:'👨‍👩‍👧‍👦',s:'This is my *.',
 w:[['mum','die Mama','👩'],['dad','der Papa','👨'],['sister','die Schwester','👧'],['brother','der Bruder','👦'],['grandma','die Oma','👵'],['grandpa','der Opa','👴'],['baby','das Baby','👶','This is the baby.'],['family','die Familie','👨‍👩‍👧‍👦'],['friend','der Freund / die Freundin','']],
 p:[['This is my mum.','Das ist meine Mama.'],["I've got a brother and a sister.",'Ich habe einen Bruder und eine Schwester.'],['Have you got a sister?','Hast du eine Schwester?'],["No, I haven't.",'Nein, habe ich nicht.'],['Who is this?','Wer ist das?'],['I love my family.','Ich liebe meine Familie.']],
 q:[['Who is this?','This is my grandma.',"It's yellow.","I'm fine, thank you.","It's Monday."],['Have you got a brother?','Yes, I have.','Yes, he is.',"It's a brother.",'My name is Foxy.'],["What's your dad's name?",'His name is Tom.',"I'm nine years old.","He's fine, thank you.","It's a book."]]},
{t:'Tiere',e:'Animals',ic:'🐶',s:'I can see a *.',x:[['mouse','hamster']],
 w:[['dog','der Hund','🐶'],['cat','die Katze','🐱'],['rabbit','das Kaninchen','🐰'],['hamster','der Hamster','🐹'],['mouse','die Maus','🐭'],['bird','der Vogel','🐦'],['fish','der Fisch','🐟'],['horse','das Pferd','🐴'],['cow','die Kuh','🐮'],['pig','das Schwein','🐷'],['sheep','das Schaf','🐑'],['duck','die Ente','🦆']],
 p:[['Have you got a pet?','Hast du ein Haustier?'],["Yes, I've got a dog.",'Ja, ich habe einen Hund.'],["No, I haven't got a pet.",'Nein, ich habe kein Haustier.'],['My cat is black and white.','Meine Katze ist schwarz und weiß.'],["What's your favourite animal?",'Was ist dein Lieblingstier?'],['The bird can fly.','Der Vogel kann fliegen.']],
 q:[['Have you got a pet?',"Yes, I've got a cat.","Yes, I'm nine.","It's red.","I'm from Germany."],["What's your favourite animal?",'My favourite animal is the horse.','My favourite colour is blue.',"I'm fine, thank you.",'My name is Foxy.'],['What can a bird do?','A bird can fly.','A bird is a pet.','A bird can read.',"I'm a bird."]]},
{t:'Gefühle',e:'How are you?',ic:'😀',s:"I'm *.",
 w:[['happy','fröhlich','😀'],['sad','traurig','😢'],['tired','müde','😴'],['angry','wütend','😠'],['scared','ängstlich','😱'],['cold','kalt','🥶'],['hot','heiß','🥵'],['ill','krank','🤒'],['hungry','hungrig',''],['thirsty','durstig','']],
 p:[['How are you today?','Wie geht es dir heute?'],["I'm happy today.",'Ich bin heute fröhlich.'],["I'm not very well.",'Mir geht es nicht so gut.'],['Are you tired?','Bist du müde?'],["I'm hungry and thirsty.",'Ich bin hungrig und durstig.'],["Don't be sad.",'Sei nicht traurig.']],
 q:[['How are you today?',"I'm happy.","I'm from Germany.","It's a hamster.","It's Monday."],['Are you tired?','Yes, I am.','Yes, I can.','Yes, please.',"It's a bed."],['Are you hungry?',"Yes, I'm very hungry.","I'm nine years old.",'My name is Foxy.',"It's green."]]},
{t:'Essen und Trinken',e:'Food and drinks',ic:'🍎',s:'I like *.',
 w:[['apple','der Apfel','🍎','apples'],['banana','die Banane','🍌','bananas'],['strawberry','die Erdbeere','🍓','strawberries'],['carrot','die Karotte','🥕','carrots'],['bread','das Brot','🍞'],['cheese','der Käse','🧀'],['egg','das Ei','🥚','eggs'],['cake','der Kuchen','🍰'],['ice cream','das Eis','🍦'],['milk','die Milch','🥛'],['water','das Wasser','💧'],['juice','der Saft','🧃']],
 p:[['Do you like cheese?','Magst du Käse?'],['Yes, I do.','Ja, mag ich.'],["No, I don't.",'Nein, mag ich nicht.'],['I like apples and bananas.','Ich mag Äpfel und Bananen.'],["I don't like carrots.",'Ich mag keine Karotten.'],["What's your favourite food?",'Was ist dein Lieblingsessen?'],['Can I have some water, please?','Kann ich bitte etwas Wasser haben?']],
 q:[['Do you like apples?','Yes, I do.','Yes, I am.',"It's an apple.","I'm fine, thank you."],["What's your favourite food?",'My favourite food is pizza.','My favourite colour is red.',"I'm hungry.",'My name is Foxy.'],['Can I have some milk, please?','Yes, here you are.','Yes, I do.',"It's white.","I'm nine years old."]]},
{t:'Kleidung',e:'Clothes',ic:'👕',s:"I'm wearing *.",x:[['cap','hat'],['shoes','boots']],
 w:[['T-shirt','das T-Shirt','👕','a T-shirt'],['trousers','die Hose','👖'],['dress','das Kleid','👗','a dress'],['jacket','die Jacke','🧥','a jacket'],['socks','die Socken','🧦'],['shoes','die Schuhe','👟'],['boots','die Stiefel','👢'],['cap','die Kappe','🧢','a cap'],['hat','der Hut','👒','a hat'],['scarf','der Schal','🧣','a scarf'],['gloves','die Handschuhe','🧤'],['glasses','die Brille','👓']],
 p:[["I'm wearing a blue T-shirt.",'Ich trage ein blaues T-Shirt.'],['My shoes are red.','Meine Schuhe sind rot.'],['Put on your jacket.','Zieh deine Jacke an.'],['Take off your shoes.','Zieh deine Schuhe aus.'],['What are you wearing?','Was hast du an?'],['Where are my socks?','Wo sind meine Socken?']],
 q:[['What are you wearing?',"I'm wearing a red dress.","I'm nine years old.","It's sunny.","I've got a cat."],['What colour are your shoes?',"They're black.","They're shoes.","I'm black.","It's a shoe."],['Do you like my hat?','Yes, I do.','Yes, I am.',"It's a cat.","I'm fine, thank you."]]},
{t:'Das kann ich',e:'I can …',ic:'🏊',s:'I can *.',
 w:[['swim','schwimmen','🏊'],['run','rennen','🏃'],['sing','singen','🎤'],['dance','tanzen','💃'],['read','lesen','📖'],['write','schreiben','✍️'],['draw','malen','🖍️'],['climb','klettern','🧗'],['ride a bike','Fahrrad fahren','🚲'],['play football','Fußball spielen','⚽']],x:[['write','draw']],
 p:[['Can you swim?','Kannst du schwimmen?'],['Yes, I can.','Ja, kann ich.'],["No, I can't.",'Nein, kann ich nicht.'],['I can ride a bike.','Ich kann Fahrrad fahren.'],["I can't dance.",'Ich kann nicht tanzen.'],["Let's play football.",'Lass uns Fußball spielen.']],
 q:[['Can you swim?','Yes, I can.','Yes, I am.','Yes, I have.',"It's water."],['What can you do?','I can sing and dance.',"I'm fine, thank you.","It's a bike.","I'm from Germany."],['Can a fish ride a bike?',"No, it can't.",'Yes, it can.',"No, I'm not.","It's a fish."]]},
{t:'Wetter und Wochentage',e:'Weather and days',ic:'☀️',s:"It's * today.",x:[['rainy','cloudy']],
 w:[['sunny','sonnig','☀️'],['rainy','regnerisch','🌧️'],['cloudy','bewölkt','☁️'],['windy','windig','🌬️'],['snowy','verschneit','❄️'],['Monday','Montag',''],['Tuesday','Dienstag',''],['Wednesday','Mittwoch',''],['Thursday','Donnerstag',''],['Friday','Freitag',''],['Saturday','Samstag',''],['Sunday','Sonntag','']],
 p:[["What's the weather like today?",'Wie ist das Wetter heute?'],["It's sunny and hot.",'Es ist sonnig und heiß.'],['What day is it today?','Welcher Tag ist heute?'],['Today is Monday.','Heute ist Montag.'],['I play football on Friday.','Ich spiele am Freitag Fußball.']],
 q:[["What's the weather like today?","It's rainy.","It's Monday.","I'm fine, thank you.","It's a cat."],['What day is it today?',"It's Tuesday.","It's sunny.","I'm nine years old.","It's red."],['What day comes after Friday?','Saturday','Sunday','Thursday','Monday']]},
{t:'Tiere im Zoo',e:'At the zoo',ic:'🦁',s:"Look, it's *!",
 w:[['lion','der Löwe','🦁','a lion'],['tiger','der Tiger','🐯','a tiger'],['elephant','der Elefant','🐘','an elephant'],['monkey','der Affe','🐵','a monkey'],['giraffe','die Giraffe','🦒','a giraffe'],['snake','die Schlange','🐍','a snake'],['bear','der Bär','🐻','a bear'],['penguin','der Pinguin','🐧','a penguin'],['crocodile','das Krokodil','🐊','a crocodile'],['zebra','das Zebra','🦓','a zebra']],
 p:[["Let's go to the zoo.",'Lass uns in den Zoo gehen.'],['The elephant is big.','Der Elefant ist groß.'],['The mouse is small.','Die Maus ist klein.'],['The giraffe has got a long neck.','Die Giraffe hat einen langen Hals.'],['The monkey can climb.','Der Affe kann klettern.']],
 q:[['What colour is a zebra?',"It's black and white.","It's green.","It's a zebra.","It's big."],['Can a penguin swim?','Yes, it can.',"No, it can't.",'Yes, it is.',"It's a penguin."],['Is an elephant small?',"No, it's big.",'Yes, it is.',"It's an elephant.","No, it can't."]]},
{t:'Zahlen 13 bis 20',e:'Numbers 13–20',ic:'🔟',s:'My number is *.',
 w:Z2.map((e,i)=>[e,D2[i],zahl(i+13)]),
 p:[["Let's count to twenty.",'Lass uns bis zwanzig zählen.'],['My brother is thirteen years old.','Mein Bruder ist dreizehn Jahre alt.'],['There are twenty children in my class.','In meiner Klasse sind zwanzig Kinder.'],["I've got fifteen pencils.",'Ich habe fünfzehn Bleistifte.']],
 q:[["What's ten and five?","It's fifteen.","It's fourteen.","It's twenty.","It's yellow."],["What's ten and ten?","It's twenty.","It's twelve.","It's nineteen.","It's a ten."],['What comes after sixteen?','seventeen','fifteen','eighteen','sixteen']]}];

// ---------- Aufgabe zum Schlüssel ----------
const satz=(t,w)=>!w[2]||!t.s?null:w[3]&&/[.!]$/.test(w[3])?w[3]:t.s.replace('*',w[3]||w[0]);
const zu=(t,a,b)=>(t.x||[]).some(g=>g.includes(a[0])&&g.includes(b[0])); // zu ähnlich
const andere=(t,w,n,ok)=>{const o=[];for(const v of shuf(t.w))if(o.length<n&&v!==w&&(!ok||ok(v))&&![w,...o].some(u=>zu(t,u,v)))o.push(v);return o};
const legbar=w=>/^[A-Za-z]{3,6}$/.test(w[0]);
function step(k){
  let m=/^L(\d+)$/.exec(k);if(m)return T[m[1]]?['lern',+m[1]]:null;
  m=/^([hbwrtsfao])(\d+)\.(\d+)(?:\.(\d+))?$/.exec(k);const t=m&&T[m[2]];if(!t)return null;const a=m[1],i=+m[3];
  if(a==='f'||a==='o'){const p=t.p[i];if(!p)return null;const say={say:p[0]},w={w:`${p[0]} = ${p[1]}`};
    if(a==='f')return['pick','Was heißt das?',{text:p[0]},p[1],...shuf(t.p.filter(x=>x!==p)).slice(0,3).map(x=>x[1]),say,w];
    const z=p[0].split(' ');if(z.length<3)return null;
    const d=shuf(t.w.map(x=>x[0]).filter(x=>!x.includes(' ')&&!p[0].toLowerCase().includes(x.toLowerCase())))[0];
    return['bau',`Baue den Satz: <span class="stmt">${p[1]}</span>`,z,[d],'',say]}
  if(a==='a'){const q=t.q[i];return q?['pick','Welche Antwort passt?',{text:q[0]},...q.slice(1),{say:q[1],vor:q[0]},{w:''}]:null}
  const w=t.w[i];if(!w)return null;const say={say:w[0]},why={w:`${w[0]} = ${w[1]}`};
  switch(a){
    case'h':{const o=andere(t,w,3),c=w[2]&&o.every(v=>v[2])?2:1;return['pick','Hör zu. Was ist das?',{text:w[0],hide:1,bild:c===2},w[c],...o.map(v=>v[c]),say,why]} // ohne Bild: Auswahl auf Deutsch
    case'b':return['pick',w[2]?'Wie heißt das auf Englisch?':`Wie heißt „${w[1]}“ auf Englisch?`,{pic:w[2]},w[0],...andere(t,w,3).map(v=>v[0]),say,why];
    case'w':return['pick','Was heißt das auf Deutsch?',{text:w[0]},w[1],...andere(t,w,3).map(v=>v[1]),say,why];
    case'r':{const s=satz(t,w);return s?['pick','Welches Bild passt zum Satz?',{text:s,bild:1},w[2],...andere(t,w,3,v=>v[2]).map(v=>v[2]),{say:s},why]:null}
    case't':{const v=t.w[m[4]];if(!v||!v[2]||!w[2]||zu(t,v,w))return null;const ja=v===w;return['pick','Passt das zusammen?',{text:w[0],pic:v[2],fest:1},ja?'Ja':'Nein',ja?'Nein':'Ja',{say:v[0]},{w:`Das Bild zeigt: ${v[0]} = ${v[1]}`}]}
    case's':return legbar(w)?['leg','Lege das Wort.',w[0],w[2],w[1],say,why]:null}
  return null}

// ---------- Runde würfeln ----------
const S='fao',wort=k=>S.includes(k[0])?k:k.slice(1).split('.').slice(0,2).join('.'); // gleiches Wort nicht zweimal, solange noch andere da sind
// Aufgabenarten im Wechsel; was für ein Wort nicht geht (kein Bild, zu lang), wird zu einer einfachen Art
const ART=['h','b','r','s','h','w','t','b','r','s'];
function wAufg(ti,wi,n){const t=T[ti],w=t.w[wi];let a=ART[n%ART.length],k=a+ti+'.'+wi;
  if(a==='t'){const o=andere(t,w,1,v=>v[2])[0];k+='.'+(Math.random()<.5||!o?wi:t.w.indexOf(o))}
  return step(k)?k:(['b','w','h'][n%3])+ti+'.'+wi}
const vorrat=l=>{let s=[];return()=>{if(!s.length)s=shuf(l);return s.pop()}};
// ti = Thema, alt = Themen, die schon dran waren, q = {w,p,aw,ap}: Wörter/Sätze aus dem Thema, Wörter/Sätze aus alten Themen; wr = Fehler (höchstens max)
function runde(ti,alt,q,wr,max){const got=new Set(),o=[],put=k=>{if(!k||!step(k)||got.has(k))return false;got.add(k);got.add(wort(k));o.push(k);return true};
  const re=shuf((wr||[]).filter(k=>k[0]!=='L'&&step(k)));for(const k of re){if(o.length>=max)break;if(!got.has(wort(k)))put(k)}
  let aw=q.aw,ap=q.ap;for(const k of o)S.includes(k[0])?ap>0?ap--:aw--:aw>0?aw--:ap--; // frühere Fehler ersetzen Aufgaben aus alten Themen
  let nw=q.w,np=q.p,n=rnd(0,ART.length-1);if(!alt.length){nw+=Math.max(0,aw);np+=Math.max(0,ap);aw=ap=0}
  const woerter=(zahl,zieh)=>{for(let c=0,v=0;c<zahl&&v<400;v++){const[a,b]=zieh(),k=wAufg(a,b,n);if(v<200&&got.has(wort(k)))continue;if(put(k)){c++;n++}else n++}};
  const saetze=(zahl,zieh)=>{for(let c=0,v=0;c<zahl&&v<400;v++)if(put(zieh(c)))c++};
  const pz=i=>{const f=vorrat(T[i].p.map((_,j)=>j)),b=vorrat(T[i].p.map((_,j)=>j)),a=vorrat(T[i].q.map((_,j)=>j));return c=>c%3===0?`f${i}.${f()}`:c%3===1?`a${i}.${a()}`:`o${i}.${b()}`};
  const w0=vorrat(T[ti].w.map((_,j)=>[ti,j]));woerter(nw,w0);saetze(np,pz(ti));
  if(alt.length){const wa=vorrat(alt.flatMap(i=>T[i].w.map((_,j)=>[i,j])));woerter(Math.max(0,aw),wa);saetze(Math.max(0,ap),c=>pz(alt[rnd(0,alt.length-1)])(c+rnd(0,2)))}
  // Wörter zuerst, Sätze gleichmäßig dazwischen; erste Aufgabe ist immer ein Wort
  const W=shuf(o.filter(k=>!S.includes(k[0]))),P=shuf(o.filter(k=>S.includes(k[0]))),b=Math.max(1,Math.floor(W.length/(P.length||1))),r=[];
  P.forEach((k,i)=>r.push(...W.slice(i*b,(i+1)*b),k));r.push(...W.slice(P.length*b));return['L'+ti,...r]}

window.E3={id:'eng3',fach:'eng3',name:'Englisch',c:'teal',lessons:[],T,step,runde,TAG:{w:9,p:4,aw:5,ap:2},FREI:{w:7,p:3,aw:0,ap:0}};
})();
