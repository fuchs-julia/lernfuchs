# Lernfuchs – Projektbeschreibung für Claude

Lern-App (Web-App für den iPhone-Home-Bildschirm) für eine Schülerin der 7. Klasse, Gymnasium, Latein im 2. Lernjahr.
Läuft über GitHub Pages: https://fuchs-julia.github.io/lernfuchs/ (Deploy aus `main`, Ordner `/`).

Dieses Repository ist **öffentlich**. Keine Namen, keine Gesundheits- oder sonstigen persönlichen Angaben über das Kind oder die Familie in Dateien, Commits oder Beschreibungen schreiben.

## Zusammenarbeit
- Die Besitzerin des Projekts schreibt Deutsch → immer auf Deutsch antworten.
- Schritt für Schritt arbeiten: keine langen Antworten mit vielen Optionen, immer nur eine Sache zum Ausprobieren.
- Änderungen auf einem eigenen Branch machen; nach `main` erst nach ihrem Okay (`main` ist sofort live auf dem iPhone).

## Aufbau
- App in **einer Datei**: `index.html` (HTML, CSS, JS, Latein-Inhalte). Kein Build-Schritt. Fächer mit Klassenarbeiten: **eine Datei pro Klassenarbeit** `faecher/<fach>-<klasse>-<thema>.js` (hängt ein Objekt an `window.KA` an: `{id,fach,name,ic,title,lessons,merk}`), per `<script src>` vor dem Haupt-Skript geladen, mit Versionsnummer (`faecher/musik-3-blechblaeser.js?v=1`). **Bei jeder Änderung an einer Fach-Datei die Nummer erhöhen**, sonst lädt das iPhone die alte Datei aus dem Zwischenspeicher.
- `manifest.json`, `apple-touch-icon.png`, `icon-512.png`: Home-Bildschirm-App (Name „Lernfuchs“, Fuchs-Symbol).
- **Ablauf:** Startseite (`#start`, `hub()`): links Fächer-Leiste (iPhone: schmale Icon-Leiste, ab 760 px breit mit Namen), in der Mitte „Heute dran“ aus allen Fächern (`todayTasks()`); Tipp darauf startet direkt die Übung. Tipp auf ein Fach → Fach-Seite (`#lat`, `lat()`): oben „Heute in Latein“, darunter die Bereiche als Kacheln: Grammatik-Training (`#home`, `home()`, Album + Liste aller Trainings) und Satz-Detektiv (`#dhome`, `dHome()`, Satzliste).
- **Navigation:** Seiten-Stapel `STACK` mit `openPage()`, `backPage()`, `goHome()`. Oben links auf jeder Seite der Fuchs (= Startseite) und „‹ Zurück“ (= eine Seite zurück). Nach einer Übung geht es auf die Seite zurück, von der sie gestartet wurde (`goBack()`). Seitenwechsel über `view(id)`.
- In der Oberfläche heißen die Recaps **Grammatik-Training** (im Code weiter `R`, „Recap“).
- Zwei Bereiche in Latein:
  - **Recaps** (`const R=[…]`): 20 Grammatik-Recaps aus dem Lernplan, je Merk-Karte (`m`), „Aus dem Kopf“-Tabellen (`f`), Zuordnungsfragen (`z`) und Übungen (`i`, `M()` = Auswahl, erste Option richtig; `T()` = Eingabe). Ein Recap pro Tag, Fehler kommen in den Nochmal-Stapel (bis zu 3 davon werden in neue Recaps gemischt, nicht in Wiederholungen), Wochenende = Nochmal-Runde. Belohnung: **Sammelalbum** (`const CARDS=[…]`, Karte i gehört zu Recap i, Reihenfolge nicht ändern) mit römischen Karten und kurzem Fakt; Gold, wenn der Recap ohne Fehler geschafft wurde (beim Einstieg nur abgehakte Recaps, Datum `vorher`, sind nicht golden). Fakten auf Karten müssen stimmen. Tipp auf eine Karte: groß mit Fakt und Knopf „Jetzt Gold holen“ / „nochmal üben“ (startet genau dieses Training).
  - **Satz-Detektiv** (`const D=[…]`): Sätze analysieren in 3 Schritten (Prädikat + Person/Tempus → Satzglieder färben → deutschen Satz aus Bausteinen bauen). Deutsche Reihenfolge gilt als richtig, wenn das Verb (Baustein mit `1`) an 2. Stelle steht. Wort-Lupe kostet keine Sterne. **Tagesziel: 2 Sätze** (`GOAL`, gezählt in `S.dt={d,n}`), oben in der Übung als 🎯 x/2, beim Erreichen „Ziel für heute erreicht!“ mit Konfetti; danach freiwillig weiterüben.
