# Konzept: Komplette Überarbeitung (Stand 2026-11-30)

Grundlage: Durchlauf als neuer Nutzer (Mobil 375 px und Desktop) über Landing, Onboarding, erste Lektion, Home und Kurs,
plus Auswertung aller 49 Lektionen. Kein Code geändert. Was eine Entscheidung von dir braucht, steht in Abschnitt 10.

---

## 1. Befund: was heute nicht trägt

### Onboarding (Welcome → Testfrage → Niveau → Ready → Lektion „Das Spielfeld")
1. **Der erste Eindruck ist Text, nicht Können.** Bildschirm 1 ist ein Zitat von Marcus, darunter 50 % leerer
   Bildschirm. Der erste Moment, in dem der Nutzer etwas *tut*, kommt erst auf Bildschirm 2.
2. **Die erste Frage ist zu leicht für die Zielgruppe.** „100 € minus 40 €" ist für jemanden, der sich auf ein
   IB-Praktikum bewirbt, eher peinlich als motivierend. Das Lob dazu („Du denkst schon in den richtigen Bahnen")
   wirkt dadurch herablassend. Kompetenzerleben entsteht nur bei einer Aufgabe, die man auch hätte verfehlen können.
3. **Das Niveau wird erfragt statt gemessen.** Selbsteinschätzung ist bei Anfängern systematisch zu optimistisch
   (Kruger & Dunning 1999). Wer „Mitten drin" wählt, aber Working Capital nicht kann, startet falsch.
4. **Danach folgt eine reine Leselektion.** „Das Spielfeld" hat neun Folien ohne eine einzige Frage. Genau dort, wo
   die Absprungrate am höchsten ist, ist der Nutzer passiv.
5. **Dreimal „keine Eile" in den ersten zwei Minuten** (Ready, Lektionsstart, Hook). Wiederholung fällt auf.

### Lernmechanik (alle 49 Lektionen)
6. **Verhältnis 241 Erklärfolien zu 166 Fragen, und jede Frage ist Multiple Choice.** Im Interview muss man frei
   antworten. Wiedererkennen ist leichter als selbst Abrufen; trainiert wird also die leichtere Fähigkeit.
7. **Die Lektion beginnt fast immer mit Erklären.** Nur K3 startet mit einer Diagnosefrage. Vorab-Fragen verbessern das
   Lernen messbar, selbst wenn man sie falsch beantwortet (Pretesting-Effekt, Richland et al. 2009).
8. **Kein Abschluss mit eigener Formulierung.** Am Ende fehlt der Schritt „sag es in zwei Sätzen wie im Interview".

### Storyline
9. **Der Kaffeeladen ist die stärkste Idee im ganzen Produkt** und endet nach K1. K2 und K3 arbeiten mit losen
   Zahlenbeispielen. Ein durchgehender Fall würde Struktur und Merkfähigkeit geben.
10. **Marcus' Mail-Rahmen auf jeder Folie** („FROM: MARCUS HART, SENIOR COACH", „Re: …") ist nach dem dritten Mal
    Rauschen. Eine erfundene Figur mit Titel wirkt auf eine skeptische Zielgruppe schnell unecht.

### Layout und Farbe
11. **Orange ist überall** (jede Kurskarte hat einen orangen Rahmen, jede Überschrift ein oranges Label). Wenn alles
    hervorgehoben ist, ist nichts hervorgehoben. Orange verliert seine Funktion „hier handeln".
12. **Kartenstapel als Standardlayout.** Home = vier gerahmte Karten untereinander, Kurs = 49 gleich aussehende Zeilen.
    Kein Gefühl von Weg oder Fortschritt.
13. **Mono-Großbuchstaben-Label über jedem Block** (MODUL 00 · ORIENTIERUNG, DEINE HEUTIGE SESSION, INTERVIEW-READINESS,
    STREAK). Ein bekanntes Muster generierter Oberflächen.
14. **Icons und Emoji trotz Regel:** 🔥 bei Streak, Play-Dreiecke und Pfeile im Kurs, Info-„i", Icons in der Bottom-Nav.

### Motivation
15. **Vier Fortschrittssysteme gleichzeitig** (XP, Streak 0/30, Gürtel, Readiness 0/100). Am ersten Tag zeigen alle
    null. Der erste Eindruck ist „du hast nichts".

### Text
16. **659 Gedankenstriche in den Lektionen**, dazu „nicht X, sondern Y" an prominenter Stelle (Welcome, Home).
    Beides sind die bekanntesten Kennzeichen generierter Texte. Englische und deutsche Titel gemischt
    („Income Statement, Teil 1" neben „Was der Laden besitzt").

Was gut ist und bleibt: Tokens und Grundpalette (dunkel, ruhig, seriös), Instrument Serif für Überschriften,
Inhalte fachlich korrekt (Rechnungen geprüft), Spacing-Engine, Start ohne Konto, Landing mit echter Interviewfrage.

---

## 2. Zielgruppe (Annahme, mit 5 Gesprächen prüfen)

BWL-, VWL- und Wirtschaftsingenieur-Studierende, 19 bis 26, Ziel Spring Week, Praktikum oder Analyst-Stelle in
Frankfurt, London oder bei einer Boutique. Eigenschaften:
- **Zeitknapp, leistungsorientiert, statusbewusst.** Will Effizienz und Beweis, dass es wirkt. Reagiert allergisch auf
  Kindliches (Maskottchen, Konfetti, Lob für Leichtes).
- **Skeptisch gegenüber Marketing.** Vertraut Peers, konkreten Zahlen und Ehrlichkeit über Grenzen.
- **Angst vor einem Moment:** an einer technischen Frage zu stocken. Das ist der emotionale Kern, nicht „Wissen".
- **Alternativen:** englische PDF-Guides mit 400 Seiten, YouTube, Foren. Langweilig, passiv, nicht auf Deutsch.

**Stil, der passt:** ruhig, dicht, präzise, wie ein gutes Research-Dokument oder ein Terminal. Ernst genommen werden
statt bespaßt. Spielmechanik ja, aber erwachsen: Messung, Rang, Gürtel, kein Feuerwerk.

**Prüfung der Annahme:** fünf Gespräche à 20 Minuten mit Studierenden aus der Zielgruppe, die den neuen Einstieg
live durchklicken. Drei Fragen: Wo hast du gezögert? Was hat dich überrascht? Würdest du morgen wiederkommen, warum?

---

## 3. Was die Forschung sagt und was daraus folgt

| Befund | Quelle | Konsequenz für Career Dojo |
|---|---|---|
| Nur zwei von zehn Lerntechniken haben hohen Nutzen: Selbsttest und verteiltes Lernen. Wiederlesen und Markieren bringen wenig. | Dunlosky et al. 2013 | Fragen sind der Kern, Erklärungen nur so viel wie nötig. Spacing-Engine bleibt das Rückgrat. |
| Abruf festigt Wissen stärker als erneutes Lernen. | Roediger & Karpicke 2006 | Jede Lektion endet mit Abruf, nicht mit Zusammenfassung. |
| Eine Frage *vor* der Erklärung verbessert das Lernen, auch bei falscher Antwort. | Richland, Kornell & Kao 2009 | Jede Lektion beginnt mit einer echten Interviewfrage. |
| Fehler, bei denen man sich sicher war, werden besonders gut korrigiert. | Butterfield & Metcalfe 2001 | Nach der Antwort kurz „Wie sicher warst du?" (sicher / unsicher). Sicherer Fehler = stärkeres Feedback, früher wiederholen. |
| Ausgearbeitete Beispiele helfen Anfängern, schaden aber Fortgeschrittenen. | Sweller; Kalyuga 2003 (Expertise-Umkehr); Renkl & Atkinson 2003 (Ausblenden) | K1: Beispiel vorrechnen, dann Schritt für Schritt Lücken lassen. K3: direkt Aufgabe, Erklärung nur bei Fehler. |
| Vom Konkreten zum Abstrakten. | Fyfe et al. 2014 (Concreteness Fading) | Kaffeeladen → echtes Unternehmen → Formel. Genau diese Abfolge als Storyline (Abschnitt 4). |
| Gemischtes Üben schlägt Blocküben bei der Unterscheidung von Aufgabentypen. | Rohrer & Taylor 2007 | Tagessession mischt Themen (ist angelegt), dazu „Interview-Runde" mit gemischten Fragen. |
| Wiederholen, bis man einmal richtig liegt, über mehrere Tage. | Rawson & Dunlosky 2011 (Successive Relearning) | Falsch beantwortete Wiederholungen kommen in derselben Session noch einmal. |
| Multiple Choice trainiert Abruf nur, wenn die falschen Antworten plausibel sind. | Little et al. 2012 | Distraktoren prüfen; dazu neue Formate: Zahl eintippen, Antwort selbst formulieren und mit Musterantwort vergleichen. |
| Wenig überflüssige Elemente, klare Hervorhebung des Wichtigen. | Mayer (Kohärenz- und Signalprinzip) | Ein Label pro Bildschirm, keine Deko, Orange nur für das eine Wichtige. |

---

## 4. Storyline neu: ein Fall von K1 bis K3

**„Bohne & Co." wächst mit dir.** Der Kaffeeladen aus K1 wird zur durchgehenden Geschichte:

| Niveau | Kapitel | Was mit Bohne & Co. passiert | Fachthema |
|---|---|---|---|
| K1 | Der Laden | Ein Laden, erste GuV, Bilanz, Cash | Accounting |
| K1 | Was ist er wert? | Die Inhaberin will verkaufen, zwei Preisschilder | Equity Value vs. EV |
| K2 | Die Kette | 40 Filialen, echte Zahlen, Multiples von Wettbewerbern | Bewertung, DCF |
| K2 | Der Käufer | Ein Röstkonzern will übernehmen | M&A, Accretion/Dilution |
| K3 | Der Fonds | Ein PE-Fonds bietet mit Fremdkapital | LBO |
| K3 | Der Superday | Du verteidigst die Zahlen vor dem MD | gemischte Interviewrunde |

Vorteile: ein bekanntes Beispiel senkt die Denklast (Zahlen sind vertraut, nur das Konzept ist neu); die Geschichte
gibt einen Grund weiterzumachen („was passiert mit dem Laden?"); K2- und K3-Einsteiger bekommen eine einseitige
Fallzusammenfassung und sind sofort drin.

**Marcus neu gedacht:** bleibt als Mentor, aber seltener und menschlicher. Kein Mail-Kopf auf jeder Folie, kein
„Senior Coach". Er spricht am Anfang und am Ende einer Lektion und bei Fehlern, in kurzen Sätzen, mit Meinung
(„Diese Frage kam bei mir im Superday. Ich habe sie verhauen."). Die Inhalte kommen ohne Person aus.

---

## 5. Onboarding neu: Können zeigen in 90 Sekunden

Prinzipien: Wert vor Anmeldung (Duolingo verschob die Registrierung hinter die erste Lektion und gewann damit
täglich aktive Nutzer, laut seinem Growth-Lead), Messung statt Selbsteinschätzung, Startvorsprung statt Nullpunkt
(Nunes & Drèze 2006), konkretes Ziel mit Datum (Gollwitzer 1999, Wenn-dann-Pläne).

1. **Landing → „Teste dich mit 5 Fragen"** statt „Mit Investment Banking starten". Keine Begrüßung vorab.
2. **Einstufung mit 5 Fragen, adaptiv.** Erste Frage auf mittlerem Niveau (z. B. Abschreibung +10 auf die drei
   Statements). Richtig → schwerer, falsch → leichter. Nach jeder Antwort ein Satz Erklärung, keine Floskel.
3. **Ergebnis-Bildschirm:** „Du kannst: Accounting-Grundlagen. Lücke: Working Capital, Equity Bridge." Dazu der
   Startpunkt im Kurs und der Gürtel, falls schon verdient. Ehrlich, konkret, und teilbar als Bild.
4. **Eine Frage:** „Wann ist dein Interview?" (Datum, „noch offen" oder „unter 4 Wochen"). Daraus entsteht ein Plan:
   „Bei 10 Minuten am Tag bist du am 15. Januar durch Accounting und Bewertung."
5. **Erste Lektion direkt an der Lücke**, beginnend mit einer Frage.
6. **Erst nach der ersten Lektion:** „Fortschritt sichern? Code per Mail, kein Passwort." Davor nie.

Die Einstufungsfragen zählen schon in den Lernstand (Startvorsprung statt 0/100).

---

## 6. Lektionsaufbau neu (für alle Niveaus)

1. **Einstiegsfrage** (Pretest): die echte Interviewfrage, um die es geht. Falsch ist ausdrücklich in Ordnung.
2. **Kern in 2 bis 4 Folien**, ein Gedanke pro Folie, am Bohne-&-Co.-Fall. K1 mit vorgerechnetem Beispiel, das
   schrittweise ausgeblendet wird; K3 ohne.
3. **2 bis 3 Abruffragen in gemischten Formaten:** Multiple Choice mit plausiblen Distraktoren, Zahl eintippen,
   Reihenfolge legen. Nach jeder Antwort: „sicher / geraten".
4. **Interview-Moment:** „Antworte laut oder schreib zwei Sätze." Danach Musterantwort und Selbsteinschätzung
   („hätte gereicht / knapp / nicht"). Fließt in die Wiederholung ein. Kein KI-Bewerten nötig.
5. **Abschluss:** ein Satz, was du jetzt kannst, und wann es wiederkommt („Kommt in 3 Tagen zurück").

Ziel: mindestens so viele Fragen wie Erklärfolien. Heute 166 zu 241.

---

## 7. Gestaltung neu

### Farbe (Tokens bleiben, nur die Rollen werden strenger)
| Farbe | Rolle | Nie für |
|---|---|---|
| #0A0A0B | Fläche | |
| #F5F5F0 | Text, Linien in reduzierter Deckkraft | |
| #FF6B00 | genau eine Handlung pro Bildschirm + „heute fällig" | Rahmen, Labels, Deko |
| #D4AF37 | verdiente Meisterschaft (Gürtel, gefestigte Themen) | Navigation, Buttons |

Faustregel: Orange auf höchstens 5 % der Fläche. Gold nur, wenn der Nutzer es sich erarbeitet hat; dann bedeutet es etwas.

### Layout
- **Typografie statt Karten.** Hierarchie über Größe, Abstand und dünne Linien. Rahmen nur, wo etwas anklickbar ist.
- **Home = eine Aufgabe.** Groß: „Heute: 6 Fragen, 8 Minuten" und ein Button. Darunter klein und ruhig: Gürtel,
  Serie, Interview-Countdown. Kein Zitat, keine vier Kästen.
- **Kurs = Karte des Falls.** Kapitel von Bohne & Co. als vertikale Linie mit Stationen; erledigt in Off-White,
  gefestigt in Gold, heute in Orange, Rest gedimmt. Keine 49 gleichen Zeilen.
- **Lektion:** Frage oben, Antworten in Daumenreichweite unten, kein leerer Mittelteil.
- **Ein Mono-Label pro Bildschirm** höchstens. Mono für Zahlen, Tabellen und Rechenwege, wo es Sinn ergibt.
- **Keine Icons, keine Emoji.** Bottom-Nav als Wörter. Streak als Zahl („12 Tage"), nicht als Flamme.

### Motivation
- **Ein Hauptmaß: der Gürtel** (gespeist aus Readiness). XP entfallen oder werden unsichtbar.
- **Serie bleibt zweitrangig**, mit einem freien Tag pro Woche ab Tag 7 (Duolingo führte Streak Freeze ein, weil
  Serienabbrüche Nutzer kosten). Keine Schuld-Texte.
- **Kein Nullpunkt:** Einstufung zählt; leere Zustände sagen, was als Nächstes kommt, statt „0/100".

---

## 8. Nicht nach KI aussehen

Typische Merkmale generierter Seiten und Texte (Quellen am Ende) und was wir dagegen tun:

| Merkmal | Bei uns heute | Gegenmittel |
|---|---|---|
| Lila-Blau-Verläufe, Glas-Effekte | nein | bleibt so |
| Karten als Standard, „Hero + drei Kästen" | ja (Home, Kurs, Landing-Prinzipien) | Typografie, Linien, eine Hauptsache |
| Inter überall | ja (Fließtext) | Entscheidung offen, siehe unten |
| Emoji und Deko-Icons | 🔥, Pfeile, Play-Zeichen | entfernen |
| Mono-Großbuchstaben-Label über allem | ja | eins pro Bildschirm |
| Gedankenstriche, „nicht X, sondern Y" | 659 Striche | Stilguide + automatische Prüfung (max. 1 pro Absatz) |
| Gleich lange Sätze und Absätze | teilweise | bewusst kurze Sätze neben langen, Absätze unterschiedlich |
| Erklären, warum etwas wichtig ist | häufig („Genau dieser Unterschied ist die Basis von allem") | streichen, Beispiel zeigen |
| Austauschbare Floskeln | bereits reduziert | weiter nach Stilguide |
| Nichts Eigenes, nichts Konkretes | Kaffeeladen ist eigen | Bohne & Co., echte Superday-Anekdoten (anonymisiert, ohne Banknamen) |

**Das stärkste Gegenmittel ist Eigenheit:** ein durchgehender Fall, eine Figur mit Meinung, konkrete Zahlen,
ein Detail, das nur jemand kennt, der das erlebt hat. Dafür brauche ich von dir 3 bis 5 echte Erlebnisse aus
Bewerbungen (deine oder von Bekannten), anonymisiert.

**Technische Absicherung:** `check:content` bekommt eine Stil-Warnung (Gedankenstriche pro Absatz,
verbotene Floskeln aus dem Stilguide, Emoji). So bleibt es auch bei künftigen Texten sauber.

---

## 9. Reihenfolge und Aufwand

| Etappe | Inhalt | Aufwand | Braucht dich |
|---|---|---|---|
| A | Stil-Prüfung in `check:content`, Icons/Emoji raus, Orange-Regel, Home auf eine Aufgabe | 1 Session | nein |
| B | Onboarding neu: Einstufung (5 Fragen adaptiv), Ergebnis, Interviewdatum, Anmeldung nach Lektion 1 | 1 bis 2 Sessions | Freigabe Fragen |
| C | Neue Frageformate (Zahl eintippen, Sicherheit, Interview-Moment) in der Lektions-Engine | 1 bis 2 Sessions | nein |
| D | Kurs als Fallkarte, Gürtel als Hauptmaß, XP raus | 1 Session | nein |
| E | Storyline Bohne & Co. in K2/K3 einziehen, Lektionen nach neuem Aufbau, modulweise | 1 Session pro Modul | Freigabe je Modul, Anekdoten |
| F | 5 Nutzertests, danach nachschärfen | | du lädst ein |

Vorschlag: A sofort (klein, sicher, sofort sichtbar), dann B (größter Hebel für neue Nutzer), dann C und D,
E läuft danach dauerhaft modulweise. F nach B, damit getestet wird, was neue Nutzer zuerst sehen.

Messgröße für später (braucht Analytics): Anteil der Besucher, die die erste Lektion abschließen, und Anteil,
der am Tag 2 und Tag 7 wiederkommt.

---

## 10. Offene Entscheidungen

1. **Storyline Bohne & Co. über alle Niveaus?** (Empfehlung: ja)
2. **Marcus:** seltener und menschlicher wie oben, oder ganz ohne Figur? (Empfehlung: seltener, mit Meinung)
3. **Schrift Fließtext:** Inter bleibt (Regel in CLAUDE.md) oder Wechsel auf eine weniger verbreitete Schrift?
   (Empfehlung: Inter vorerst behalten, Wirkung entsteht über Layout, nicht über die Schrift.)
4. **Einstufung statt Niveauwahl:** Niveauwahl ganz ersetzen oder als „überspringen" behalten?
   (Empfehlung: Einstufung zuerst, Niveauwahl als kleiner Link „Ich weiß, wo ich stehe")
5. **XP abschaffen?** (Empfehlung: ja, Gürtel + Serie reichen)

---

## Quellen

Lernforschung (Primärliteratur; Dunlosky und Richland in dieser Session gegengeprüft, Rest aus der Fachliteratur):
- Dunlosky et al. (2013), *Improving Students' Learning With Effective Learning Techniques*, Psychological Science in
  the Public Interest 14(1). https://www.aft.org/ae/fall2013/dunlosky
- Richland, Kornell & Kao (2009), *The Pretesting Effect*, JEP: Applied.
  https://learninglab.uchicago.edu/Pre-Testing_files/RichlandKornellKao.pdf
- Roediger & Karpicke (2006), Test-enhanced learning, Psychological Science.
- Butterfield & Metcalfe (2001), Hypercorrection of high-confidence errors, JEP: LMC.
- Kalyuga et al. (2003), The expertise reversal effect, Educational Psychologist.
- Renkl & Atkinson (2003), Fading worked-out steps, Educational Psychologist.
- Fyfe et al. (2014), Concreteness fading, Educational Psychology Review.
- Rohrer & Taylor (2007), Shuffling of mathematics problems, Instructional Science.
- Rawson & Dunlosky (2011), Successive relearning, JEP: General.
- Little, Bjork et al. (2012), Multiple-choice tests exonerated, Psychological Science.
- Kruger & Dunning (1999); Gollwitzer (1999); Nunes & Drèze (2006); Ryan & Deci (2000).

Produkt und Wachstum:
- First Round Review, Interview mit Duolingos Growth-Lead zu verzögerter Registrierung und Streaks.
  https://review.firstround.com/the-tenets-of-a-b-testing-from-duolingos-master-growth-hacker

Merkmale generierter Oberflächen und Texte (Praktiker-Quellen, keine Studien; Einzelmerkmale beweisen nichts):
- https://github.com/Laith0003/ux-skill/wiki/How-to-detect-AI-slop-in-your-design
- https://www.gigazine.net/gsc_news/en/20260423-design-slop
- https://www.creativebloq.com/ai/everything-looks-the-same-now-what
- https://t3n.de/news/ki-texte-erkennen-floskeln-buzzwords-gedankenstriche-chatgpt-1745388/
- https://www.gamestar.de/artikel/ki-texte-und-buecher-ekennen,3457410.html
