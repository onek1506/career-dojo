# Konzept: Komplette Überarbeitung, Version 2 (Stand 2026-11-30)

Version 1 (gleicher Tag) wurde kritisch überarbeitet. Grundlage: Durchlauf als neuer Nutzer auf Handy und Desktop,
Auswertung aller 49 Lektionen, Blick in die Lektions-Engine (`LessonLayout`, `LessonSidePanel`, Slide-Typen).
Kein Code geändert. Offene Entscheidungen stehen am Ende.

Gliederung:
1. Kritische Analyse und Schwachstellen (Produkt und Konzept v1)
2. Startseite: Absprung-Logik
3. Lektion und ausklappbarer Leitfaden
4. Aufgaben- und Antwortmechaniken
5. Eigene Ideen und Umsetzungsplan

---

## 1. Kritische Analyse und Schwachstellen

### 1.1 Wo heute Nutzer abspringen (Weg eines neuen Besuchers)

| Schritt | Was passiert | Warum dort Leute gehen |
|---|---|---|
| Startseite | Überschrift, Text, Button „Mit Investment Banking starten" | Der Klick verspricht nichts Konkretes. Die Beispielfrage steht darunter und führt nicht in die App. |
| Onboarding 1 | Zitat von Marcus, halber Bildschirm leer | Kein Nutzen, nur Ankündigung. |
| Onboarding 2 | „100 € minus 40 €" | Für IB-Bewerber zu leicht, das Lob wirkt herablassend. |
| Onboarding 3 | Niveau selbst wählen, vier Karten | Formular-Gefühl; Selbsteinschätzung ist ungenau. |
| Onboarding 4 | „Dann fangen wir sauber von vorn an" | Noch ein Bildschirm ohne Handlung. |
| Lektion 1 | „Das Spielfeld", 9 Folien, 0 Fragen | Passiv genau dort, wo Aufmerksamkeit am knappsten ist. |
| In der Lektion | „Menü" oben rechts führt zum Kurs | Ein Tipp verlässt die Lektion, ohne Hinweis, wo man war. |
| Home, Tag 1 | „Konto anlegen", Readiness 0/100, Streak 0/30 | Bitte um Anmeldung vor jedem Erfolg; vier Nullen. |

Bis zur ersten echten Lernhandlung braucht ein neuer Besucher heute **fünf Bildschirme**. Ziel: **null**. Die erste
Handlung passiert auf der Startseite.

### 1.2 Schwachstellen in meinem eigenen Konzept v1

1. **Einstufungstest vor dem ersten Nutzen.** „Teste dich mit 5 Fragen" klingt nach Prüfung. Wer zwei davon nicht
   weiß, fühlt sich bestätigt in seiner Angst und geht. Korrektur: Der Einstieg ist *eine* Frage, die gleichzeitig
   die erste Folie der ersten Lektion ist. Eingestuft wird nebenbei durch das, was man ohnehin beantwortet.
2. **Tippen auf dem Handy als Pflicht.** „Schreib zwei Sätze" ist auf dem Handy die größte Hürde im ganzen Ablauf.
   Korrektur: laut antworten mit Selbstcheck, oder Antwort aus Bausteinen zusammenlegen. Tippen nur optional.
3. **Sicherheitsabfrage nach jeder Frage.** Ein zusätzlicher Tipp pro Frage summiert sich. Korrektur: nur nach
   *richtigen* Antworten ein kleiner Link „Hab ich geraten". Das ist der Fall, der die Wiederholung verfälscht.
4. **„Neues Format: Antwort formulieren" war schon gebaut.** Der Slide-Typ `recall` (frei abrufen, Musterantwort,
   Selbsteinschätzung) existiert und läuft in `/session`, wird aber in **keiner** der 49 Lektionen verwendet. Kein
   Neubau nötig, nur Nutzung.
5. **Storyline ohne Rücksicht auf Quereinsteiger.** Wer bei K2 oder K3 startet, kennt den Laden nicht. Korrektur:
   jedes Kapitel beginnt mit einer Fallkarte, die allein verständlich ist, und der Fall wächst mit dem Niveau
   (K3 rechnet mit einer Kette von 400 Mio. € Umsatz, nicht mit Espressobechern).