- **Profile:** Liste in `localStorage` unter `lernfuchs-profile-v1` (`{list:[{id,name,av,sub}],cur}`), Name + Tier-Zeichen + Fächer (`sub`, z. B. `['lat']`). **Namen nur auf dem Gerät, nie in Code, Tests oder Commits.** Erstes Profil `p1` nutzt den alten Schlüssel `latein-recaps-v1` (bisheriger Fortschritt bleibt), weitere `latein-recaps-v1@<id>`. Beim ersten Start „Wer lernt hier?“ (`pfForm('first')`). Wechseln über das Zeichen oben rechts auf der Startseite (`openProfiles()`); Wechsel lädt die Seite neu. Profil ohne Fächer sieht „Deine Fächer kommen bald“.
- Fortschritt in `localStorage`, Schlüssel `latein-recaps-v1`. **Schlüssel und IDs nicht ändern** (Recap-Nummern, Aufgaben-Reihenfolge, Satz-Nummern), sonst geht der Fortschritt verloren oder zeigt auf falsche Aufgaben. Neue Aufgaben nur hinten anhängen.
- **Regelmäßige Fächer (Sprachen): nichts läuft auf** – jeden Tag nur die Aufgabe von heute; wer will, kann mehr machen (Fach-Seite: „➕ Freiwillig – wenn du Lust hast“, auch bei Musik nach dem Tagespensum). Konfetti bei fehlerfreier Runde / 3 Sternen; „Wo bist du stehen geblieben?“ beim ersten Start; Sicherungs-Code unter „Fortschritt sichern“.
- **Struktur langfristig:** Profil wählt **Fach + Klasse** (z. B. `mus3` = Musik · Klasse 3, später `mus7`, `eng3`, `eng7`). Zwei Arten:
  - **Sprachen** (Latein, später Englisch): ein durchgehender Kurs, alles bleibt im Training, neue Lektionen hinten anhängen.
  - **Fächer mit Klassenarbeiten** (`FAECHER` in index.html, z. B. `mus3:{name:'Musik',kl:3}`): Fach-Seite `#fach` (`fachPage(f)`, Seite `'fach:mus3'`) mit „Heute in Musik“ und den Klassenarbeiten als Kacheln (vorbei = „Erledigt“). Tipp → Klassenarbeit `#mus` (`kaPage(id)`, Seite `'ka:<id>'`). Aktuelle KA in `MU` (`useKA(id)`), Fortschritt je KA in `S.ka[id]` (alter Speicher `S.mu` wird beim ersten Aufruf nach `S.ka['mus3-blech']` übernommen). Aufgaben-Aktionen `k|<id>` (KA-Seite), `k|<id>|<lerntag>`, `k|<id>|r` (Wiederholung). Nach dem Termin verschwindet die KA aus „Heute dran“.
  - Seiten-Stapel kennt Ziele: `runPage('ka:mus3-blech')`.
