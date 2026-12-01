# Nutzertest: Leitfaden (Etappe 4)

Fünf Gespräche à 20 bis 25 Minuten. Ziel ist nicht Lob, sondern die Stellen zu finden, an denen neue Nutzer
zögern, falsch abbiegen oder abspringen. Fünf Tests reichen, um die meisten groben Probleme zu sehen; jeder
weitere bringt deutlich weniger Neues.

Getestet wird der Stand `claude/feat-redesign-stage3`: Startseite mit Einstiegsfrage, erste Lektion
„Die Jahreskarte", Leitfaden, Lektionsende, Home und Kurs.

---

## 1. Was wir herausfinden wollen

| Nr. | Annahme | Woran du es erkennst |
|---|---|---|
| A1 | Die Frage auf der Startseite wird beantwortet, ohne dass jemand erst nach einem Start-Button sucht. | Erste Handlung innerhalb von 15 Sekunden ist ein Tipp auf eine Antwort. |
| A2 | Das Feedback zur gewählten Antwort wird gelesen und verstanden. | Person liest es, nickt, sagt etwas dazu oder kann es kurz wiedergeben. |
| A3 | Der Übergang in die Lektion ist klar. | Kein „Wo bin ich jetzt?" nach „Weiter in der Lektion". |
| A4 | Fortgeschrittene finden „Zu leicht? Schwierigere Frage". | Personen aus Gruppe K2/K3 nutzen den Link von selbst. |
| A5 | Die Zahl-Eingabe funktioniert auf dem Handy. | Zahl wird eingegeben, ohne Hilfe, auch mit Punkt („2.500"). |
| A6 | Der Leitfaden wird entdeckt und hilft. | Person öffnet „Leitfaden" ohne Hinweis oder sagt später, wozu er da ist. |
| A7 | Die Interview-Folie (laut antworten) wird gemacht, nicht übersprungen. | Person spricht oder notiert eine Antwort, bevor sie die Musterantwort öffnet. |
| A8 | Das Interviewdatum am Ende wird angegeben oder bewusst offen gelassen. | Kein Rätseln, wozu das gefragt wird. |
| A9 | Home ist sofort verständlich. | Person kann sagen, was sie morgen als Erstes tun würde. |
| A10 | Nichts wirkt generisch oder „nach KI". | Bei der Frage danach fällt kein konkretes Beispiel. |

---

## 2. Wen du einlädst

Fünf Personen, die nicht am Projekt beteiligt sind und es noch nicht gesehen haben. Enge Freunde nur, wenn es
nicht anders geht (sie sind zu freundlich).

| Gruppe | Anzahl | Profil |
|---|---|---|
| K1 | 2 | 1. bis 3. Semester, Interesse an Finance, noch keine Bewerbung |
| K2 | 2 | bewirbt sich gerade auf Praktika oder Spring Weeks |
| K3 | 1 | hatte schon Interviews oder ein Praktikum im Banking |

**Nachricht zum Einladen** (anpassen und per WhatsApp oder Mail schicken):

> Hi [Name], ich baue gerade eine kleine Lern-App für Finance-Interviews und suche Leute, die sie 20 Minuten
> ausprobieren, bevor sie öffentlich wird. Du musst nichts vorbereiten und nichts wissen, getestet wird die App,
> nicht du. Hättest du diese oder nächste Woche Zeit, gern vor Ort oder per Videocall mit Bildschirm teilen?

Ein kleines Dankeschön (Kaffee) hilft, ist aber kein Muss.

---

## 3. Vorbereitung

**Wie die Testperson die App erreicht.** `localhost:3000` funktioniert nur auf deinem Rechner. Drei Wege:

1. **Vercel-Vorschau des Branches (empfohlen).** Vercel baut jeden gepushten Branch. Die Vorschau ist hinter
   deinem Vercel-Login geschützt; im Vercel-Dashboard kannst du bei der Deployment-Ansicht einen teilbaren Link
   erzeugen, der den Schutz für diesen Link aufhebt. Vorteil: echter Build, schnell, auf jedem Handy.
2. **Gleiches WLAN, lokaler Produktions-Build.** `npm run build` und dann `npm run start -- -H 0.0.0.0` auf
   deinem Rechner, Testperson öffnet `http://<deine-IP>:3000` (die IP zeigt das Terminal als „Network"). Klappt
   in vielen Uni-WLANs nicht, weil Geräte sich dort nicht sehen. Der Dev-Server (`npm run dev`) ist dafür
   ungeeignet: Next.js 16 blockiert ihn für fremde Geräte, solange `allowedDevOrigins` nicht gesetzt ist.
3. **Vor Ort auf deinem Gerät.** Am einfachsten, aber die Testperson kennt dein Handy nicht. Dann lieber
   Laptop-Browser mit schmalem Fenster.

**Vor jedem Test:**
- Neues privates Fenster (sonst erkennt die App dich als wiederkehrend und springt nach Home).
- Ton aus, Benachrichtigungen aus.
- Diesen Leitfaden und den Beobachtungsbogen (Abschnitt 6) bereit, ein Blatt pro Person.
- Aufnahme nur mit ausdrücklichem Einverständnis, sonst Notizen.

**Bekannte Grenzen, die du nicht testen musst:**
- Anmelden per Code: die Mail-Vorlage in Supabase ist noch nicht umgestellt. Wenn jemand „Fortschritt sichern"
  antippt, kurz erklären, dass das im Test nicht funktioniert.
- Ab der zweiten K1-Lektion erzählt der Kurs noch vom Kaffeeladen statt von der Boulderhalle. Der Test endet
  deshalb nach der ersten Lektion und einem Blick auf Home und Kurs.

---

## 4. Ablauf (20 bis 25 Minuten)

Lies die Sätze in Anführungszeichen ungefähr so vor. Wichtig ist der Ton: neugierig, nicht verteidigend.

### Einstieg (2 Minuten)
„Danke, dass du dir die Zeit nimmst. Ich teste die App, nicht dich, du kannst also nichts falsch machen. Bitte
sag laut, was du denkst, während du klickst: was du siehst, was du erwartest, was dich wundert. Ich helfe
absichtlich nicht, auch wenn du fragst, weil ich sehen will, wo die App nicht selbsterklärend ist. Am Ende
beantworte ich gern alle Fragen."

### Aufgabe 1: Erster Eindruck (3 Minuten)
„Ein Kommilitone hat dir diesen Link geschickt, mit dem Satz ‚Schau mal, hilft beim Vorbereiten'. Mach einfach,
was du machen würdest."

Nicht eingreifen. Beobachten: A1, A2, A4. Wenn nach 30 Sekunden nichts passiert: „Was würdest du jetzt tun?"

### Aufgabe 2: Die Lektion (8 bis 10 Minuten)
Wenn die Person nicht von selbst weitermacht: „Mach gern weiter, so weit du möchtest."

Beobachten: A3, A5, A6, A7. Notiere jede Stelle, an der jemand länger als fünf Sekunden zögert, zurückgeht
oder etwas sagt wie „Hä?" oder „Ach so".

Nach der Interview-Folie, falls übersprungen: „Was hast du gedacht, als du diese Folie gesehen hast?"

### Aufgabe 3: Unterbrechung (1 Minute)
Mitten in der Lektion (vor der Interview-Folie, falls noch nicht erreicht): „Stell dir vor, dein Bus kommt und du
musst los. Was machst du?" Beobachten: Wird „Pause" gefunden? Danach: „Du bist zurück." Wird fortgesetzt?

### Aufgabe 4: Lektionsende und Home (3 Minuten)
Beobachten: A8. Dann: „Es ist der nächste Tag, du öffnest die App wieder." (Home öffnen.) „Was würdest du jetzt
tun? Was sagen dir die Zeilen unten?" Beobachten: A9.

Optional: „Schau dir den Kurs an. Was erwartest du dort?"

### Fragen danach (5 Minuten)
1. „Wo hast du gezögert oder dich gewundert?"
2. „Was hat dich überrascht, positiv oder negativ?"
3. „Wie würdest du die App in einem Satz einem Freund beschreiben?"
4. „Gab es Stellen, die unecht oder nach Werbung oder KI geklungen haben? Welche?"
5. „Würdest du morgen wiederkommen? Warum oder warum nicht?"
6. „Auf einer Skala von 1 (sehr schwer) bis 7 (sehr leicht): Wie leicht war die Bedienung insgesamt?"
7. „Was fehlt dir, damit du das wirklich zur Vorbereitung nutzt?"

Zum Schluss: Danke sagen, Fragen beantworten, Dankeschön geben.

---

## 5. Regeln für dich als Moderator

- **Nicht helfen, nicht erklären, nicht verteidigen.** Wenn jemand fragt „Soll ich hier klicken?":
  „Was würdest du denn machen, wenn ich nicht da wäre?"
- **Nicht nach Meinungen über Zukünftiges fragen** („Würdest du X nutzen?") sondern beobachten, was passiert.
  Antwort auf Frage 5 ernst nehmen, aber weniger als das Verhalten.
- **Zitate wörtlich notieren.** „Ich dachte, das ist eine Werbung" ist wertvoller als „war verwirrt".
- **Nach jedem Test 5 Minuten** für den Bogen einplanen, solange alles frisch ist.

---

## 6. Beobachtungsbogen (ein Blatt pro Person)

Person: T1 / T2 / T3 / T4 / T5 · Gruppe: K1 / K2 / K3 · Gerät: Handy / Laptop · Datum: ______

| Nr. | Klappt ohne Hilfe? (ja / mit Zögern / nein) | Was genau passiert ist, Zitate |
|---|---|---|
| A1 Startseitenfrage | | |
| A2 Feedback verstanden | | |
| A3 Übergang in Lektion | | |
| A4 „Zu leicht?" (nur K2/K3) | | |
| A5 Zahl-Eingabe | | |
| A6 Leitfaden | | |
| A7 Interview-Folie | | |
| A8 Interviewdatum | | |
| A9 Home verstanden | | |
| A10 Nichts wirkt generisch | | |
| Pause und Fortsetzen | | |

Leichtigkeit (Frage 6): ___ / 7 · Würde wiederkommen (Frage 5): ja / vielleicht / nein

Beschreibung in einem Satz (Frage 3): ________________________________

Weitere Auffälligkeiten:

---

## 7. Auswertung

Nach allen fünf Tests eine Liste der Probleme, jedes einmal, mit zwei Zahlen:

| Problem (konkret) | Wo | Wie viele von 5 | Schwere 1 bis 3 | Zitat |
|---|---|---|---|---|
| Beispiel: Leitfaden nicht gefunden | Lektion, Kopfzeile | 3 | 2 | „Was heißt Frage Kern Üben?" |

Schwere: 1 = kurz gestutzt, selbst gelöst · 2 = deutlich gezögert oder Umweg · 3 = abgebrochen oder falsch
verstanden.

**Entscheidungsregeln:**
- Schwere 3, egal wie oft: vor allem anderen beheben.
- Gleiches Problem bei 3 oder mehr von 5: vor dem Ausrollen der Lektionen (Etappe 6) beheben.
- Einzelfälle mit Schwere 1: sammeln, später entscheiden.
- Lob ist schön, ändert aber nichts an der Liste.

**Danach:** Die ausgefüllten Bögen (oder Fotos davon) und die Liste an Claude geben, ohne Namen. Daraus entsteht
die Prioritätenliste für die nächsten Änderungen.

## 8. Datenschutz

- Keine Namen auf den Bögen, nur T1 bis T5.
- Aufnahmen nur mit ausdrücklicher Zustimmung, lokal speichern, nach der Auswertung löschen.
- Die App speichert im Test nur im Browser der Testperson; das private Fenster löscht alles beim Schließen.