6. **Der Leitfaden in der Lektion fehlte ganz.** Heute gibt es eine „Lesson-Map" nur auf großen Bildschirmen
   (rechte Spalte mit allen Folientiteln), auf dem Handy gar nichts. Abschnitt 3 ergänzt das.
7. **Zu viele Etappen auf einmal.** Sechs Etappen ohne Pilot riskieren, dass alles halb fertig ist. Korrektur:
   ein vollständiger Durchstich (Startseite → eine neue Lektion → Ende) zuerst, dann ausrollen.

### 1.3 Was überflüssig ist
- **Welcome- und Ready-Bildschirm** im Onboarding: Ankündigung ohne Handlung.
- **„Das Spielfeld" als erste Lektion:** gute Inhalte, falscher Moment. Wird zur optionalen Lektion nach der ersten
  Rechenaufgabe („Was macht eine Bank eigentlich?").
- **XP:** niemand bewirbt sich mit XP. Gürtel und Serie reichen.
- **Streak-Ziel „0 / 30 Tage":** zeigt am ersten Tag die Distanz statt des Fortschritts.
- **Zwei Kästen „In Vorbereitung"** auf der Startseite: signalisieren Leere. Eine Zeile reicht.
- **Mail-Kopf auf jeder Marcus-Notiz** („FROM: … SENIOR COACH", „Re: …").

---

## 2. Startseite: Absprung-Logik

### 2.1 Prinzip: die Lektion beginnt auf der Startseite
Eine offene Frage zieht stärker als ein Button. Neugier entsteht aus einer Wissenslücke, die man fast schließen kann
(Loewenstein 1994). Eine kleine erste Handlung erhöht die Bereitschaft zur nächsten (Foot-in-the-door,
Freedman & Fraser 1966). Daraus folgt: Die erste Folie der ersten Lektion steht direkt im sichtbaren Bereich.

```
Career Dojo                                               Anmelden
──────────────────────────────────────────────────────────────────
Finance-Interviews, eine Frage nach der anderen.

  Die Abschreibung steigt um 10. Steuersatz 40 %.
  Um wie viel ändert sich der Cash-Bestand?

  [ −10 ]   [ −6 ]   [ +4 ]   [ unverändert ]

  Kostenlos, ohne Anmeldung. Die Lektion dauert 7 Minuten.
  Zu leicht? Schwierigere Frage
──────────────────────────────────────────────────────────────────
```

Ablauf nach dem Tipp auf eine Antwort:
1. Die Antwort wird sofort bewertet, mit **einer** Zeile Feedback genau zu diesem Fehler (siehe 4.2).
2. Darunter ein Button: „Weiter in der Lektion, noch 6 Minuten".
3. Die Lektion startet auf Folie 2. Die Antwort ist übernommen, der Fortschrittsbalken steht schon bei 1 von 8
   (Startvorsprung statt Nullpunkt, Nunes & Drèze 2006).

**Warum diese Frage:** Sie ist die bekannteste technische Interviewfrage, für Anfänger nicht lösbar, aber
nachvollziehbar, und für Fortgeschrittene ein schneller Selbsttest. Falsch beantworten ist kein Problem, weil die
Lektion genau das erklärt (Pretesting-Effekt, Richland et al. 2009).

**„Zu leicht? Schwierigere Frage"** tauscht die Frage gegen eine K2- oder K3-Frage. So wählen Fortgeschrittene ihr
Niveau durch Handeln statt durch ein Formular. Wer die schwere Frage richtig hat, startet im passenden Kurs.

### 2.2 Kontext und Vertrauen: genau so viel wie nötig
Für den ersten Klick braucht es drei Antworten, die direkt unter der Frage in einer Zeile stehen:
- **Kostet es etwas?** Nein.
- **Muss ich mich anmelden?** Nein.
- **Wie lange dauert es?** 7 Minuten.

Alles Weitere steht unter dem sichtbaren Bereich, für die Skeptischen, die scrollen:
1. **So lernst du hier** (drei Zeilen und eine Zeitleiste statt Versprechen):
   `heute lernen · in 2 Tagen wieder abgefragt · in 7 Tagen · in 21 Tagen`
2. **Inhaltsverzeichnis** wie in einem Buch: Accounting, Bewertung, M&A, LBO, Fit-Fragen, mit Anzahl Lektionen.
   Konkreter als jede Werbezeile.
3. **Wer steckt dahinter?** Ein Absatz in der Ich-Form mit echtem Namen, warum es das Projekt gibt. Das ist das
   stärkste Vertrauenssignal, das wir haben, und gleichzeitig das, was keine generierte Seite hat. (Entscheidung offen.)
4. **Drei ehrliche Antworten:** Was passiert mit meinen Daten? Warum kostenlos? Für wen ist das nichts?
   („Wenn dein Interview morgen ist, hilft dir das hier nur begrenzt.")

Keine erfundenen Nutzerzahlen, keine Logos von Banken, keine Testimonials, solange es keine echten gibt.

### 2.3 Was nach der ersten Lektion passiert
Erst wenn die erste Lektion geschafft ist, also nach dem ersten echten Erfolg:
1. **Abschluss-Bildschirm:** was du jetzt kannst, ein Satz. Wann es wiederkommt („Am Donnerstag fragen wir dich das
   noch einmal"). Das Ende einer Erfahrung prägt die Erinnerung daran am stärksten (Peak-End-Regel, Kahneman).
2. **Eine Frage:** „Wann ist dein Interview?" (Datum / noch offen). Daraus entsteht der Plan.
3. **Fortschritt sichern:** „Code per Mail, kein Passwort." Ablehnen ist ein gleich großer Link, kein Trick.

Das bisherige Onboarding unter `/onboarding/start` entfällt für neue Nutzer. Die Niveauwahl bleibt erreichbar als
Link „Ich weiß, wo ich stehe" auf der Startseite und im Profil.

---

## 3. Lektion und ausklappbarer Leitfaden

### 3.1 Grundsätze
- **Das Arbeitsgedächtnis hält etwa vier Einheiten** (Cowan 2001). Alles, was dauerhaft sichtbar ist, belegt davon
  etwas. Deshalb ist der eingeklappte Zustand der Normalfall.
- **Was zusammengehört, steht zusammen** (Split-Attention, Sweller). Rechnung und Erklärung auf derselben Folie,
  nicht auf zwei.
- **Der Leitfaden darf beim Abrufen nicht helfen.** Wenn man während einer Frage die Lösung nachschlagen kann, ist
  der Testeffekt weg. Das ist die wichtigste Regel in diesem Abschnitt.

### 3.2 Vier Phasen statt neun Folien
Jede Lektion wird in vier Phasen gegliedert, die für alle Lektionen gleich heißen:

`Frage · Kern · Üben · Interview`

Die Phase ergibt sich automatisch aus dem Folientyp (Einstiegsfrage = Frage, Erklärfolien = Kern, Abruffragen =
Üben, Laut-Antworten und Abschluss = Interview). Für die bestehenden Lektionsdaten ist keine Änderung nötig.

### 3.3 Eingeklappt: eine ruhige Zeile
```
Pause                                                        3 / 8
Frage   Kern   ▸Üben   Interview
```
- Oben links „Pause" statt Pfeil und „Menü". Pause speichert die Position; auf Home steht dann
  „Weiter bei Folie 3". Niemand verliert seinen Stand durch einen Tipp.
- Darunter die vier Phasen als Wörter. Die aktuelle Phase in Off-White, die anderen gedimmt. Keine Prozentbalken,
  keine Folientitel.
- Der Tipp auf die Phasenzeile klappt den Leitfaden auf.

### 3.4 Ausgeklappt: genau drei Dinge
Auf dem Handy als Blatt von unten (60 % der Höhe, Lektion bleibt oben sichtbar), auf dem Desktop als Spalte rechts.

```
Gerade
  Warum Abschreibung den Cash erhöht

Bisher in dieser Lektion
  Abschreibung senkt den Gewinn, aber es fließt kein Geld.
  Steuern sinken um Abschreibung × Steuersatz.

Begriffe auf dieser Folie
  Abschreibung      Wertverlust einer Anlage, verteilt auf Jahre
  Net Income        Gewinn nach Steuern
                                                   Schließen
```

1. **Gerade:** das Ziel der aktuellen Folie in einem Satz.
2. **Bisher in dieser Lektion:** die Kernaussagen der schon gesehenen Erklärfolien, je ein Satz. Nie mehr als vier.
3. **Begriffe auf dieser Folie:** nur die Glossarbegriffe, die auf der aktuellen Folie vorkommen, mit Kurzdefinition.

**Während eine Frage offen ist:** „Bisher" wird ausgeblendet und durch den Satz „Nach deiner Antwort wieder
sichtbar" ersetzt. Begriffe bleiben, sofern sie die Antwort nicht verraten (Kennzeichnung pro Frage möglich).

Bewusst **nicht** im Leitfaden: Navigation zu anderen Lektionen, Folienliste, XP, Zeit. Der Leitfaden schließt sich
beim Weiterblättern von selbst.

### 3.5 Weitere Änderungen in der Lektion
- **Antwortbereich in Daumenreichweite:** Frage oben, Antworten im unteren Drittel, kein leerer Mittelteil.
- **Feedback ersetzt den Button-Bereich** als Blatt von unten (eine bis drei Zeilen), statt die Seite zu verlängern.
- **Folien kürzen:** höchstens 8 pro Lektion, davon mindestens die Hälfte mit Handlung.
- **Marcus wird zur Randnotiz** (Abschnitt 5, Idee 2).

---

## 4. Aufgaben- und Antwortmechaniken

### 4.1 Regeln für jede Aufgabe
1. **Fragen, wie im Interview gefragt wird.** Situation statt Definition: „Dein MD fragt: …" statt „Was ist …?".
2. **Jede falsche Option steht für einen echten Denkfehler.** Multiple Choice trainiert nur, wenn die falschen
   Antworten plausibel sind (Little et al. 2012).
3. **Ohne Tastatur lösbar.** Getippt wird nur, wo die Zahl selbst die Antwort ist, mit eigenem Ziffernblock.
4. **Feedback nennt den Fehler, nicht das Ergebnis.** „Du hast die Steuerersparnis vergessen" statt „Leider falsch".

### 4.2 Fehlerdiagnose pro Antwortoption
Jede Option bekommt ihre eigene Rückmeldung und optional ein Kennzeichen für den Denkfehler:

| Antwort | Rückmeldung | Denkfehler |
|---|---|---|
| −10 | Abschreibung ist kein Geldabfluss. Die Maschine war schon bezahlt. | `da-als-cash` |
| −6 | Das ist die Änderung beim Gewinn. Beim Cash kommt die Abschreibung wieder dazu. | `ni-gleich-cash` |
| +4 | Richtig. Der Gewinn sinkt um 6, die 10 Abschreibung werden addiert. | |
| unverändert | Die Abschreibung senkt die Steuern um 4. Das ist echtes Geld. | `steuer-vergessen` |

Wiederkehrende Denkfehler werden gesammelt und tauchen als eigene Wiederholung auf (Idee 3).

### 4.3 Neue Formate
| Format | Interaktion | Was es trainiert | Beispiel |
|---|---|---|---|
| **Zahl** | eigener Ziffernblock, Vorzeichen-Taste, Toleranz einstellbar | Rechnen statt Wiedererkennen | „EV bei 120 Equity, 40 Schulden, 10 Cash?" |
| **Drei Statements** | drei Zeilen (GuV, Cash Flow, Bilanz), je Betrag und Vorzeichen | die Standardfrage im Interview | Abschreibung +10, Steuern 40 % |
| **Reihenfolge** | Bausteine antippen in richtiger Reihenfolge, kein Ziehen nötig | Abläufe | Schritte vom EV zum Equity Value |
| **Fehler finden** | Antwort eines Kandidaten, ein Satz ist falsch, antippen | kritisches Lesen wie beim Review | Kandidat erklärt DCF, vertauscht WACC und Cost of Equity |
| **Schätzen** | Schieberegler mit Bereich, Bewertung nach Nähe | Gefühl für Größenordnungen | „Welches EV/EBITDA ist für einen Softwarekonzern plausibel?" |
| **Antwort bauen** | aus 6 Sätzen die 3 besten in Reihenfolge wählen | Struktur einer guten Antwort | „Warum Investment Banking?" |
| **Laut antworten** | Zeit läuft (60 s), Antwort laut sprechen, dann Musterantwort mit 3 Prüfpunkten abhaken | freier Abruf unter Druck | „Führ mich durch einen DCF" |
| **Warum?** | nach richtiger Antwort eine Nachfrage mit 3 Begründungen | Verständnis statt Raten | „Warum sinkt das Multiple beim Add-on?" |

**Laut antworten** baut auf dem vorhandenen Typ `recall` auf. Neu sind Zeitanzeige, abhakbare Prüfpunkte
statt nur einer Musterantwort, und optional eine Aufnahme, die nur auf dem Gerät bleibt und abgespielt werden kann.
Sich selbst zu hören ist unangenehm und genau deshalb lehrreich.

**„Hab ich geraten":** ein kleiner Link nur nach richtigen Antworten. Geratene Treffer werden wie Fehler behandelt
und kommen früher wieder.

### 4.4 Texte und Ton
Regeln stehen im Stilguide (`docs/style-guide-de.md`). Drei Beispiele aus der App, vorher und nachher:

| Stelle | Heute | Neu |
|---|---|---|
| Erster Bildschirm | „Die meisten fallen im IB-Interview nicht durch, weil sie dumm sind — sondern weil ihnen niemand gezeigt hat, wie man die Fragen wirklich beantwortet. Genau das machen wir hier." | entfällt; die Startseitenfrage übernimmt |
| Home | „Fang an. Heute erste Lektion, morgen Streak. Die Frage ist nicht ob du interviewst — sondern wann." | „Heute: 6 Fragen, etwa 8 Minuten." |
| Lob bei leichter Frage | „Du denkst schon in den richtigen Bahnen. 100 € Umsatz minus 40 € Kosten — 60 € Gewinn." | „60 €. Das ist Gewinn. Ob das Geld schon in der Kasse liegt, ist eine andere Frage, und genau die kommt im Interview." |

Leitlinie: Sätze, die ein erfahrener Analyst einem Bewerber beim Kaffee sagen würde. Kurze Sätze neben langen,
konkrete Zahlen, gelegentlich eine Meinung. Keine Erklärung, warum etwas wichtig ist; ein Beispiel zeigt es.

---

## 5. Eigene Ideen und Umsetzungsplan

### 5.1 Ideen

**Idee 1: Die erste Folie steht auf der Startseite.** (Abschnitt 2.) Technisch: Die Antwort wird in
`sessionStorage` übergeben (`career-dojo-handoff`: Lektion, Folie, Antwort), `MicroLesson` liest sie beim Start und
springt auf Folie 2. Die Startseite bleibt serverseitig gerendert; nur der Frageblock ist eine Client-Komponente.

**Idee 2: Marcus als VP, der deine Entwürfe kommentiert.** Im Investment Banking bekommt jeder Analyst seine
Pitchbook-Entwürfe mit Randnotizen vom VP zurück. Diese Situation wird zum Gestaltungsprinzip: Marcus' Sätze
erscheinen als Randnotiz neben dem Inhalt (Desktop) oder als eingerückte Notiz mit dünner goldener Linie (Handy),
in Instrument Serif kursiv, ohne Kopfzeile, mit Kürzel „MH". Er schreibt knapp und mit Meinung: „Das fragen sie
immer. Sag die Zahl zuerst, dann die Begründung." Das ist eigen, passt zur Welt der Zielgruppe und ersetzt den
Mail-Rahmen. Technisch: `MarcusNote` wird zu `MarginNote`; Inhalte bleiben, Kopfzeilen (`subject`) entfallen.

**Idee 3: Deine Denkfehler.** Aus den Kennzeichen pro Antwortoption (4.2) entsteht eine Liste der eigenen
wiederkehrenden Fehler: „Du behandelst Abschreibung als Geldabfluss (3 ×)". Jeder Denkfehler hat eine kurze
Gegen-Übung. Erst lokal gespeichert, mit Konto in `quiz_attempts` (Spalte `misconception`, neue Migration mit RLS).
Kein anderes Lernprodukt in dem Bereich zeigt Fehler als Muster statt als Prozentzahl.

**Idee 4: Superday-Simulation.** Für K2/K3: zehn gemischte Fragen aus allen Themen, Zeit pro Frage, Feedback erst am
Ende, Auswertung als Bewertungsbogen wie nach einem echten Interview (Technik, Struktur, Tempo, je ein Satz).
Gemischtes Üben unter Zeitdruck ist anstrengender und wirkt deshalb länger (Rohrer & Taylor 2007; Bjork,
„erwünschte Erschwernisse"). Technisch: nutzt den vorhandenen Fragenpool und die Session-Logik.

**Idee 5: Ein Satz für morgen.** Am Lektionsende wählt der Nutzer aus drei Kernaussagen die, die er morgen
zuerst abgefragt bekommen will. Eine eigene Wahl bindet stärker als eine Vorgabe, und der Anlass für morgen steht
fest. Technisch: setzt das Fälligkeitsdatum des Konzepts auf morgen (`mastery/engine.ts`).

**Idee 6: Freund herausfordern mit einer Frage.** Link auf eine einzelne Frage (`/q/[id]`). Der Freund landet direkt
in der Frage wie auf der Startseite (Idee 1), sieht nach seiner Antwort, wie der Absender geantwortet hat, und kann
weiterlernen. Wachstum über den Inhalt selbst. Kein Backend nötig: das Ergebnis des Absenders steht im Link. Später.

### 5.2 Gestaltungskonzept: das Arbeitspapier
Statt App-Ästhetik mit Kästen, Icons und Verläufen sieht Career Dojo aus wie ein gutes Arbeitspapier aus der Bank:
- **Die Frage ist der Held:** Instrument Serif in großer Größe, linksbündig, viel Abstand drumherum.
- **Zahlen wie in einem Modell:** JetBrains Mono mit gleich breiten Ziffern, rechtsbündig in Rechenwegen, Summen mit
  doppelter Linie darüber wie in einer Bilanz.
- **Haarlinien statt Kästen:** Gliederung über Abstand und dünne Linien in Off-White mit geringer Deckkraft.
- **Seitenzahlen wie im Pitchbook:** „3 / 8" klein in Mono, oben rechts.
- **Farben mit fester Bedeutung:** Orange nur für die eine Handlung, Gold nur für Marcus' Notizen und verdiente
  Gürtel. Alles andere Schwarz und Off-White.
- **Bewegung:** kurz und funktional (150 ms), kein Konfetti. Ein abgeschlossenes Thema bekommt einen goldenen
  Strich am Gürtel, mehr nicht.
- **Keine Icons, keine Emoji.** Wörter: „Pause", „Weiter", „Schließen".

### 5.3 Umsetzungsplan
Erst ein vollständiger Durchstich mit einer Lektion, dann ausrollen. Jede Etappe ist ein eigener Branch und wird im
Browser auf Handy und Desktop geprüft.

| Etappe | Inhalt | Dateien (Schwerpunkt) | Aufwand |
|---|---|---|---|
| **1 Durchstich** | Startseite mit Frageblock und Übergabe; Pilotlektion `k1-acc-5-cash-flow` im neuen Aufbau (Einstiegsfrage, Fehlerdiagnose pro Option, Zahl-Format, Laut antworten); Abschluss mit Interviewdatum und Sichern | `app/page.tsx`, `components/landing/`, `lesson/micro/types.ts`, neue Slides, `MicroLesson.tsx` | 2 Sessions |
| **2 Lektionsrahmen** | Phasenzeile, Leitfaden mit Sperre während Fragen, Pause statt Menü, Feedback als Blatt, Randnotiz statt Mail | `LessonLayout.tsx`, `LessonSidePanel.tsx` → `LessonGuide.tsx`, `MarcusNote.tsx` | 1 bis 2 Sessions |
| **3 Aufräumen** | Icons und Emoji raus, Orange-Regel, Home auf eine Aufgabe, XP ausblenden, Stilprüfung in `check:content` | `components/home/`, `BottomNav.tsx`, `lib/content/validate.ts` | 1 Session |
| **4 Test** | 5 Gespräche mit der Zielgruppe am Durchstich | du lädst ein, ich bereite Leitfaden vor | |
| **5 Formate** | Drei Statements, Reihenfolge, Fehler finden, Schätzen, Antwort bauen; Validator-Regeln dazu | neue Slides, `validate.ts` | 2 Sessions |
| **6 Ausrollen** | Lektionen modulweise auf neuen Aufbau, Storyline Überhang in K2/K3 | `micro/data/*` | 1 Session pro Modul |
| **7 Ideen 3 bis 6** | Denkfehler, Superday, Satz für morgen, Herausforderung | `lib/mastery/`, Migration | je 1 Session |

Datenmodell (rückwärtskompatibel, bestehende Lektionen laufen weiter):
- `MiniCheckSlide`: `optionFeedback?: string[]`, `misconceptions?: (string | null)[]`
- `ConceptSlide`: `takeaway?: string` (ein Satz für „Bisher" im Leitfaden)
- `RecallSlide`: `checkpoints?: string[]`, `timeLimitSec?: number`
- neue Typen: `number`, `statements`, `order`, `spot-error`, `estimate`, `build-answer`

Messen (sobald Analytics da ist): Anteil der Besucher mit einer Antwort auf der Startseite, Anteil mit
abgeschlossener erster Lektion, Wiederkehr an Tag 2 und Tag 7.

---

## Entscheidungen (2026-11-30)

1. **Kein Absatz mit echtem Namen** auf der Startseite. Vertrauen über die FAQ „Ehrlich gesagt".
2. **Marcus wird VP mit Randnotizen** statt Mail-Coach (Etappe 2).
3. **Storyline: Boulderhalle „Überhang" statt Kaffeeladen.** Passt zur Zielgruppe und trägt die Fachthemen
   natürlich: Jahreskarten (Deferred Revenue), Firmenkunden (Forderungen), Kletterwände (CapEx, Abschreibung),
   Shop (Vorräte), Expansion zur Kette (Bewertung), Übernahme durch eine Fitnessgruppe (M&A), Kauf durch einen
   PE-Fonds mit wiederkehrenden Mitgliedsbeiträgen (LBO).
4. **Onboarding-Bildschirme gestrichen.** Einstieg über die Startseitenfrage; Niveauwahl nur noch per Link.
5. **XP werden ausgeblendet** (Etappe 3).
6. **Inter bleibt.**
7. **Anekdoten:** Marcus' Notizen stützen sich auf bekannte, typische Interviewsituationen und bleiben als
   Figur erkennbar. Echte Erlebnisse werden ergänzt, sobald es welche gibt; erfunden wird nichts als echt.

## Umsetzungsstand

- **Etappe 1, Teil 1 erledigt** (Branch `claude/feat-entry-durchstich`): Startseitenfrage mit Übergabe in die
  Lektion, Einstiegslektion `k1-start-jahreskarte` (Boulderhalle), Fehlerdiagnose pro Antwortoption
  (`optionFeedback`), Zahlen-Format (`number`), Interview-Folie über `recall`, Onboarding auf Niveauwahl verkürzt.
- **Etappe 1 abgeschlossen:** Einstiegsfrage je Niveau („Zu leicht?" K1 → K2 → K3), Übergabe auch in spätere
  Fragen (`entry-step.ts`), Lektionsende neu (Ergebnis, Wiederkehr, Interviewdatum, ein nächster Schritt).
- **Etappe 2 abgeschlossen:** Kopfzeile mit Pause/Zurück/Seitenzahl/Phasenzeile, Leitfaden (Blatt bzw. Spalte)
  mit Sperre bei offenen Fragen, Fortsetzen nach Pause (auch auf Home), Marcus als Randnotiz, keine Icons und
  XP-Labels in Lektionen.
- **Offen aus Etappe 2:** Antworten in Daumenreichweite (unteres Drittel), Feedback als Blatt.
- **Etappe 3 abgeschlossen** (Branch `claude/feat-redesign-stage3`): Home = eine Aufgabe (`TodayTask`) plus
  ruhige Statuszeilen (`HomeStatus`), Marcus auf Home nur bei konkretem Anlass; Kurs als Linie mit Stationen,
  nur „Als Nächstes" in Orange; XP, Level und alle Icons aus der App entfernt, Navigation in Wörtern;
  Orange-Regel in allen Komponenten; Stilprüfung `src/lib/content/style.ts` (Emoji = Fehler, Gedankenstriche,
  verbotene Floskeln, „nicht … sondern" = Hinweise; Details mit `npm run check:content -- --style`);
  Glossar um sechs K1-Grundbegriffe ergänzt.
- **Stand Stil:** 6 von 50 Lektionen mit Stil-Hinweisen (vorher 27), alle in K3. Abbau in Etappe 6 modulweise.
- **Etappe 6, Modul 01 erledigt:** alle acht Accounting-Lektionen auf Boulderhalle, neuer Aufbau, neue Formate.
  Zahlenwelt: GuV März (Umsatz 100, EBITDA 15, EBIT 10, Net Income 6), Bilanz 31. März (625), Kapitalflussrechnung
  (11 / −8 / −2), Working Capital −40.
- **Etappe 6, Modul 02 erledigt:** Bewertung auf Boulderhalle. EBITDA 180 im Jahr, 7x → Enterprise Value 1.260,
  Nettoschulden 200, Equity Value 1.060, KGV rund 14,7x; Comps 6,5x → 1.170.
- **Etappe 6, Modul 03 Fit erledigt:** Warum IB, Warum diese Bank/warum du, Spring Week. Formate: Antwort bauen,
  schwachen Satz finden, laut antworten. **K1 ist damit komplett umgestellt.**
- **Etappe 6, K2 Deal-Story:** „Projekt Überhang“: Die Kette (12 Hallen) wird verkauft, der Lernende ist Analyst im
  Deal-Team. Zahlen (Mio. €): Umsatz 15, EBITDA 3, Nettoschulden 4; Comps 8x → EV 24, Equity 20. Bieter: Fitnesskonzern
  (21 für die Anteile, zahlt in Aktien, eigenes KGV 25x vs. 17,5x) und PE-Fonds (24 EV, 60 % Kredite, Ausstieg 8x auf
  4 EBITDA → 2,5-fach). Fallaufgaben in ev-1, ev-2, val-3, ma-1, lbo-2. Offen: K3 als Superday zum selben Deal.
- **Etappe 4 erledigt:** `docs/user-test-guide.md` (Durchführung durch den Nutzer).
- **Etappe 5 erledigt** (Branch `claude/feat-task-formats`): neue Formate `order` (auch „Antwort bauen" über
  `distractors`), `spot-error`, `estimate`, `statements` mit gemeinsamer Bedienung (`slides/task-ui.tsx`),
  Prüfregeln im Validator, Stil- und Leitfaden-Unterstützung. Pilot je eines in K2: Drei-Statements-Drill
  (`k2-acc-2`), FCF-Reihenfolge (`k2-val-1`), DCF-Fehlersuche (`k2-val-4`), Multiple schätzen (`k2-ev-2`),
  CV-Antwort bauen (`k2-fit-1`). Alle Fragetypen laufen über `isGradedSlide` in `types.ts`.
- **Übergang:** K1 ab Lektion 1 erzählt noch vom Kaffeeladen, bis Etappe 6 die Module umstellt.

---

## Quellen

Lernforschung (Dunlosky und Richland in dieser Session gegengeprüft, Rest aus der Fachliteratur):
- Dunlosky et al. (2013), Psychological Science in the Public Interest 14(1). https://www.aft.org/ae/fall2013/dunlosky
- Richland, Kornell & Kao (2009), The Pretesting Effect. https://learninglab.uchicago.edu/Pre-Testing_files/RichlandKornellKao.pdf
- Roediger & Karpicke (2006); Butterfield & Metcalfe (2001); Kalyuga et al. (2003); Renkl & Atkinson (2003);
  Fyfe et al. (2014); Rohrer & Taylor (2007); Rawson & Dunlosky (2011); Little et al. (2012); Cowan (2001);
  Sweller (Cognitive Load, Split-Attention); Mayer (Kohärenz- und Signalprinzip).

Psychologie Einstieg und Motivation:
- Loewenstein (1994), Informationslücke und Neugier; Freedman & Fraser (1966), Foot-in-the-door;
  Nunes & Drèze (2006), Startvorsprung; Kahneman, Peak-End-Regel; Gollwitzer (1999); Kruger & Dunning (1999).
- First Round Review, Duolingos Growth-Lead zu verzögerter Registrierung und Streaks.
  https://review.firstround.com/the-tenets-of-a-b-testing-from-duolingos-master-growth-hacker

Merkmale generierter Oberflächen und Texte (Praktiker-Quellen, keine Studien):
- https://github.com/Laith0003/ux-skill/wiki/How-to-detect-AI-slop-in-your-design
- https://www.gigazine.net/gsc_news/en/20260423-design-slop
- https://www.creativebloq.com/ai/everything-looks-the-same-now-what
- https://t3n.de/news/ki-texte-erkennen-floskeln-buzzwords-gedankenstriche-chatgpt-1745388/
- https://www.gamestar.de/artikel/ki-texte-und-buecher-ekennen,3457410.html