- **KA Blechbläser** (Musik · Klasse 3, `faecher/musik-3-blechblaeser.js`, id `mus3-blech`): Lernheft „Blechbläser & Instrumenten-Familien“, 5 Lerntage (`lessons`, Reihenfolge nicht ändern), einer pro Tag. Schritte: `card` (Lies mal), `mc` (erste Antwort richtig), `tf` (Stimmt / Stimmt nicht), `order` (antippen in Reihenfolge), `type` (Name schreiben, der/die/das egal). Keine Bewegungspausen (auf Wunsch entfernt). Falsche Antwort kommt am Ende einmal wieder. Sterne: 0 Fehler = 3, bis 2 = 2, sonst 1. Fortschritt in `S.ka[id].done[lerntag]={st,date}`. Nach Tag 5 (Probe-Arbeit): „Du bist bereit für die Klassenarbeit“. Merk-Karte als Blatt auf der Musik-Seite. Keine Termine (Datum der Klassenarbeit) im Repo.
  - **Test-Fächer mit Termin:** Auf der Fach-Seite „📅 Wann ist die Arbeit?“ (`openExam()`): eigener deutscher Kalender (Mo zuerst, kein `<input type=date>`, damit das Datum immer deutsch ist), danach jeder Tag von heute bis zur Arbeit zum Antippen (⏱️ kurz = 1 Lerntag → 🔥 viel = 2 → 💤 frei). Gespeichert nur auf dem Gerät in `S.mu.ex` und `S.mu.dz` (`{datum:0|1|2}`, Standard kurz; altes `.wk` je Wochentag gilt nur noch als Vorgabe, `dCap()`). Beim Speichern wird der Plan **festgelegt** (`mkPlan()` → `S.ka[id].pl={ex,tight,d:{datum:[lerntage|'r']}}`): offene Lerntage nach vorn, Probe-Arbeit auf den letzten Lerntag vor der Arbeit, freie Lerntage dazwischen = 🔁 Wiederholung (`mReview()`, 8 Fragen, zuerst früher falsche aus `.wr`, `.rv` = Datum). Reicht die Zeit nicht: mehrere Lerntage pro Tag, Hinweis „Es wird knapp“. `muPlan()` liest den festen Plan: **Verpasste Lerntage kommen am nächsten Tag zusätzlich dran** („⏰ nachholen“), Wiederholungen laufen nicht auf (keine Wiederholung, solange etwas nachzuholen ist). Ohne Termin: ein Lerntag pro Tag. Sprachen (Latein) bleiben ohne Termin.

## Inhalte
- Quelle: Grammatik-Übersicht und Lernplan aus dem Lateinbuch, **Stand Lektion 9** (Präsens, Imperfekt, Perfekt; a-, o-, 3. Deklination; Adjektive/KNG; Personalpronomen; is, ea, id; Satzglieder; Ablativ/Akkusativ als Adverbiale; Präpositionen; AcI; Gliedsätze). Nichts verwenden, was später im Buch kommt (z. B. Partizipien, suus).
- Satz-Detektiv-Sätze stammen aus den Beispielsätzen der Grammatik-Übersicht.
- **Genau arbeiten:** Fachbegriffe immer vollständig und wie in der Quelle (z. B. „Blasinstrumente“, nicht „Blasen“; „Holzblasinstrumente“, nicht „Holzblas“), auch wenn die Quelle selbst irgendwo abkürzt. Texte nah am Wortlaut der Quelle, nichts dazuerfinden.
- Jede Form und jede Lösung gegen die Quelle prüfen. Regeln auf Merk-Karten nicht so verkürzen, dass sie missverständlich werden (Beispiel: „Endungen gleich“ → Stamm + Endung zeigen).

## Gestaltung (wichtig)
- Kurze Einheiten (Recap ca. 5–10 Minuten), wenig Text, immer nur **eine Aufgabe pro Bildschirm**, große Knöpfe (min. 44 px), sofortige Rückmeldung, sichtbarer Fortschritt, Belohnung.
- Modern und jugendlich (für Kinder von Grundschule bis Mittelstufe): kräftige Verläufe, runde Karten. Farben: Pompeji-Rot, Petrol, Ocker. Überschriften Nunito 900, Text Nunito; Cinzel nur noch im Logo. Hell- und Dunkelmodus.
- Übungen: Antwort-Knöpfe mit 3D-Kante, Rückmeldung als farbiges Feld von unten (`#fb`), Fortschrittsbalken oben.
- `prefers-reduced-motion` respektieren.

## Testen
Vor jedem Commit: Skript-Syntax prüfen und im Headless-Browser (iPhone-Größe 390×844) durchklicken, ohne Konsolenfehler.
