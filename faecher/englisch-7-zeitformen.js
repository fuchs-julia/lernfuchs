// Englisch · Klasse 7 – Zeitformen- und Grammatik-Training (Sprache: durchgehender Kurs, keine Klassenarbeit)
// Quelle: Grammatik-Übersichten Englisch Klasse 5 (G14, G16–G18, G22, G28), Klasse 6 (G1–G3, G6, G8, G12, Liste der unregelmäßigen Verben),
// Klasse 7 (G1–G6, past progressive). Grammatik: Kl. 5 G23–G27, Grundlagen Kl. 5 G1–G21, Kl. 6 G4, G5, G7, Nebensätze, G10–G12, Kl. 7 G3.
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
  pap:{n:'past progressive',ic:'🎬',zeit:'Vergangenheit',kurz:'war gerade dabei, als …',
    bau:['was / were|+|Grundform + <b>-ing</b>'],
    wann:['eine Handlung war in der Vergangenheit gerade im Verlauf, als etwas Neues einsetzte','die neu eintretende Handlung steht im <b>simple past</b>'],
    sig:['when','while'],
    bsp:['Gwen <mark>was running</mark> when … – Dies tat sie gerade, als …','Holly <mark>was looking</mark> for souvenirs when she <b>found</b> the Loch Ness monsters.','While Holly <mark>was looking</mark> for souvenirs, she <b>found</b> the Loch Ness monsters.'],
    falle:'Das past progressive gibt es im Deutschen nicht. Du kannst es mit „gerade dabei sein, etwas zu tun“ oder mit „während“ wiedergeben.'},
  wou:{n:'would / could + Grundform'}
};
const chips=l=>l.split('|').map(x=>x==='+'?'<i>+</i>':`<span>${x}</span>`).join('');
const card=id=>{const z=Z[id];return['card',z.ic,z.n,
  `<div class="zh">So baust du sie</div>${z.bau.map(b=>`<div class="zbau">${chips(b)}</div>`).join('')}${z.neg?`<p class="zsm">Verneint: ${z.neg}<br>Frage: ${z.fra}</p>`:''}`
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

// ---------- Grundlagen aus Klasse 5 (g:2) – hinten angehängt. Reihenfolge NICHT ändern. ----------
L.push(
{g:2,t:'be: am, is, are',ic:'👋',steps:[['card','👋','be: am, is, are',
  '<table><thead><tr><th></th><th>Langform</th><th>Kurzform</th><th>verneint</th></tr></thead><tbody><tr><td>I</td><td>am</td><td>I’m</td><td>I’m not</td></tr><tr><td>you</td><td>are</td><td>you’re</td><td>you aren’t</td></tr><tr><td>he / she / it</td><td>is</td><td>he’s …</td><td>he isn’t …</td></tr><tr><td>we / you / they</td><td>are</td><td>we’re …</td><td>we aren’t …</td></tr></tbody></table>'
  +'<div class="zh">Fragen und Kurzantworten</div><p>Subjekt und Verb tauschen die Plätze: <i>Luke is from Greenwich. → <mark>Is Luke</mark> from Greenwich?</i></p><p><i>Yes, he <b>is</b>.</i> (mit yes: Langform) · <i>No, he <b>isn’t</b>.</i> (mit no: Kurzform)</p>'
  +'<div class="falle">❗ Bei am geht keine Kurzform mit not: <i>I’m not English.</i><br>❗ Sachen und Tiere sind <b>it</b> – kennst du das Tier beim Namen, nimmst du he oder she: <i>This is Sherlock. <b>He’s</b> a nice dog.</i></div>'],
  ['mc','Kurzform von „I am not“?',"I'm not","I amn't","I'm n't"],
  ['mc',G('She ___ here. (ist nicht)'),"isn't","aren't","not is"],
  ['form','We ___ from Greenwich. (sind)',['are'],'we → <b>are</b>'],
  ['mc','Is he from Greenwich? – Ja.','Yes, he is.',"Yes, he's.",'Yes, is he.'],
  ['mc','Are they your friends? – Nein.',"No, they aren't.",'No, they not are.',"No, they isn't."],
  ['bau','Frag auf Englisch: <b>Ist Luke aus Greenwich?</b>',['Is','Luke','from Greenwich?'],['Does','are'],'Frage mit be: Verb und Subjekt tauschen die Plätze.'],
  ['mc',G('This is Sherlock, our dog. ___ a nice dog.'),"He's","It's","Its"]]},
{g:2,t:'Fragen mit Fragewörtern und do / does',ic:'❓',steps:[['card','❓','Fragen mit Fragewörtern',
  '<table><tbody><tr><td><b>Where …?</b></td><td>Wo …? / Woher …? (where … from)</td></tr><tr><td><b>Who …?</b></td><td>Wer …?</td></tr><tr><td><b>What …?</b></td><td>Was …?</td></tr><tr><td><b>When …?</b></td><td>Wann …?</td></tr><tr><td><b>Why …?</b></td><td>Warum …?</td></tr><tr><td><b>How …? / How old …?</b></td><td>Wie …? / Wie alt …?</td></tr></tbody></table>'
  +'<div class="zh">Mit anderen Verben als be, can, have got</div><div class="zbau"><span>Fragewort</span><i>+</i><span>do / does</span><i>+</i><span>Subjekt</span><i>+</i><span>Vollverb</span></div><p><i>When <mark>does</mark> Olivia <mark>go</mark> to sax lessons?</i></p>'
  +'<div class="falle">❗ where heißt nicht „wer“, who heißt nicht „wo“.<br>❗ Fragst du nach dem <b>Subjekt</b>, kein do: <i>Who likes you?</i> (Wer mag dich?) – aber: <i>Who do you like?</i> (Wen magst du?)<br>❗ Nie do / does mit be oder can: <i>Are you in the kitchen?</i> · <i>Can she play tennis?</i></div>'],
  ['mc','„Wer ist immer ruhig?“','Who is always quiet?','Where is always quiet?','Who does is always quiet?'],
  ['mc',G("___ are you from? – I'm from Greenwich."),'Where','Who','What'],
  ['mc',G("___ old are you, Dave? – I'm eleven."),'How','What','Who'],
  ['bau','Frag auf Englisch: <b>Wann geht Olivia zum Saxofonunterricht?</b>',['When','does','Olivia','go','to sax lessons?'],['goes','do'],'Fragewort + <b>does</b> + Subjekt + <b>Grundform</b>.'],
  ['mc','„Wer mag dich?“','Who likes you?','Who does like you?','Who do you like?'],
  ['mc','„Wen magst du?“','Who do you like?','Who likes you?','Who you like?'],
  ['mc','Welche Frage ist richtig?','Are you in the kitchen?','Do you be in the kitchen?','Does you are in the kitchen?'],
  ['mc','Welche Frage ist richtig?','Can she play tennis?','Does she can play tennis?','Do she can play tennis?']]},
{g:2,t:'my, your, his … und Luke’s',ic:'🏷️',steps:[['card','🏷️','Possessivbegleiter und s-Genitiv',
  '<table><tbody><tr><td>I</td><td><b>my</b></td><td>mein</td></tr><tr><td>you</td><td><b>your</b></td><td>dein</td></tr><tr><td>he</td><td><b>his</b></td><td>sein</td></tr><tr><td>she</td><td><b>her</b></td><td>ihr</td></tr><tr><td>it</td><td><b>its</b></td><td>sein</td></tr><tr><td>we</td><td><b>our</b></td><td>unser</td></tr><tr><td>you</td><td><b>your</b></td><td>euer / Ihr</td></tr><tr><td>they</td><td><b>their</b></td><td>ihr</td></tr></tbody></table>'
  +'<p class="zsm">Nur eine Form: my sister – my brother – my parents. Nicht immer wie im Deutschen: <i>Das Mädchen … Seine Familie …</i> = <i><b>Her</b> family …</i></p>'
  +'<div class="zh">s-Genitiv</div><ul><li><b>’s</b>: Luke’s house, the girl’s house</li><li>Nomen auf -s: nur <b>’</b>: the Elliots’ house, the girls’ house</li><li>mehrere Namen: ’s nur beim letzten: Luke and Dave’s teacher</li></ul>'
  +'<div class="falle">❗ <b>you’re</b> (= you are) ≠ <b>your</b> · <b>it’s</b> (= it is) ≠ <b>its</b><br><i>It’s a nice house. Its door is green.</i></div>'],
  ['mc',G('This is Pia. ___ name is Pia.'),'Her','His',"She's"],
  ['mc',G('Sherlock is ___ dog, Luke and Jamie. (euer)'),'your','their','our'],
  ['mc',G("It's a nice house. ___ door is green."),'Its',"It's"],
  ['mc',G('___ a nice dog. (Du bist)'),"You're",'Your'],
  ['mc','„Das Mädchen ist nett. Seine Familie ist in London.“','The girl is nice. Her family is in London.','The girl is nice. Its family is in London.','The girl is nice. His family is in London.'],
  ['form','das Haus von Luke: ___ house',["Luke's"],'Name + <b>’s</b>'],
  ['form','das Haus der Elliots: the ___ house',["Elliots'"],'Nomen auf -s: nur ein Apostroph <b>’</b>'],
  ['mc','„Mr Swindon ist der Lehrer von Luke und Dave.“',"Mr Swindon is Luke and Dave's teacher.","Mr Swindon is Luke and Daves teacher.","Mr Swindon is the teacher's Luke and Dave."]]},
{g:2,t:'me, him, her, us, them',ic:'👉',steps:[['card','👉','Objektformen der Personalpronomen',
  '<table><thead><tr><th>Subjekt</th><th>Objekt</th></tr></thead><tbody><tr><td>I</td><td><b>me</b></td></tr><tr><td>you</td><td><b>you</b></td></tr><tr><td>he</td><td><b>him</b></td></tr><tr><td>she</td><td><b>her</b></td></tr><tr><td>it</td><td><b>it</b></td></tr><tr><td>we</td><td><b>us</b></td></tr><tr><td>you</td><td><b>you</b></td></tr><tr><td>they</td><td><b>them</b></td></tr></tbody></table>'
  +'<p>Die Objektform brauchst du, wenn das Pronomen Objekt ist (Wem? Wen oder was?): <i>I love rabbits. – Rabbits love <mark>me</mark>.</i></p>'
  +'<div class="falle">❗ Nur eine Objektform: <i>Can you help me?</i> (mir) · <i>Look at me.</i> (mich)<br>❗ Deutsches „sie / Sie“: she · it (die Katze) · her · you (Höflichkeit) · them</div>'],
  ['form','Rabbits love ___. (mich)',['me'],'I → <b>me</b>'],
  ['form','I like ___. (ihn)',['him'],'he → <b>him</b>'],
  ['form','Can I talk to ___? (mit ihr)',['her'],'she → <b>her</b>'],
  ['form','Holly can come with ___. (uns)',['us'],'we → <b>us</b>'],
  ['form','You can see ___ in the park. (sie – mehrere)',['them'],'they → <b>them</b>'],
  ['mc','„Kannst du mir helfen?“','Can you help me?','Can you help I?','Can you help my?'],
  ['mc',G('This is a cat. ___ is black. (Sie)'),'It','She','Her'],
  ['mc',G("I can't hear ___, Mr Swindon. (Sie)"),'you','them','her']]},
{g:2,t:'have got',ic:'🎒',steps:[['card','🎒','have got',
  '<div class="zbau"><span>I / you / we / they</span><i>+</i><span>have got (’ve got)</span></div><div class="zbau"><span>he / she / it</span><i>+</i><span><b>has</b> got (’s got)</span></div>'
  +'<p class="zsm">Verneint: not steht <b>zwischen</b> have und got: <i>Holly <b>hasn’t got</b> her lucky charm.</i><br>Frage: <b>Have / Has</b> + Subjekt + <b>got</b>: <i>Has she got a blue school uniform? – Yes, she has. / No, she hasn’t.</i></p>'
  +'<div class="falle">❗ Nicht: <i>We’ven’t got a pet.</i> Richtig: <i>We <b>haven’t got</b> a pet.</i><br>❗ have got: <i>Have you got time today?</i> · have als Vollverb mit do: <i>Do you have fun at school?</i></div>'],
  ['form','She ___ two guinea pigs. (hat – have got)',['has got'],'she → <b>has got</b>'],
  ['mc',G('We ___ a pet.'),"haven't got","'ven't got","don't have got"],
  ['bau','Verneine: <b>Holly has got her lucky charm.</b>',['Holly',"hasn't got",'her lucky charm.'],["haven't got","doesn't"],'he / she / it → <b>hasn’t got</b>.'],
  ['bau','Frag auf Englisch: <b>Hat er einen Bruder?</b>',['Has','he','got','a brother?'],['Does','have'],'<b>Has</b> + Subjekt + <b>got</b>?'],
  ['mc','Have you got a pen? – Ja.','Yes, I have.','Yes, I have got.',"Yes, I've."],
  ['mc','Has she got green pens? – Nein.',"No, she hasn't.","No, she haven't.","No, she doesn't."]]},
{g:2,t:'Plural und there is / there are',ic:'🐭',steps:[['card','🐭','Plural und there is / there are',
  '<div class="zh">Plural</div><p>Fast immer <b>+ s</b>: a dog – two dog<b>s</b>.<br>Ausnahmen: a family – two famil<b>ies</b>, a hobby – two hobb<b>ies</b>. Unregelmäßig: mouse – <b>mice</b>.</p>'
  +'<div class="zh">there is / there are</div><p>= es gibt, da ist / da sind</p><table><tbody><tr><td>Singular</td><td><i>There <b>is</b> a mouse under the chair.</i><br><i><b>Is there</b> a mouse …? – Yes, there is. / No, there isn’t.</i></td></tr><tr><td>Plural</td><td><i>There <b>are</b> two mice.</i><br><i><b>Are there</b> two mice …? – Yes, there are. / No, there aren’t.</i></td></tr></tbody></table>'],
  ['form','Plural von <b>family</b>',['families'],'Konsonant + y → <b>ies</b>'],
  ['form','Plural von <b>mouse</b>',['mice'],'Unregelmäßig: mouse – <b>mice</b>'],
  ['form','Plural von <b>hobby</b>',['hobbies'],'Konsonant + y → <b>ies</b>'],
  ['mc',G('There ___ two mice under the chair.'),'are','is'],
  ['mc',G('There ___ a mouse under the chair.'),'is','are'],
  ['mc','Is there a mouse under the chair? – Nein.',"No, there isn't.","No, it isn't.","No, there aren't."],
  ['bau','Frag auf Englisch: <b>Sind da zwei Mäuse unter dem Stuhl?</b>',['Are','there','two mice','under the chair?'],['Is','mouses'],'Plural: <b>Are there</b> …?']]},
{g:2,t:'Wortstellung und always, often, never',ic:'🧱',steps:[['card','🧱','Wortstellung und Häufigkeitsadverbien',
  '<p>😎 <b>S – V – O</b> – das steht fast immer so! Danach Ort und Zeit: zuerst der <b>Ort</b>, dann die <b>Zeit</b> (O vor Z, wie im Alphabet).</p>'
  +'<p><i>Olivia goes to Art Club on Mondays.</i> · Zeit auch am Anfang: <i>On Mondays Olivia goes to Art Club.</i></p>'
  +'<div class="zh">always, usually, often, sometimes, never</div><ul><li>vor dem Vollverb: <i>I <mark>always</mark> go to school by bike.</i></li><li>nach be: <i>Olivia and Holly are <mark>never</mark> late for school.</i></li><li>bei have got dazwischen: <i>Olivia has <mark>never</mark> got time.</i></li><li>bei can zwischen can und Vollverb: <i>They can <mark>usually</mark> eat lunch at school.</i></li><li>sometimes in verneinten Sätzen vor dem (Hilfs-)Verb: <i>Jay <mark>sometimes</mark> can’t go out on Saturday.</i></li></ul>'
  +'<div class="falle">❗ Zeitangaben stehen am Satzanfang oder -ende, nie in der Mitte: <i>Olivia always plays netball on Tuesdays.</i> – Olivia spielt immer dienstags Korbball.</div>'],
  ['bau','Bau den Satz: <b>Olivia geht montags zum Kunstclub.</b>',['Olivia','goes','to Art Club','on Mondays.'],['go'],'S – V – Ort – Zeit.'],
  ['bau','Bau den Satz: <b>Olivia spielt immer dienstags Korbball.</b>',['Olivia','always','plays','netball','on Tuesdays.'],['play'],'always vor dem Vollverb, die Zeit ans Ende.'],
  ['mc','Welcher Satz ist richtig?','Olivia and Holly are never late for school.','Olivia and Holly never are late for school.','Never Olivia and Holly are late for school.'],
  ['mc','Welcher Satz ist richtig?','Olivia has never got time.','Olivia never has got time.','Olivia has got never time.'],
  ['mc','Welcher Satz ist richtig?','They can usually eat lunch at school.','They can eat usually lunch at school.','They can eat lunch usually at school.'],
  ['mc','Welcher Satz ist richtig?',"Jay sometimes can't go out on Saturday.","Jay can't sometimes go out on Saturday.","Jay can't go sometimes out on Saturday."],
  ['mc','Ort und Zeit – was kommt zuerst?','zuerst der Ort, dann die Zeit','zuerst die Zeit, dann der Ort']]},
{g:2,t:'Imperativ: Come here! Don’t forget …',ic:'📢',steps:[['card','📢','Der Imperativ',
  '<p>Mit dem Imperativ forderst du jemanden auf, etwas zu tun – oder nicht zu tun.</p>'
  +'<div class="zbau"><span>Grundform</span></div><p><i>Look at this! · Come here. · Be polite.</i></p>'
  +'<div class="zbau"><span>Don’t</span><i>+</i><span>Grundform</span></div><p><i>Don’t forget your planner. · Don’t bring your phone to school, please.</i></p>'
  +'<p class="zsm">Immer gleich – egal, wie viele Personen du ansprichst. Ein Ausrufezeichen nur bei Aufregung oder Betonung.</p>'
  +'<div class="falle">😎 Bei Verboten – sei ganz Ohr – setz einfach ein don’t davor.</div>'],
  ['mc','„Sei höflich.“','Be polite.','Are polite.','You be polite.'],
  ['mc','„Vergiss dein Hausaufgabenheft nicht.“',"Don't forget your planner.",'Not forget your planner.','Forget not your planner.'],
  ['form','„Komm her.“ – ___ here.',['Come'],'Imperativ = <b>Grundform</b>'],
  ['form','„Bring dein Handy bitte nicht mit in die Schule.“ – ___ bring your phone to school, please.',["Don't"],'Verbot: <b>Don’t</b> + Grundform'],
  ['mc','Wie viele Formen hat der Imperativ?','eine – immer die Grundform','zwei – Singular und Plural','drei']]},
{g:2,t:'Mengen mit of: a bottle of water',ic:'🥛',steps:[['card','🥛','Mengen mit of',
  '<div class="zbau"><span>Mengenwort</span><i>+</i><span>of</span><i>+</i><span>Nomen</span></div>'
  +'<table><tbody><tr><td>a bottle of water</td><td>eine Flasche Wasser</td></tr><tr><td>a packet of biscuits</td><td>eine Packung Kekse</td></tr><tr><td>two bags of sweets</td><td>zwei Tüten Bonbons</td></tr><tr><td>two glasses of orange juice</td><td>zwei Gläser Orangensaft</td></tr><tr><td>two kilograms of sugar</td><td>zwei Kilogramm Zucker</td></tr><tr><td>three pieces of cake</td><td>drei Stück Kuchen</td></tr></tbody></table>'
  +'<div class="falle">❗ Vor nicht zählbaren Dingen brauchst du im Englischen immer ein Mengenwort: „Ich hätte gern ein Brot.“ = <i>Can I have <b>a loaf of</b> bread, please?</i></div>'],
  ['mc','„eine Flasche Wasser“','a bottle of water','a bottle water','a water bottle of'],
  ['mc','„zwei Gläser Orangensaft“','two glasses of orange juice','two glass of orange juice','two glasses orange juice'],
  ['form','„drei Stück Kuchen“ – three ___ of cake',['pieces'],'drei Stück = three <b>pieces</b> of'],
  ['form','„eine Packung Kekse“ – a ___ of biscuits',['packet'],'a <b>packet</b> of biscuits'],
  ['form','„zwei Kilogramm Zucker“ – two ___ sugar',['kilograms of'],'Mengenwort + <b>of</b>: two kilograms of sugar'],
  ['mc','„Ich hätte gern ein Brot.“','Can I have a loaf of bread, please?','Can I have a bread, please?','Can I have one bread, please?']]}
);
// ---------- Neu aus der Grammatik-Übersicht Kl. 7 (Seite 7–8): past progressive (Zeitform) + G6 Passiv (g:1). Hinten angehängt. ----------
L.push(
{t:'past progressive',ic:'🎬',steps:[card('pap'),
  ['card','🎬','Die progressive-Formen',
  '<p>Beachte, dass die unterschiedlichen progressive-Formen auch unterschiedlich verwendet werden.</p>'
  +'<table><tbody><tr><td><b>Present progressive</b></td><td>Gwen is running.</td><td>Dies tut sie gerade.</td></tr><tr><td><b>Past progressive</b></td><td>Gwen was running when …</td><td>Dies tat sie gerade, als …</td></tr><tr><td><b>Present perfect progressive</b></td><td>Gwen has been running since / for …</td><td>Dies tut sie seit …</td></tr></tbody></table>'],
  ['mc','<b>Gwen was running when …</b> heißt:','Dies tat sie gerade, als …','Dies tut sie gerade.','Dies tut sie seit …'],
  ['mc','<b>Gwen has been running since …</b> heißt:','Dies tut sie seit …','Dies tat sie gerade, als …','Dies tut sie gerade.'],
  ['mc','Holly was looking for souvenirs when she found the Loch Ness monsters. – Welche Handlung steht im simple past?','die neu eintretende Handlung: she found','die gerade ablaufende Handlung: she was looking'],
  ['zf','Holly ___ (look) for souvenirs when she found the Loch Ness monsters.','pap',['spa','prp'],['was looking'],'Die Handlung lief gerade, als etwas Neues einsetzte → <b>past progressive</b>: was + -ing.'],
  ['zf','Holly was looking for souvenirs when she ___ (find) the Loch Ness monsters.','spa',['pap','ppf'],['found'],'Die <b>neu eintretende</b> Handlung → simple past. find – found – found.'],
  ['zf','While Gwen and Holly ___ (look) for souvenirs, they found the Loch Ness monsters.','pap',['spa','ppp'],['were looking'],'<b>while</b> + gerade ablaufende Handlung → past progressive. Gwen and Holly → <b>were</b>.'],
  ['zf','Gwen ___ (run) when she saw Holly.','pap',['spa','prp'],['was running'],'Sie war gerade dabei zu laufen, als etwas Neues passierte (saw) → past progressive.'],
  ['bau','Bau den Satz: <b>Während Holly nach Souvenirs suchte, fand sie die Ungeheuer von Loch Ness.</b>',['While','Holly','was looking','for souvenirs,','she','found','the Loch Ness monsters.'],['looked','was finding'],'Gerade ablaufend → <b>was looking</b>. Neu eintretend → <b>found</b> (simple past).'],
  ['mc','Wie kannst du das past progressive im Deutschen wiedergeben?','mit „gerade dabei sein, etwas zu tun“ oder mit „während“','mit „seit“','mit „werden“']]},
{g:1,t:'Das Passiv',ic:'🏭',steps:[['card','🏭','The passive',
  '<p>Du benutzt das Passiv, wenn der Ausführende einer Handlung <b>unwichtig</b> oder <b>nicht bekannt</b> ist. Damit rückt die Handlung selbst in den Vordergrund. Das Passiv wird häufig in Zeitungsberichten, Sachtexten und technischen Beschreibungen verwendet.</p>'
  +'<div class="zbau"><span>Form von <b>be</b> in der jeweiligen Zeitform</span><i>+</i><span>past participle (infinitive + -ed oder unregelmäßige Form)</span></div>'
  +'<table><tbody><tr><td><b>simple present</b></td><td>am / is / are + past participle</td><td>Haggis <mark>is made</mark> with meat.<br><i>… wird … gemacht.</i></td></tr><tr><td><b>simple past</b></td><td>was / were + past participle</td><td>The house <mark>was built</mark> 20 years ago.<br><i>… wurde vor … gebaut.</i></td></tr><tr><td><b>present perfect simple</b></td><td>have / has been + past participle</td><td>Whisky <mark>has been produced</mark> in Scotland for 500 years.<br><i>… wird seit … hergestellt.</i></td></tr></tbody></table>'
  +'<div class="falle">❗ Im Deutschen verwendest du für das Passiv eine Form von „werden“.</div>'],
  ['mc','Wann benutzt du das Passiv?','wenn der Ausführende unwichtig oder nicht bekannt ist','wenn etwas jetzt gerade passiert','wenn etwas regelmäßig passiert'],
  ['mc',G('Haggis ___ made with meat.'),'is','has','will'],
  ['mc','„Haggis wird mit Fleisch gemacht.“','Haggis is made with meat.','Haggis will make with meat.','Haggis is making with meat.'],
  ['form','The house ___ built 20 years ago.',['was'],'<b>20 years ago</b> → simple past: <b>was / were</b> + past participle.'],
  ['form','Whisky ___ produced in Scotland for 500 years.',['has been'],'present perfect simple: <b>has been</b> + past participle. „… wird seit … hergestellt.“'],
  ['card','🙋','by-agent',
  '<p>Wenn du in einem Passivsatz sagen möchtest, <b>von wem</b> die Handlung ausgeführt wird, verwendest du die Präposition <b>by</b> (auf Deutsch: von). Du entscheidest im Einzelfall, ob diese Zusatzinformation wichtig ist oder nicht.</p>'
  +'<ul class="zx"><li>Gaelic <mark>is</mark> only <mark>spoken by</mark> a few people today.<br><i>Gälisch <b>wird</b> heute nur <b>von</b> wenigen Menschen <b>gesprochen</b>.</i></li></ul>'
  +'<p>Der Ausführende der Handlung wird <b>by-agent</b> genannt.</p>'],
  ['mc',G('Gaelic is only spoken ___ a few people today.'),'by','from','of'],
  ['mc','„Gälisch wird heute nur von wenigen Menschen gesprochen.“','Gaelic is only spoken by a few people today.','Gaelic will only speak by a few people today.','Gaelic is only speaking from a few people today.'],
  ['form','Passiv, simple present: English ___ (speak) in Scotland.',['is spoken'],'is + past participle. speak – spoke – <b>spoken</b>.'],
  ['form','Passiv, simple past: The houses ___ (build) 20 years ago.',['were built'],'The houses → Plural → <b>were</b> + past participle. build – built – <b>built</b>.'],
  ['bau','Bau den Satz: <b>Das Haus wurde vor 20 Jahren gebaut.</b>',['The house','was','built','20 years ago.'],['is','build'],'„wurde … gebaut“ → simple past: <b>was</b> + past participle.']]}
);
// Kompass: alle Zeitformen auf dem Zeitstrahl
const K=[['⏪','Vergangenheit',['spa','pap']],['🌉','Brücke: Vergangenheit → jetzt',['ppf','ppp']],['📍','Gegenwart',['spr','prp']],['🚀','Zukunft',['gtf','wil']]];
// Vorlagen für Klassenarbeiten (vom Themen-Blatt der Lehrkraft, ohne Datum – das wird nur auf dem Gerät eingetragen).
// ids = Lerntage, vok = Vokabel-Seiten {neu:[von,bis],alt:[von,bis]} (jeden Tag bis zur Arbeit), was = „Was musst du können?“
const KA=[
  {id:'ka2',t:'2. Klassenarbeit: Unit 1 + Unit 2',ids:[5,6,7,8,9,11,31],vok:{neu:[196,202],alt:[189,195]},
   was:['Vocabulary: Unit 1, TS 1 + Unit 2 bis S. 202 („crane“)','Grammar – Revision: Unit 1: G1–G4 (S. 161–168), Unit 2: G5–G6 (S. 168–172). Am Ende jedes Grammatikkapitels gibt es eine Aufgabe zur Übung, Lösungen ab S. 286.','Mehr Übungen: Workbook, Diff pool S. 123–125','Reading (SF 5/6)','Writing (Present your country)'],
   er:[{ic:'📚',t:'Reading üben',txt:'Schau dir im Buch <b>SF 5/6</b> (Reading) noch einmal an.',n:2},
       {ic:'✍️',t:'Writing üben',txt:'Übe Writing: <b>Present your country</b>.',n:2}]}
];
window.EN={id:'eng7-zf',fach:'eng7',name:'Zeitformen',Z,K,KA,card,lessons:L};
})();
