// Englisch · Klasse 7 – Zeitformen- und Grammatik-Training (Sprache: durchgehender Kurs, keine Klassenarbeit)
// Quelle: Grammatik-Übersichten Englisch Klasse 5 (G14, G16–G18, G22, G28), Klasse 6 (G1–G3, G6, G8, G12, Liste der unregelmäßigen Verben),
// Klasse 7 (G1–G5). Grammatik: Kl. 5 G23–G27, Kl. 6 G4, G5, G7, Nebensätze, G10–G12, Kl. 7 G3.
// Reihenfolge der Lerntage und der Schritte NICHT ändern (Fortschritt und Fehler-Liste zeigen auf 'lerntag.schritt'). Neues nur hinten anhängen.
// Schritte: ['card',ic,titel,html] · ['mc',frage,richtig,...falsch] · ['form',frage,[antworten],warum]
//   ['zf',satz mit ___,zeitform,[andere zeitformen],[antworten],warum]  → 1. Zeitform antippen, 2. Form schreiben
//   ['bau',aufgabe,[bausteine richtig],[falsche bausteine],warum]        → Bausteine in Reihenfolge antippen
(function(){
const Z={
  spr:{n:'simple present',ic:'🔁',zeit:'Gegenwart',kurz:'immer, oft, nie – Gewohnheit',
    bau:['I / you / we / they|+|Grundform','he / she / it|+|Grundform + <b>-s</b>'],
    neg:"<b>don't / doesn't</b> + Grundform: <i>He doesn't like dogs.</i>",fra:"<b>Do / Does</b> + Subjekt + Grundform: <i>Does Dave eat sweets?</i>",
    wann:['was jemand regelmäßig, aus Gewohnheit, oft, manchmal oder nie macht','allgemeingültige Aussagen und Zustände','was der Reihe nach passiert, z. B. in einer Geschichte'],
    sig:['always','usually','often','sometimes','never'],
    bsp:['I (always) <mark>go</mark> to school by bike.','Cats <mark>like</mark> mice.'],
    falle:'😎 He, she, it, das „s“ muss mit. go → go<b>es</b>, watch → watch<b>es</b>, tidy → tid<b>ies</b>, aber play → play<b>s</b>.'},
  prp:{n:'present progressive',ic:'▶️',zeit:'Gegenwart',kurz:'passiert jetzt gerade',
    bau:['am / is / are|+|Grundform + <b>-ing</b>'],
    neg:"<b>am not / isn't / aren't</b> + -ing: <i>He isn't playing in the garden.</i>",fra:'<b>Am / Is / Are</b> + Subjekt + -ing: <i>Is she drinking a glass of orange juice?</i>',
    wann:['was jetzt gerade passiert','die Handlung ist im Verlauf, also noch nicht abgeschlossen'],
    sig:['now','just (jetzt gerade)','at the moment'],
    bsp:["I'<mark>m walking</mark> to the café.","What are you drinking? – I'<mark>m drinking</mark> a glass of water."],
    falle:'Stummes e fällt weg: write → wri<b>ting</b>. Kurzer Vokal + Konsonant → verdoppeln: swim → swi<b>mming</b>, sit → si<b>tting</b>.'},
  spa:{n:'simple past',ic:'⏪',zeit:'Vergangenheit',kurz:'abgeschlossen – gestern, letztes Jahr',
    bau:['Grundform|+|<b>-ed</b>','unregelmäßig:|2. Verbform (go → went)'],
    neg:"<b>didn't</b> + Grundform: <i>The man didn't take any money.</i>",fra:'<b>Did</b> + Subjekt + Grundform: <i>Did the men take any money?</i>',
    wann:['eine Handlung in der Vergangenheit, die abgeschlossen ist','oft in Berichten und Geschichten','die Form ist in allen Personen gleich – nur be hat zwei: was / were'],
    sig:['yesterday','last week / month / year','in 1985','two years ago','when'],
    bsp:['Two months ago Ayla <mark>ran</mark> in her first half marathon.','Last year we <mark>raised</mark> lots of money.'],
    falle:'Deutsches Perfekt → oft simple past! „Gestern <b>hat</b> er eine E-Mail <b>bekommen</b>.“ = <i>Yesterday he <b>got</b> an e-mail.</i>'},
  gtf:{n:'going-to future',ic:'🗓️',zeit:'Zukunft',kurz:'fester Plan, Absicht',
    bau:['am / is / are|+|<b>going to</b>|+|Grundform'],
    neg:"<b>isn't / aren't going to</b> + Grundform: <i>Jay isn't going to go alone.</i>",fra:'<b>Are</b> you <b>going to</b> + Grundform: <i>Are you going to see more sights?</i>',
    wann:['feststehende Pläne und Absichten für die nahe Zukunft','wenn es schon jetzt deutliche Anzeichen gibt, wie die Zukunft wird'],
    sig:['tomorrow','next week'],
    bsp:['The boys <mark>are going to visit</mark> the British Museum.','A visit to London <mark>is going to be</mark> fun.'],
    falle:'Im Deutschen geht für die Zukunft oft das Präsens („Wir besuchen nächste Woche London.“). Im Englischen nicht: <i>We<b>’re going to visit</b> London next week.</i>'},
  wil:{n:'will future',ic:'🔮',zeit:'Zukunft',kurz:'spontan, Versprechen, Vermutung',
    bau:['<b>will</b>|+|Grundform','Kurzform:|<b>’ll</b> · verneint: <b>won’t</b>'],
    neg:"<b>won't</b> + Grundform: <i>Aunt Frances won't come to Cornwall with them.</i>",fra:'<b>Will</b> + Subjekt + Grundform: <i>Will your dad find work there?</i>',
    wann:['spontane Entscheidungen und Versprechen','Vorhersagen über die Zukunft (der Sprecher kann sie nicht beeinflussen)','was jemand denkt, hofft oder vermutet: I hope, I think, I’m sure'],
    sig:['tomorrow','next week / month / year','in a year','probably','perhaps','maybe'],
    bsp:['I<mark>’ll text</mark> you.','I think you<mark>’ll make</mark> lots of new friends quickly.'],
    falle:'„Ich will …“ = <i>I want to …</i> · „I will …“ = „Ich werde …“'},
  ppf:{n:'present perfect simple',ic:'✅',zeit:'Brücke',kurz:'Ergebnis jetzt – schon, gerade, noch nie',
    bau:['have / has|+|past participle (3. Verbform)'],
    neg:"<b>haven't / hasn't</b> + past participle: <i>Jay hasn't run one mile.</i>",fra:'<b>Have / Has</b> + Subjekt + past participle: <i>Has Dave ever run in a race?</i>',
    wann:['das Ergebnis einer vergangenen Handlung ist jetzt noch sichtbar oder spürbar','gerade erst (just) oder bereits (already) abgeschlossen – oder noch nicht (not yet)','ein Zeitraum von der Vergangenheit bis jetzt: Have you ever …?'],
    sig:['just','already','not … yet','ever','never','so far','before','… times'],
    bsp:['I<mark>’ve hurt</mark> my foot. It hurts when I walk.','She <mark>has already won</mark> lots of competitions.'],
    falle:'Immer <b>have / has</b>, auch wo es im Deutschen „sein“ heißt: <i>I <b>haven’t left</b> yet.</i> = „Ich <b>bin</b> noch nicht losgegangen.“ Regelmäßig: past participle = simple past (played). Unregelmäßig lernen: go – went – <b>gone</b>.'},
  ppp:{n:'present perfect progressive',ic:'⏳',zeit:'Brücke',kurz:'dauert schon seit … bis jetzt',
    bau:['have / has|+|<b>been</b>|+|Grundform + <b>-ing</b>'],
    neg:"<b>hasn't / haven't been</b> + -ing: <i>She hasn't been doing her homework.</i>",fra:'<b>How long has</b> she <b>been doing</b> that?',
    wann:['eine Handlung begann in der Vergangenheit und dauert bis jetzt (vielleicht noch länger)','der Verlauf oder die Dauer steht im Vordergrund'],
    sig:['since (Zeitpunkt)','for (Zeitraum)','how long','recently','all day / week / year','all the time'],
    bsp:['Gwen’s uncle and aunt <mark>have been living</mark> in Scotland since 1996.','Amber and Ethan <mark>have been chatting</mark> online for a few days now.'],
    falle:'Im Deutschen: Präsens + „schon“ („… wohnen <b>schon seit</b> 1996 …“). Nur mit Tätigkeitsverben! be, know, believe, see → present perfect simple: <i>Gwen and Holly <b>have known</b> each other for a long time now.</i>'},
  wou:{n:'would / could + Grundform'}
};
const chips=l=>l.split('|').map(x=>x==='+'?'<i>+</i>':`<span>${x}</span>`).join('');
const card=id=>{const z=Z[id];return['card',z.ic,z.n,
  `<div class="zh">So baust du sie</div>${z.bau.map(b=>`<div class="zbau">${chips(b)}</div>`).join('')}<p class="zsm">Verneint: ${z.neg}<br>Frage: ${z.fra}</p>`
  +`<div class="zh">Wann?</div><ul>${z.wann.map(w=>`<li>${w}</li>`).join('')}</ul>`
  +`<div class="zh">Signalwörter</div><div class="zsig">${z.sig.map(s=>`<span>${s}</span>`).join('')}</div>`
  +`<div class="zh">Beispiele</div><ul class="zx">${z.bsp.map(b=>`<li>${b}</li>`).join('')}</ul><div class="falle">❗ ${z.falle}</div>`]};

const L=[
{t:'simple present',ic:'🔁',steps:[card('spr'),
  ['mc','Wann benutzt du das simple present?','für das, was jemand regelmäßig, oft oder nie macht','für das, was jetzt gerade passiert','für feststehende Pläne','für eine abgeschlossene Handlung in der Vergangenheit'],
  ['form','he / she / it von <b>watch</b>:<br>He ___ TV after school.',['watches'],'Zischlaut am Ende → <b>-es</b>: watch → watches.'],
  ['form','Olivia ___ (tidy) her room on Saturdays.',['tidies'],'Konsonant + y → <b>ie</b> + s: tidy → tidies.'],
  ['bau','Verneine: <b>Dave likes dogs.</b>',['Dave',"doesn't",'like','dogs.'],['likes',"don't"],"Das s wandert vom Vollverb zum Hilfsverb: <b>doesn't + Grundform</b>."],
  ['bau','Frag auf Englisch: <b>Isst Dave Süßigkeiten?</b>',['Does','Dave','eat','sweets?'],['Do','eats','Is'],'<b>Does</b> + Subjekt + Grundform.'],
  ['zf','I always ___ (go) to school by bike.','spr',['prp','spa'],['go'],'<b>always</b> → Gewohnheit → simple present.'],
  ['zf','Jay ___ (play) football on Saturdays.','spr',['prp','ppf'],['plays'],'Regelmäßig (jeden Samstag) → simple present. He, she, it – das s muss mit!'],
  ['zf','Cats ___ (like) mice.','spr',['prp','gtf'],['like'],'Allgemeingültige Aussage → simple present.']]},
{t:'present progressive',ic:'▶️',steps:[card('prp'),
  ['mc','Wie bildest du das present progressive?','am / is / are + Grundform + -ing','Grundform + -ing','have / has + -ing','do / does + -ing'],
  ['form','Hänge <b>-ing</b> an: <b>swim</b>',['swimming'],'Kurzer Vokal + Konsonant → Konsonant verdoppeln: swim → swi<b>mm</b>ing.'],
  ['form','Hänge <b>-ing</b> an: <b>write</b>',['writing'],'Stummes e fällt weg: write → writing.'],
  ['bau','Verneine: <b>He is playing in the garden.</b>',['He',"isn't",'playing','in the garden.'],["doesn't",'play'],"Form von be + not + -ing: <b>isn't playing</b>."],
  ['bau','Frag auf Englisch: <b>Trinkt sie gerade Orangensaft?</b>',['Is','she','drinking','orange juice?'],['Does','drink'],'Frage: zuerst die Form von be, dann Subjekt + -ing.'],
  ['zf','Amber ___ (talk) to Ethan at the moment.','prp',['spr','ppp'],['is talking'],'<b>at the moment</b> → passiert gerade → present progressive.'],
  ['zf','We ___ (walk) to the café now.','prp',['spr','gtf'],['are walking'],'<b>now</b> → passiert gerade → present progressive.'],
  ['zf','Olivia usually ___ (have) lunch at school.','spr',['prp','spa'],['has'],'<b>usually</b> → Gewohnheit → simple present. have → has.'],
  ['zf','Be quiet! Jay ___ (sleep) now.','prp',['spr','spa'],['is sleeping'],'<b>now</b> → im Verlauf, noch nicht abgeschlossen → present progressive.']]},
{t:'simple past',ic:'⏪',steps:[card('spa'),
  ['mc','Welche Signalwörter zeigen das simple past?','yesterday, last week, two years ago','already, just, yet','now, at the moment','since, for, how long'],
  ['form','simple past von <b>try</b>',['tried'],'Konsonant + y → <b>ie</b>: try → tried.'],
  ['form','simple past von <b>plan</b>',['planned'],'Einfacher Konsonant am Ende wird verdoppelt: plan → pla<b>nn</b>ed.'],
  ['bau','Frag auf Englisch: <b>Hat der Mann Geld genommen?</b>',['Did','the man','take','any money?'],['took','Does'],'<b>Did</b> + Subjekt + <b>Grundform</b> – did zeigt schon die Vergangenheit.'],
  ['bau','Verneine: <b>The man took a bike.</b>',['The man',"didn't",'take','a bike.'],['took',"doesn't"],"<b>didn't + Grundform</b> (nicht: didn't took)."],
  ['zf','Two months ago Ayla ___ (run) in her first half marathon.','spa',['ppf','spr'],['ran'],'<b>ago</b> → abgeschlossen → simple past. run – ran – run.'],
  ['zf','Yesterday he ___ (get) an e-mail.','spa',['ppf','spr'],['got'],'<b>yesterday</b> → simple past. Im Deutschen „hat bekommen“ – im Englischen trotzdem simple past!'],
  ['zf','Last year Olivia ___ (twist) her ankle.','spa',['ppf','ppp'],['twisted'],'<b>last year</b> → abgeschlossener Zeitraum → simple past.'],
  ['zf','I ___ (be) at the cinema yesterday evening.','spa',['spr','ppf'],['was'],'<b>yesterday evening</b> → simple past. I / he / she / it → <b>was</b>.']]},
{t:'going-to future',ic:'🗓️',steps:[card('gtf'),
  ['mc','Wofür benutzt du das going-to future?','feststehende Pläne und Absichten','spontane Entscheidungen','Gewohnheiten','was gerade passiert'],
  ['mc','„Wir besuchen nächste Woche London.“ – Wie heißt das auf Englisch?',"We're going to visit London next week.",'We visit London next week.','We visited London next week.','We have visited London next week.'],
  ['bau','Bau den Satz: <b>Die Jungen werden das British Museum besuchen.</b>',['The boys','are','going to','visit','the British Museum.'],['goes to','visiting'],'am / is / are + <b>going to</b> + Grundform.'],
  ['bau','Verneine: <b>Jay is going to go alone.</b>',['Jay',"isn't",'going to','go','alone.'],["doesn't",'goes'],"<b>isn't going to</b> + Grundform."],
  ['zf','It’s all planned: the Prestons ___ (move) to Cornwall in summer.','gtf',['wil','spr'],['are going to move'],'Feststehender Plan → going-to future.'],
  ['zf','Look at those dark clouds! It ___ (rain).','gtf',['wil','prp'],['is going to rain'],'Deutliche Anzeichen (dunkle Wolken) → going-to future.'],
  ['zf','I planned it last week: tomorrow I ___ (visit) my grandma.','gtf',['wil','spr'],['am going to visit'],'Fester Plan → going-to future.']]},
{t:'will future',ic:'🔮',steps:[card('wil'),
  ['mc','„Ich will schwimmen gehen.“ – Wie heißt das auf Englisch?','I want to go swimming.','I will go swimming.','I will to go swimming.','I want go swimming.'],
  ['mc','„Don’t worry. I’ll help you.“ – Warum steht hier das will future?','spontane Entscheidung','feststehender Plan','Gewohnheit','passiert gerade'],
  ['bau','Verneine: <b>Aunt Frances will come to Cornwall.</b>',['Aunt Frances',"won't",'come','to Cornwall.'],["doesn't",'comes'],"<b>won't</b> + Grundform."],
  ['zf','I think you ___ (make) lots of new friends quickly.','wil',['gtf','spr'],['will make'],'<b>I think</b> → Vermutung → will future.'],
  ['zf','„My bag is so heavy!“ – „Wait, I ___ (carry) it for you.“','wil',['gtf','prp'],['will carry'],'Spontane Entscheidung → will future.'],
  ['zf','I’m sure Sid ___ (hate) his new home.','wil',['gtf','spr'],['will hate'],'<b>I’m sure</b> → Vermutung → will future.'],
  ['zf','Maybe it ___ (be) sunny tomorrow.','wil',['gtf','spr'],['will be'],'<b>maybe</b> → Vorhersage → will future.'],
  ['zf','We have bought the tickets. We ___ (watch) the London Marathon next Sunday.','gtf',['wil','spr'],['are going to watch'],'Tickets schon gekauft → fester Plan → going-to future.']]},
{t:'present perfect simple',ic:'✅',steps:[card('ppf'),
  ['mc','Wie bildest du das present perfect simple?','have / has + past participle','have / has + Grundform','was / were + past participle','had + Grundform'],
  ['form','past participle von <b>go</b>',['gone'],'go – went – <b>gone</b>'],
  ['form','past participle von <b>write</b>',['written'],'write – wrote – <b>written</b>'],
  ['bau','Bau den Satz: <b>Ich habe mir den Fuß verletzt.</b>',['I','have','hurt','my foot.'],['am','hurted'],'have + past participle (hurt – hurt – hurt). Das Objekt steht nach der Verbform.'],
  ['bau','Bau den Satz: <b>Ich bin noch nicht losgegangen.</b>',['I',"haven't",'left','yet.'],['am not','leave'],'Immer <b>have / has</b> – auch wenn es im Deutschen „bin“ heißt.'],
  ['zf','Gwen ___ (just / have) an idea.','ppf',['spa','prp'],['has just had'],'<b>just</b> → gerade erst abgeschlossen → present perfect. just steht direkt nach has.'],
  ['zf','___ (you / ever / watch) the London Marathon?','ppf',['spa','spr'],['Have you ever watched'],'<b>Have you ever …?</b> → present perfect.'],
  ['zf','The girls ___ (not leave) for school yet.','ppf',['spa','spr'],["haven't left"],'<b>not … yet</b> → noch nicht → present perfect.'],
  ['zf','Olivia ___ (buy) new running shoes. They’re still clean.','ppf',['spa','prp'],['has bought'],'Das Ergebnis ist jetzt sichtbar (die Schuhe sind noch sauber) → present perfect.']]},
{t:'present perfect oder simple past?',ic:'⚖️',steps:[['card','⚖️','present perfect oder simple past?',
  '<p>Im Deutschen kannst du beide Zeitformen oft beliebig verwenden. <b>Im Englischen nicht!</b></p>'
  +'<div class="zvs"><div><b>present perfect</b><span>have / has + past participle</span><ul><li>Ergebnis ist jetzt noch sichtbar oder spürbar</li><li>gerade erst (just) oder bereits (already) abgeschlossen</li><li>Zeitraum bis jetzt</li></ul><div class="zsig"><span>just</span><span>already</span><span>ever</span><span>never</span><span>yet</span><span>so far</span></div></div>'
  +'<div><b>simple past</b><span>2. Verbform</span><ul><li>Zeitraum ist schon abgeschlossen, z. B. gestern oder letztes Jahr</li></ul><div class="zsig"><span>yesterday</span><span>last week</span><span>2 days ago</span><span>when</span></div></div></div>'
  +'<div class="zh">Beispiele</div><ul class="zx"><li>She <mark>has never run</mark> in a real marathon.</li><li>Two months ago Ayla <mark>ran</mark> in her first half marathon.</li></ul>'],
  ['mc','Welches Signalwort gehört zum present perfect?','yet','yesterday','ago','last week'],
  ['mc','Welches Signalwort gehört zum simple past?','last year','so far','ever','already'],
  ['zf','She ___ (never / run) in a real marathon.','ppf',['spa','spr'],['has never run'],'<b>never</b> → Zeitraum bis jetzt → present perfect.'],
  ['zf','Last week Holly ___ (win) a race.','spa',['ppf','spr'],['won'],'<b>last week</b> → abgeschlossen → simple past.'],
  ['zf','Holly and Olivia ___ (interview) Ayla for the school magazine. Now lots of students can read about her.','ppf',['spa','prp'],['have interviewed'],'Das Ergebnis ist jetzt wichtig → present perfect.'],
  ['zf','So far, Jay ___ (not finish) his homework.','ppf',['spa','spr'],["hasn't finished"],'<b>so far</b> → bis jetzt → present perfect.'],
  ['zf','When she was eight, Ayla ___ (start) running.','spa',['ppf','spr'],['started'],'<b>when</b> → Zeitpunkt in der Vergangenheit → simple past.'],
  ['zf','I ___ (see) that film three days ago.','spa',['ppf','spr'],['saw'],'<b>ago</b> → simple past. see – saw – seen.'],
  ['zf','___ (you / do) your homework yet?','ppf',['spa','spr'],['Have you done'],'<b>yet</b> → present perfect. do – did – done.']]},
{t:'present perfect progressive',ic:'⏳',steps:[card('ppp'),
  ['mc','Gwen’s uncle has been living in Scotland ___ 1996.','since','for'],
  ['mc','Amber and Ethan have been chatting online ___ a few days now.','for','since'],
  ['bau','Bau den Satz: <b>Amber spricht schon seit Tagen über die Reise.</b>',['Amber','has','been','talking','about the trip','for days.'],['is','talks'],'have / has + <b>been</b> + -ing. Im Deutschen: Präsens + „schon“.'],
  ['bau','Frag auf Englisch: <b>Wie lange macht sie das schon?</b>',['How long','has','she','been','doing','that?'],['does','is'],'Fragewort + has + Subjekt + <b>been</b> + -ing.'],
  ['zf','Jay ___ (dance) all day.','ppp',['ppf','prp'],['has been dancing'],'<b>all day</b> → Dauer bis jetzt → present perfect progressive.'],
  ['zf','Gwen and Holly ___ (know) each other for a long time now.','ppf',['ppp','spr'],['have known'],'<b>know</b> ist keine Tätigkeit, sondern ein Zustand → kein -ing, sondern present perfect simple.'],
  ['zf','We ___ (wait) for the bus for twenty minutes – and it still isn’t here!','ppp',['ppf','prp'],['have been waiting'],'<b>for twenty minutes</b> + dauert noch an → present perfect progressive.'],
  ['zf','Amber ___ (chat) with Ethan at the moment.','prp',['ppp','spr'],['is chatting'],'<b>at the moment</b>, ohne „seit“ → passiert gerade → present progressive.']]},
{t:'if-Sätze Typ 1',ic:'🔀',steps:[['card','🔀','if-Sätze Typ 1',
  '<p>Was unter einer Bedingung <b>passieren wird</b>. Der Sprecher hält die Bedingung für erfüllbar – die Folge ist also wahrscheinlich.</p>'
  +'<div class="zh">So baust du sie</div><div class="zbau"><span>if-Satz: simple present</span><i>+</i><span>Hauptsatz: will future</span></div>'
  +'<ul class="zx"><li>If Jay <mark>becomes</mark> a famous dancer, he<mark>’ll earn</mark> a lot of money.</li><li>But if he <mark>drops</mark> out of school now, he <mark>won’t have</mark> many choices later.</li></ul>'
  +'<p class="zsm">Im Hauptsatz geht auch: can / must / should + Grundform oder der Imperativ: <i>If you need advice, have a look on the internet.</i></p>'
  +'<div class="falle">❗ Kein Komma, wenn der Hauptsatz vorne steht: <i>Jay’s parents won’t be happy if he leaves school before he’s 18.</i><br>❗ <b>if</b> = wenn / falls (Bedingung) · <b>when</b> = wenn (zeitlich)</div>'],
  ['mc','Welche Zeitform steht im if-Satz (Typ 1)?','simple present','will future','simple past','would + Grundform'],
  ['mc','Welcher Satz ist richtig?',"If it rains, we'll stay at home.","If it will rain, we'll stay at home.","If it rained, we'll stay at home.","If it will rain, we stay at home."],
  ['mc','if oder when? – He hates it ___ they do that. (Er hasst es, wenn sie das tun.)','when','if'],
  ['bau','Bau den Satz: <b>Wenn es regnet, bleiben wir zu Hause.</b>',['If','it','rains,',"we'll",'stay','at home.'],['will rain','stays'],'if-Satz: simple present · Hauptsatz: will future.'],
  ['zf','If Jay ___ (drop) out of school now, he won’t have many choices later.','spr',['wil','spa'],['drops'],'if-Satz Typ 1 → simple present (he → -s).'],
  ['zf','If Jay becomes a famous dancer, he ___ (earn) a lot of money.','wil',['spr','wou'],['will earn'],'Hauptsatz Typ 1 → will future.'],
  ['zf','Jay’s parents won’t be happy if he ___ (leave) school before he’s 18.','spr',['wil','spa'],['leaves'],'Auch wenn der if-Satz hinten steht: im if-Satz das simple present.'],
  ['zf','If you ___ (need) advice, have a look on the internet.','spr',['wil','spa'],['need'],'if-Satz → simple present. Der Hauptsatz ist hier ein Imperativ.']]},
{t:'if-Sätze Typ 2',ic:'💭',steps:[['card','💭','if-Sätze Typ 2',
  '<p>Was unter einer Bedingung <b>passieren könnte</b>. Der Sprecher hält die Bedingung für nicht oder nicht so einfach erfüllbar – die Folge ist eher unwahrscheinlich.</p>'
  +'<div class="zh">So baust du sie</div><div class="zbau"><span>if-Satz: simple past</span><i>+</i><span>Hauptsatz: would / could + Grundform</span></div><p class="zsm">Kurzform von would: <b>’d</b> (I’d, you’d, he’d …)</p>'
  +'<ul class="zx"><li>If I <mark>had</mark> the choice, I<mark>’d drop</mark> out of school.<br><small>Wenn ich die Wahl hätte, würde ich die Schule abbrechen.</small></li><li>If I <mark>didn’t have to</mark> go to school, I <mark>could dance</mark> all day.</li><li>If I <mark>were</mark> Jay, I<mark>’d take</mark> Shahid’s advice.</li></ul>'
  +'<div class="falle">❗ <b>would</b> nur im Hauptsatz! Im if-Satz steht immer das simple past.<br>Nach I / he / she / it geht <b>was</b> oder <b>were</b>: If I were / was rich, I’d …</div>'],
  ['mc','Welche Zeitform steht im if-Satz (Typ 2)?','simple past','simple present','would + Grundform','will future'],
  ['mc','Welcher Satz ist richtig?','If I had the choice, I would drop out of school.','If I would have the choice, I would drop out of school.','If I have the choice, I would drop out of school.','If I had the choice, I will drop out of school.'],
  ['zf','If I ___ (be) Jay, I’d take Shahid’s advice.','spa',['spr','wou'],['were','was'],'Typ 2: im if-Satz das simple past. Nach I geht were oder was.'],
  ['zf','If I didn’t have to go to school, I ___ (dance) all day.','wou',['wil','spa'],['would dance','could dance'],'Hauptsatz Typ 2 → would / could + Grundform.'],
  ['zf','If Shahid ___ (not work) as a model, he wouldn’t have so much money.','spa',['wou','spr'],["didn't work"],'<b>would</b> nie im if-Satz! → simple past.'],
  ['zf','If I ___ (have) more time, I would practise more.','spa',['wou','spr'],['had'],'Typ 2: im if-Satz das simple past.'],
  ['zf','If it ___ (rain) tomorrow, we’ll stay at home.','spr',['spa','wou'],['rains'],'Hauptsatz mit will → Typ 1 → im if-Satz das simple present.']]},
{t:'Alle Zeitformen – Generalprobe',ic:'🏁',steps:[['card','🧭','Zeitformen-Kompass','<p>Heute kommen alle Zeitformen gemischt. Achte auf die <b>Signalwörter</b> – sie verraten dir fast immer die Zeitform.</p><div class="zh">Tipp</div><ul><li>Erst das Signalwort suchen.</li><li>Dann die Zeitform antippen.</li><li>Dann den Bauplan denken und die Form schreiben.</li></ul>'],
  ['zf','Olivia ___ (go) to sax lessons on Tuesdays.','spr',['prp','spa'],['goes'],'Regelmäßig → simple present. go → goes.'],
  ['zf','Holly ___ (read) a magazine at the moment.','prp',['spr','ppp'],['is reading'],'<b>at the moment</b> → present progressive.'],
  ['zf','In 1985 my parents ___ (meet) in London.','spa',['ppf','spr'],['met'],'<b>in 1985</b> → abgeschlossen → simple past. meet – met – met.'],
  ['zf','I ___ (already / do) my homework.','ppf',['spa','prp'],['have already done'],'<b>already</b> → present perfect. do – did – done.'],
  ['zf','Amber ___ (chat) with Ethan since 10 o’clock.','ppp',['prp','spa'],['has been chatting'],'<b>since</b> + Tätigkeit bis jetzt → present perfect progressive.'],
  ['zf','The tickets are on my desk: next week we ___ (visit) the British Museum.','gtf',['wil','spr'],['are going to visit'],'Fester Plan → going-to future.'],
  ['zf','„The phone is ringing!“ – „I ___ (answer) it.“','wil',['gtf','prp'],['will answer'],'Spontane Entscheidung → will future.'],
  ['zf','If it ___ (be) sunny tomorrow, we’ll go to the beach.','spr',['wil','spa'],['is'],'Typ 1 → im if-Satz das simple present.'],
  ['zf','If I ___ (be) rich, I’d buy a horse.','spa',['spr','wou'],['were','was'],'Typ 2 → im if-Satz das simple past.']]}
];

// ---------- Grammatik (g:1) – hinter den Zeitformen angehängt. Reihenfolge NICHT ändern, Neues hinten anhängen. ----------
const G=q=>q.replace('___','<span class="zgap">___</span>');
L.push(
{g:1,t:'Reflexivpronomen und each other',ic:'🪞',steps:[['card','🪞','Reflexivpronomen und each other',
  '<p>Pronomen auf <b>-self / -selves</b> verwendest du, wenn das Objekt dieselbe Person ist wie das Subjekt – oder wenn du jemanden besonders hervorheben willst (selbst, allein).</p>'
  +'<table><thead><tr><th></th><th>Singular: -self</th><th>Plural: -selves</th></tr></thead><tbody><tr><td>1.</td><td>(I) my<b>self</b></td><td>(we) our<b>selves</b></td></tr><tr><td>2.</td><td>(you) your<b>self</b></td><td>(you) your<b>selves</b></td></tr><tr><td>3.</td><td>(he, she, it) him<b>self</b>, her<b>self</b>, it<b>self</b></td><td>(they) them<b>selves</b></td></tr></tbody></table>'
  +'<ul class="zx"><li>She taught <mark>herself</mark>. – dieselbe Person</li><li>Thanks, I wrote it <mark>myself</mark>. – selbst</li></ul>'
  +'<div class="zh">themselves oder each other?</div><p><b>each other</b> = einander, gegenseitig:<br><i>They’re looking at <mark>themselves</mark>.</i> (jeder sich selbst)<br><i>They’re looking at <mark>each other</mark>.</i> (sich gegenseitig)</p>'
  +'<div class="falle">❗ Viele Verben sind nur im Deutschen reflexiv, im Englischen ohne -self: feel (sich fühlen), meet (sich treffen), relax, remember, hurry, worry, decide, change, hide, imagine, sit down, look forward to.<br><i>How do you feel today?</i> – Wie fühlst du dich heute?</div>'],
  ['form',"I'm so angry I could hit ___.",['myself'],'I → <b>myself</b>'],
  ['form','Did you hurt ___? (du)',['yourself'],'you (du) → <b>yourself</b>'],
  ['form','We always enjoy ___.',['ourselves'],'we → <b>ourselves</b> (Plural: -selves)'],
  ['form',"Why can't you behave ___? (ihr)",['yourselves'],'you (ihr) → <b>yourselves</b> (Plural: -selves)'],
  ['mc',G("Don't worry about the boys. They can look after ___."),'themselves','each other','theirselves','themself'],
  ['mc',G('Holly and Olivia are best friends. They phone ___ every day.'),'each other','themselves','ourselves'],
  ['mc','„Wie fühlst du dich heute?“ – Wie heißt das auf Englisch?','How do you feel today?','How do you feel yourself today?','How feel you yourself today?'],
  ['mc','„Ich freue mich auf das Wochenende.“ – Wie heißt das auf Englisch?',"I'm looking forward to the weekend.","I'm looking myself forward to the weekend.","I'm looking forward myself to the weekend."],
  ['form','Wow, that’s a cool song. – Thanks, I wrote it ___. (selbst)',['myself'],'Verstärkend: myself = <b>selbst</b>.']]},
{g:1,t:'Steigerung der Adjektive',ic:'📈',steps:[['card','📈','Steigerung der Adjektive',
  '<p>Wie du steigerst, hängt von der <b>Zahl der Silben</b> ab.</p>'
  +'<div class="zh">-er / -est</div><p class="zsm">einsilbige Adjektive und zweisilbige auf -y</p>'
  +'<table><tbody><tr><td>hard</td><td>hard<b>er</b></td><td>the hard<b>est</b></td></tr><tr><td>big</td><td>big<b>ger</b></td><td>the big<b>gest</b></td></tr><tr><td>nice</td><td>nic<b>er</b></td><td>the nic<b>est</b></td></tr><tr><td>easy</td><td>eas<b>ier</b></td><td>the eas<b>iest</b></td></tr><tr><td>funny</td><td>funn<b>ier</b></td><td>the funn<b>iest</b></td></tr></tbody></table>'
  +'<p class="zsm">big: Endkonsonant nach kurzem Vokal verdoppeln · nice: stummes -e fällt weg · easy: Konsonant + y → i (außer: shy)</p>'
  +'<div class="zh">more / most</div><p class="zsm">fast alle anderen zweisilbigen und alle mehrsilbigen Adjektive</p>'
  +'<table><tbody><tr><td>awful</td><td><b>more</b> awful</td><td>the <b>most</b> awful</td></tr><tr><td>interesting</td><td><b>more</b> interesting</td><td>the <b>most</b> interesting</td></tr></tbody></table>'
  +'<div class="falle">❗ Zweisilbige auf -le, -ow, -er mit -er / -est: simple – simpler – the simplest · narrow – narrower – the narrowest · clever – cleverer – the cleverest<br>❗ Unregelmäßig: good – better – the best · bad – worse – the worst</div>'],
  ['form','1. Steigerung von <b>big</b>',['bigger'],'Kurzer Vokal → Endkonsonant verdoppeln: big → bi<b>gg</b>er.'],
  ['form','2. Steigerung von <b>funny</b>',['the funniest','funniest'],'Konsonant + y → i: funny → the funn<b>iest</b>.'],
  ['form','1. Steigerung von <b>interesting</b>',['more interesting'],'Mehrsilbig → <b>more</b> interesting.'],
  ['form','2. Steigerung von <b>good</b>',['the best','best'],'Unregelmäßig: good – better – <b>the best</b>.'],
  ['form','1. Steigerung von <b>bad</b>',['worse'],'Unregelmäßig: bad – <b>worse</b> – the worst.'],
  ['mc','Wie steigerst du <b>clever</b>?','cleverer – the cleverest','more clever – the most clever','cleverest – the cleverer'],
  ['mc','1. Steigerung von <b>nice</b>?','nicer','niceer','more nice'],
  ['mc','easy – easier – …','the easiest','the most easy','the easyest']]},
{g:1,t:'Vergleiche: as … as und than',ic:'🟰',steps:[['card','🟰','Vergleiche: as … as und than',
  '<div class="zh">gleich</div><div class="zbau"><span>as</span><i>+</i><span>Grundform</span><i>+</i><span>as</span></div><p><i>The River Severn is <mark>as long as</mark> the River Neckar.</i> – genauso lang wie</p>'
  +'<div class="zh">verschieden</div><div class="zbau"><span>not as</span><i>+</i><span>Grundform</span><i>+</i><span>as</span></div><p><i>Wales <mark>isn’t as big as</mark> England.</i> – nicht so groß wie</p>'
  +'<div class="zbau"><span>1. Steigerung</span><i>+</i><span>than</span></div><p><i>Wales is <mark>bigger than</mark> Northern Ireland.</i> – größer als<br><i>Is climbing <mark>more dangerous than</mark> gorge scrambling?</i></p>'
  +'<div class="falle">❗ Verwechsle nicht <b>than</b> (als) und <b>then</b> (dann)!</div>'],
  ['mc',G('The River Severn is ___ the River Neckar. (genauso lang wie)'),'as long as','as long than','longer as','so long like'],
  ['form','Wales is ___ (big) than Northern Ireland.',['bigger'],'1. Steigerung + <b>than</b>: bigger than.'],
  ['form','Wales isn’t ___ England. (nicht so groß wie)',['as big as'],'not <b>as</b> + Grundform + <b>as</b>.'],
  ['form','Is climbing ___ (dangerous) than gorge scrambling?',['more dangerous'],'Mehrsilbig → <b>more</b> dangerous than.'],
  ['mc',G('than oder then? – Olivia is faster ___ Holly.'),'than','then'],
  ['mc',G('than oder then? – First we had lunch, ___ we went to the museum.'),'then','than'],
  ['bau','Bau den Satz: <b>Mein Bruder ist älter als ich.</b>',['My brother','is','older','than','me.'],['then','more old'],'1. Steigerung + <b>than</b> (als).'],
  ['mc','Welcher Satz ist richtig?','This book is as good as the film.','This book is as good than the film.','This book is so good like the film.']]},
{g:1,t:'some, any und no',ic:'🍪',steps:[['card','🍪','some, any und no',
  '<p>Mit some und any sagst du, dass etwas da ist, ohne die genaue Menge zu nennen.</p>'
  +'<div class="zh">some</div><ul><li>in positiven Aussagen: <i>There are <mark>some</mark> old toys in Dave’s bedroom.</i></li><li>in höflichen Bitten, Angeboten oder Vorschlägen, wenn du ein Ja erwartest: <i>Would you like <mark>some</mark> cheese?</i></li></ul>'
  +'<div class="zh">any</div><ul><li>in Fragen: <i>Have you got <mark>any</mark> DVDs or books to sell?</i></li><li>zur Verneinung: <i>Luke hasn’t got <mark>any</mark> money for new shoes.</i></li></ul>'
  +'<div class="zh">no = not … any („kein“)</div><p><i>There aren’t any skates here.</i> = <i>There are <mark>no</mark> skates here.</i></p>'
  +'<div class="falle">❗ Im Deutschen oft ohne Mengenwort: „Ich brauche Geld.“ = <i>I need <b>some</b> money.</i> · „Haben Sie DVDs?“ = <i>Have you got <b>any</b> DVDs?</i></div>'],
  ['mc',G('There are ___ old toys in Dave’s bedroom.'),'some','any'],
  ['mc',G('Have you got ___ DVDs or books to sell?'),'any','some'],
  ['mc',G('Luke hasn’t got ___ money for new shoes.'),'any','some','no'],
  ['mc',G('Would you like ___ cheese? – Yes, please.'),'some','any'],
  ['form',"There aren't any skates here. = There are ___ skates here.",['no'],'not … any = <b>no</b>'],
  ['mc','„Ich brauche Geld.“ – Wie heißt das auf Englisch?','I need some money.','I need any money.','I need money some.'],
  ['bau','Verneine: <b>Jay has got some money.</b>',['Jay',"hasn't got",'any','money.'],['some','has got'],'Verneinung → <b>any</b>.']]},
{g:1,t:'somebody, anything, nowhere …',ic:'🧩',steps:[['card','🧩','Zusammensetzungen mit some, any, every, no',
  '<table><thead><tr><th></th><th>-body / -one</th><th>-thing</th><th>-where</th></tr></thead><tbody>'
  +'<tr><td>some</td><td>somebody / someone<br><small>jemand</small></td><td>something<br><small>etwas</small></td><td>somewhere<br><small>irgendwo</small></td></tr>'
  +'<tr><td>any</td><td>anybody / anyone</td><td>anything</td><td>anywhere</td></tr>'
  +'<tr><td>every</td><td>everybody / everyone<br><small>jeder, alle</small></td><td>everything<br><small>alles</small></td><td>everywhere<br><small>überall</small></td></tr>'
  +'<tr><td>no</td><td>nobody / no one<br><small>niemand</small></td><td>nothing<br><small>nichts</small></td><td>nowhere<br><small>nirgends</small></td></tr></tbody></table>'
  +'<p class="zsm">some-Formen wie some (positive Aussagen, Bitten), any-Formen wie any (Fragen, Verneinung).</p>'
  +'<ul class="zx"><li>I’m hungry. I need <mark>something</mark> to eat.</li><li>Did you ask <mark>anyone</mark>?</li><li>There’s <mark>nowhere</mark> to sit.</li></ul>'
  +'<div class="falle">❗ <i>Everybody in my class likes London.</i> = (ausnahmslos) jeder · <i>Anybody can visit Tate Britain.</i> = jeder x-beliebige<br>❗ <b>no one</b> wird getrennt geschrieben.<br>❗ Nach everybody / anybody meist Plural: <i>Everybody pays for <b>their</b> own Oyster card.</i></div>'],
  ['mc',G("I'm hungry. I need ___ to eat."),'something','anything','nothing'],
  ['form','Did you ask ___? (irgendjemanden)',['anyone','anybody'],'Frage → <b>any</b>one / <b>any</b>body.'],
  ['form',"He hasn't got ___! (irgendetwas)",['anything'],'Verneinung → <b>any</b>thing.'],
  ['form','There are people ___. (überall)',['everywhere'],'überall = <b>everywhere</b>'],
  ['form',"There's ___ to sit. (nirgendwo)",['nowhere'],'nirgends, nirgendwo = <b>nowhere</b>'],
  ['mc',G('The British Museum costs ___. (nichts)'),'nothing','anything','something'],
  ['mc','„Jeder (x-beliebige) kann Tate Britain besuchen.“','Anybody can visit Tate Britain.','Somebody can visit Tate Britain.','Nobody can visit Tate Britain.'],
  ['mc','Wie schreibst du „niemand“ richtig?','no one (getrennt)','noone (zusammen)'],
  ['mc',G('Everybody pays for ___ own Oyster card.'),'their','our','your']]},
{g:1,t:'much, many, a lot of, a few, a little',ic:'🧮',steps:[['card','🧮','Mengenwörter',
  '<table><tbody><tr><td><b>a lot of / lots of</b></td><td>viel, viele – vor allen Nomen, in Aussagen und Fragen</td></tr>'
  +'<tr><td><b>much</b></td><td>vor nicht zählbaren Nomen (money) – vor allem in Fragen und Verneinung</td></tr>'
  +'<tr><td><b>many</b></td><td>vor zählbaren Nomen im Plural (DVDs) – vor allem in Fragen und Verneinung</td></tr>'
  +'<tr><td><b>a few / a couple of</b></td><td>ein paar – vor zählbaren Nomen im Plural (a couple of oft = genau zwei)</td></tr>'
  +'<tr><td><b>a little</b></td><td>ein bisschen – vor nicht zählbaren Nomen</td></tr></tbody></table>'
  +'<ul class="zx"><li><mark>How much</mark> money do you want for that bike?</li><li><mark>How many</mark> DVDs have you got? – I haven’t got <mark>many</mark> DVDs.</li><li>Jay has got <mark>a little</mark> time.</li></ul>'
  +'<div class="falle">❗ Kurze Antworten ohne Nomen und ohne of: <i>Not many. · Not much. · A lot. · Lots. · Yes, I’ve got a few. · Yes, I’ve got a couple.</i></div>'],
  ['mc',G('How ___ money do you want for that bike?'),'much','many'],
  ['mc',G('How ___ DVDs have you got?'),'many','much'],
  ['mc',G("I haven't got ___ DVDs."),'many','much'],
  ['mc',G('We drink ___ orange juice at home.'),'a lot of','many','a few'],
  ['mc',G('Jay has got ___ time.'),'a little','a few','many'],
  ['mc',G("I'm at the flea market with ___ friends."),'a few','a little','much'],
  ['mc','How many books have you got? – (nicht viele)','Not many.','Not much.','Not a lot of.'],
  ['mc','How much money have you got? – (viel)','A lot.','A lot of.','Many.']]},
{g:1,t:'can, may, must, mustn’t, needn’t, have to',ic:'🚦',steps:[['card','🚦','Modalverben',
  '<table><tbody><tr><td>Erlaubnis</td><td><b>can</b> / <b>may</b> (höflicher)<br><i>May I have my tablet back, please?</i></td></tr>'
  +'<tr><td>Verbot</td><td><b>can’t</b> / <b>mustn’t</b><br><i>You mustn’t talk to Holly like that.</i></td></tr>'
  +'<tr><td>(Un)fähigkeit</td><td><b>can</b> / <b>can’t</b><br><i>Holly can skate fast.</i></td></tr>'
  +'<tr><td>Notwendigkeit</td><td><b>must</b> / <b>have to</b><br><i>I must fix the pipe.</i></td></tr>'
  +'<tr><td>keine Notwendigkeit</td><td><b>needn’t</b> / <b>don’t have to</b><br><i>You needn’t buy candles. I’ve got some.</i></td></tr></tbody></table>'
  +'<p class="zsm">Immer + Vollverb in der <b>Grundform</b>. In allen Personen gleich – nur have to: he / she / it <b>has to</b> / <b>doesn’t have to</b>.<br>must = aus Sicht des Sprechers · have to = jemand anderes verlangt es, Regeln und Gesetze.</p>'
  +'<div class="falle">❗ You must … = Du musst … · You <b>mustn’t</b> … = Du <b>darfst nicht</b> … · You <b>needn’t</b> … = Du musst nicht / brauchst nicht …<br>❗ Wortstellung: <i>We can watch a film.</i> = Wir dürfen uns einen Film ansehen.</div>'],
  ['mc','„Du darfst nicht so mit Holly reden.“',"You mustn't talk to Holly like that.","You needn't talk to Holly like that.","You don't must talk to Holly like that."],
  ['mc','„Du brauchst keine Kerzen zu kaufen.“',"You needn't buy candles.","You mustn't buy candles.","You don't need buy candles."],
  ['mc','„Darf ich mein Tablet zurückhaben, bitte?“ (höflich)','May I have my tablet back, please?','Must I have my tablet back, please?','May I to have my tablet back, please?'],
  ['form','Luke ___ look everything up on the internet. (muss nicht – have to)',["doesn't have to"],'3. Person Singular: <b>doesn’t have to</b>.'],
  ['mc',G('Where’s my phone? I ___ talk to Olivia! (Ich muss unbedingt …)'),'must','need','mustn’t'],
  ['bau','Bau den Satz: <b>Wir dürfen uns einen Film ansehen.</b>',['We','can','watch','a film.'],['watching','to watch'],'Modalverb + <b>Grundform</b>, direkt dahinter.'],
  ['bau','Bau den Satz: <b>Ich muss in die Stadt, um ein Geschenk zu kaufen.</b>',['I','must','go','into town','to buy','a present.'],['need','buying'],'Nach dem Modalverb steht immer ein Vollverb (go).']]},
{g:1,t:'should, shouldn’t und could',ic:'💡',steps:[['card','💡','should, shouldn’t und could',
  '<table><tbody><tr><td><b>should</b></td><td>sollte(n)</td></tr><tr><td><b>shouldn’t</b></td><td>sollte(n) nicht</td></tr><tr><td><b>could</b></td><td>könnte(n)</td></tr></tbody></table>'
  +'<p class="zsm">Wie die anderen Modalverben: in allen Personen gleich, danach immer ein Vollverb in der <b>Grundform</b>.</p>'
  +'<ul class="zx"><li>Mr Elliot <mark>could look</mark> for help on the internet. – könnte … suchen</li><li>They <mark>should ask</mark> their parents for advice. – sollten … fragen</li><li>You <mark>shouldn’t try</mark> to fix everything yourself. – solltest nicht versuchen</li></ul>'],
  ['mc','„Sie sollten ihre Eltern um Rat fragen.“','They should ask their parents for advice.','They could ask their parents for advice.','They should to ask their parents for advice.'],
  ['mc','„Herr Elliot könnte im Internet nach Hilfe suchen.“','Mr Elliot could look for help on the internet.','Mr Elliot should look for help on the internet.','Mr Elliot coulds look for help on the internet.'],
  ['form','„Du solltest nicht versuchen, alles selbst zu reparieren.“<br>You ___ try to fix everything yourself.',["shouldn't"],'sollte nicht = <b>shouldn’t</b>'],
  ['bau','Bau den Satz: <b>Du solltest Shahid um Rat fragen.</b>',['You','should','ask','Shahid','for advice.'],['asks','to ask'],'should + <b>Grundform</b>.'],
  ['mc',G('You look tired. You ___ go to bed.'),'should','shouldn’t'],
  ['mc',G('It’s very cold. You ___ go out without a jacket.'),'shouldn’t','should']]},
{g:1,t:'Indirekte Rede',ic:'💬',steps:[['card','💬','Indirekte Rede (Einleitung im simple present)',
  '<p>Mit der indirekten Rede berichtest du, was jemand sagt.</p>'
  +'<div class="zbau"><span>says / writes / tells sb / promises</span><i>+</i><span>(that)</span><i>+</i><span>Nebensatz</span></div>'
  +'<ul><li>Die <b>Zeitform bleibt</b> gleich, wenn das Einleitungsverb im simple present steht.</li><li><b>that</b> kann wegfallen. Nach that steht <b>kein Komma</b>.</li><li><b>Pronomen, Zeit- und Ortsangaben</b> ändern sich: here → there, these → those, this → that.</li><li>Auch Verben können sich ändern: come → go, bring → take.</li></ul>'
  +'<ul class="zx"><li>"It’s very hot in Cornwall." → Dave <mark>says that</mark> it’s very hot in Cornwall.</li><li>"You should look at these photos." → He tells <mark>us</mark> that <mark>we</mark> should look at <mark>those</mark> photos.</li><li>"You must bring your swimming things!" → He tells us that we must <mark>take</mark> our swimming things.</li></ul>'],
  ['mc','"It’s very hot in Cornwall." → Dave says that …','it’s very hot in Cornwall.','it was very hot in Cornwall.','it’s very hot in here.'],
  ['mc',G('"There’s a lot of ancient history here." → He says that there’s a lot of ancient history ___.'),'there','here'],
  ['mc',G('"You should look at these photos." → He tells us that we should look at ___ photos.'),'those','these'],
  ['form',"\"I can't wait for you to come here.\" → He says that he can't wait for us to ___ there.",['go'],'come → <b>go</b>, here → there'],
  ['form','"You must bring your swimming things!" → He tells us that we must ___ our swimming things.',['take'],'bring → <b>take</b>'],
  ['form','"I hope you aren’t having too much fun without me." → He says he hopes we aren’t having too much fun without ___.',['him'],'me → <b>him</b> (Pronomen ändern sich).'],
  ['mc','Wo steht ein Komma?','nirgends: He says that it’s hot.','He says, that it’s hot.','He says that, it’s hot.'],
  ['bau','"I’ve just got back from the beach." → <b>Er erzählt mir, dass …</b>',['He','tells me','that',"he's",'just got back','from the beach.'],["I've",'says me'],'Pronomen ändern sich: I → <b>he</b>. Die Zeitform bleibt.']]},
{g:1,t:'Nebensätze: after, because, until …',ic:'🔗',steps:[['card','🔗','Nebensätze mit Konjunktionen',
  '<table><tbody><tr><td><b>after</b></td><td>nachdem</td></tr><tr><td><b>as soon as</b></td><td>sobald</td></tr><tr><td><b>before</b></td><td>bevor, ehe, vor</td></tr><tr><td><b>until</b></td><td>bis</td></tr><tr><td><b>when</b></td><td>wenn</td></tr><tr><td><b>whenever</b></td><td>jedes Mal, wenn</td></tr><tr><td><b>because</b></td><td>weil</td></tr><tr><td><b>like</b></td><td>als ob</td></tr></tbody></table>'
  +'<ul class="zx"><li><mark>After</mark> I spoke to my friend, I felt much better.</li><li>Lauren wrote to an agony aunt <mark>because</mark> she had a problem.</li></ul>'
  +'<div class="falle">❗ Im Englischen bleibt die Reihenfolge Subjekt – Verb – Objekt auch im Nebensatz: <i>After I <b>spoke</b> to my friend …</i> – „Nachdem ich mit meinem Freund gesprochen <b>hatte</b> …“<br>❗ Nebensatz vorne → <b>Komma</b>. Hauptsatz vorne → <b>kein Komma</b>.</div>'],
  ['mc','„weil“ heißt …','because','after','until','like'],
  ['mc','„sobald“ heißt …','as soon as','whenever','before','until'],
  ['mc','„jedes Mal, wenn“ heißt …','whenever','when','as soon as','after'],
  ['form','Never give your address ___ you’ve really met your new friend face-to-face. (bis)',['until'],'bis = <b>until</b>'],
  ['form','Ask your parents ___ you need advice. (wenn)',['when'],'wenn = <b>when</b>'],
  ['mc','Welcher Satz ist richtig?','After I spoke to my friend, I felt much better.','After I to my friend spoke, I felt much better.','After I spoke to my friend I felt much better.'],
  ['mc','Lauren wrote to an agony aunt … because she had a problem. – Komma?','kein Komma (der Hauptsatz steht vorne)','Komma vor because'],
  ['bau','Bau den Satz: <b>Nachdem ich mit meinem Freund gesprochen hatte, fühlte ich mich viel besser.</b>',['After','I spoke','to my friend,','I felt','much better.'],['spoke I','felt I'],'Auch im Nebensatz: Subjekt – Verb – Objekt. Nebensatz vorne → Komma.']]}
);
// Kompass: alle Zeitformen auf dem Zeitstrahl
const K=[['⏪','Vergangenheit',['spa']],['🌉','Brücke: Vergangenheit → jetzt',['ppf','ppp']],['📍','Gegenwart',['spr','prp']],['🚀','Zukunft',['gtf','wil']]];
window.EN={id:'eng7-zf',fach:'eng7',name:'Zeitformen',Z,K,card,lessons:L};
})();
