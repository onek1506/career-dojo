# Launch-Sprint Dezember 2026

Stand: Branch `claude/feat-launch-sprint`. Teile 1, 2 und 5 sind im Code umgesetzt. Teile 3, 4 und 6 sind
Vorlagen zum Weiterarbeiten.

## 1. Lücken-Bug in Ergebnis-Ansichten (umgesetzt)

**Ursache:** Der Inhaltsbereich der Lektion wird auf volle Höhe gestreckt (`LessonLayout`, `[&>*]:flex-1`). Die
Multiple-Choice-Folie schob die Antworten auf dem Handy per `max-sm:mt-auto` an den unteren Rand („Daumenzone").
Bei kurzen Fragen entstand so eine Lücke von 150 bis 250 px zwischen Frage und Antworten. Das Feedback unter
den Antworten wirkte dadurch abgerissen.

**Fix**
| Ziel | Änderung |
|---|---|
| Web (Desktop und mobiler Browser) | `max-sm:mt-auto` entfernt: Antworten und Feedback stehen direkt unter der Frage (`gap-5`). Die Daumenzone bleibt erhalten, weil der Prüfen-Knopf fest in der Fußleiste sitzt. |
| Web-App (PWA, App-Modus) | `h-screen`/`min-h-screen` → `h-dvh`/`min-h-dvh` in allen Seiten. `100vh` ist auf iOS höher als der sichtbare Bereich, die Fußleiste rutschte unter die Browserleiste. `dvh` folgt dem tatsächlich sichtbaren Bereich. |
| Native App (iOS, Capacitor später) | Safe-Areas waren schon gesetzt (`env(safe-area-inset-top/bottom)` in `LessonLayout`). Mit `dvh` passt die Höhe auch im WKWebView. Beim Capacitor-Setup `viewport-fit=cover` beibehalten und `contentInset: 'never'` setzen, sonst doppelte Ränder. |

Geprüft im Browser bei 375 × 812 (vorher und nachher).

## 2. Anti-KI-Look (umgesetzt plus Regeln)

**Typische Merkmale und Stand bei Career Dojo**
| Merkmal | Stand |
|---|---|
| Gedankenstriche als Satzverbinder (— / –) | Lektionen: Stilprüfung warnt (`npm run check:content -- --style`), 0 Treffer. UI: keine. Halbgeviertstrich nur in Spannen („1.–3. Semester"), das ist korrekte Typografie. |
| Trennpunkte `·` zwischen Wörtern | **Bereinigt:** Labels wie „K3 · BLOCK A · ACCOUNTING" werden als „K3, BLOCK A: ACCOUNTING" angezeigt (`micro/label.ts`). Home, Profil, Readiness, Lektionsende, Seitentitel ohne `·`. |
| Farbverläufe, Standard-Icons, Emojis | Keine Verläufe, keine Icon-Bibliothek mehr, Emojis sind in Lektionen ein Fehler in der Inhaltsprüfung. |
| Symmetrische Einheits-Karten | Zusammenfassung war ein Stapel gleicher Karten mit Punkt. **Jetzt:** nummerierte Liste mit Trennlinien (01, 02, 03). |
| Gleiche Satzanfänge, Buzzwords, Begeisterung | Landing-Texte geprüft: sachlich, keine Ausrufezeichen, kein „Meistere", „nahtlos", „Next Level". Stilguide verbietet Floskeln. |
| Erfundener Social Proof | Testimonials entfernt (frühere Runde). |

**Regeln für neue UI (ergänzt `docs/style-guide-de.md`)**
1. Labels als Text, nicht als Punkt-Kette. Komma oder Doppelpunkt.
2. Höchstens ein Ausrufezeichen pro Bildschirm, besser keins.
3. Listen nummerieren oder mit Linien trennen statt gleicher Karten.
4. Zahlen konkret („5 bis 10 Minuten"), keine Adjektive wie „blitzschnell".
5. Satzanfänge in einer Liste variieren; nie drei Sätze mit „Du" hintereinander.
6. Kein Text, der sich selbst lobt („einzigartig", „revolutionär").

## 3. Logo-Briefing (zum Kopieren)

Für Bild-KIs auf Englisch, weil die Modelle damit verlässlicher arbeiten:

```
Design a logo for "Career Dojo", a free learning app that prepares university students for investment banking
interviews, one question at a time.

Brand core: disciplined daily practice, like training in a dojo. Calm confidence, not hype. The feeling of a
well-made financial newspaper meets a quiet martial arts training hall.

Audience: ambitious students aged 19 to 26 in Germany, applying for internships and full-time roles at banks and
private equity firms. They distrust flashy apps and respect craft.

Tone: serious, precise, warm. Editorial, not corporate. No playfulness, no cartoon mascot.

What makes it different: real interview questions instead of theory, spaced repetition, one continuous case
(a bouldering gym that gets acquired) from beginner to superday level.

Visual language:
- Wordmark "Career Dojo" in a high-contrast serif in the spirit of Instrument Serif, lowercase or title case.
- One small geometric mark: a solid square in muted gold (#D4AF37), a reference to a belt knot or a dojo mat
  seen from above, or a stamp/seal. It must work alone as an app icon at 32 px.
- Colors only: near-black #0A0A0B, off-white #F5F5F0, gold #D4AF37. Orange #FF6B00 only as a tiny optional accent.
- Flat, no gradients, no 3D, no shadows, no glow, no stock icons (no briefcase, no rising chart, no graduation cap,
  no karate figure, no yin-yang, no Japanese characters).
- Should look as if a type designer drew it by hand, slightly imperfect optical spacing is welcome.

Deliver: horizontal wordmark, square app icon (mark only, on #0A0A0B), monochrome version.
Square format, plain background, vector style.
```

Hinweis: Das aktuelle Logo (Serif-Schriftzug plus Goldquadrat, `src/components/site/Logo.tsx`) folgt bereits
dieser Richtung. Ein neues Logo ersetzt `scripts/make-icons.mjs` als Quelle der App-Icons.

## 4. TikTok-Skript (ElevenLabs-fertig) und Szenenplan

**Format:** 9:16, 28 bis 32 Sekunden, deutsch, Bildschirmaufnahme der App plus Text-Overlays. Eine Stimme.

**Stimmwahl in ElevenLabs:** männlich oder weiblich, Mitte 20, ruhig und trocken, leichter Humor. Suchbegriffe in
der Voice Library: „conversational", „calm", „German", „young adult". Einstellungen: Stability 40 bis 50,
Similarity 75, Style 15 bis 25, Speaker Boost an. Modell: Multilingual v2 (oder neuer).

**Sprechertext** (Pausen als `<break>`-Tags, die ElevenLabs versteht; Regie in eckigen Klammern nur zur Orientierung,
vor dem Einfügen löschen):

```
[trocken, direkt, leicht schnell]
Die Halle hat Kletterwände für sechshunderttausend Euro gebaut. <break time="0.4s" />
Wie viel davon ist im März Kosten? <break time="1.0s" />

[ruhiger, verschwörerisch]
Genau diese Frage bekommst du im Bank-Interview. <break time="0.3s" />
Und die meisten sagen: sechshunderttausend. <break time="0.6s" />

[Betonung auf „falsch", dann sachlich]
Falsch. <break time="0.4s" />
Die Wände halten zehn Jahre. <break time="0.3s" /> Also verteilt sich das. <break time="0.3s" />
Fünftausend pro Monat. <break time="0.8s" />

[wärmer, langsamer]
Career Dojo stellt dir jeden Tag solche Fragen. <break time="0.3s" />
Und holt sie zurück, kurz bevor du sie vergisst. <break time="0.5s" />

[klar, Abschluss]
Kostenlos. Ohne Anmeldung. Link in der Bio.
```

**Szenenplan**
| Zeit | Bild | Overlay-Text | Ton |
|---|---|---|---|
| 0,0–2,0 s | Handy in der Hand, App zeigt die Frage (Folie 1 von `k1-acc-2-income-statement`) | „Bank-Interview, Frage 1" | Hook-Satz 1 |
| 2,0–4,5 s | Zoom auf die vier Antworten | „Was sagst du?" | „Wie viel davon …" |
| 4,5–9,0 s | Finger tippt „600 Tsd. €" | „90 % sagen das" (nur wenn belegt, sonst „Die meisten sagen das") | Satz 2 |
| 9,0–14,0 s | Antwort wird rot, Feedback erscheint | „Falsch." | Auflösung |
| 14,0–19,0 s | Richtige Antwort grün, Rechenweg 600 / 10 / 12 | „5 Tsd. € pro Monat" | Rechnung |
| 19,0–25,0 s | Schneller Schnitt: Home mit fälligen Wiederholungen, Lektionsende | „Kommt wieder, bevor du's vergisst" | Nutzenversprechen |
| 25,0–30,0 s | Logo auf #0A0A0B, Adresse | „Link in Bio" (Adresse klein darunter) | CTA |

**Ablauf nach deinem Go**
1. Du erzeugst das Audio in ElevenLabs und lädst die MP3 herunter (Export, kein Login-Austausch).
2. Ich nehme die Bildschirmaufnahmen im Browser-Pane bei 390 × 844 auf (Screenshots je Szene) und lege einen
   Schnittplan mit Zeitmarken an.
3. Schnitt in CapCut (Desktop): Audio als Leitspur, Bilder nach Szenenplan, Overlays in Inter, Weiß auf Schwarz.
4. Upload über die TikTok-App oder TikTok Studio als Entwurf, Veröffentlichung durch dich.

Tipp für organisches Wachstum: dasselbe Muster als Serie („Bank-Interview, Frage 2 …"), feste Uhrzeit,
die Auflösung erst nach 8 Sekunden. Kommentare mit der falschen Antwort sind gewollt.

## 5. Feedback-Bogen (umgesetzt)

**Platzierung:** Am Lektionsende (Retention-Folie), unter „Eine Frage daraus an jemanden schicken". Nur wenn die
Lektion gut lief (mindestens die Hälfte richtig): Peak-End-Regel, die Erinnerung an die Lektion ist positiv
und die Antwortbereitschaft hoch. Höchstens alle 3 Tage, nach dreimal „Nicht jetzt" nie wieder.

**Ablauf (zwei Stufen, niedrige Hürde)**
1. „Kurz gefragt: Wie lief die Lektion?" mit drei Knöpfen: **Lief / Ging so / Hat gehakt**. Ein Tipp genügt.
2. Danach eine konkrete Nachfrage passend zur Antwort, Text freiwillig:
   - Lief: „Was hat dir am meisten gebracht?"
   - Ging so: „Was hat dich kurz stocken lassen?"
   - Hat gehakt: „Wo genau hat es gehakt? Ein Satz reicht."
3. „Senden" (geht auch ohne Text), danach „Danke, das lesen wir."

**Technik:** `src/features/feedback/` (Komponente, Regel mit Test). Tabelle `feedback` per Migration
`supabase/migrations/0006_feedback.sql`: nur Insert erlaubt (auch ohne Konto), niemand kann per API lesen,
Text auf 500 Zeichen begrenzt, Zeilen werden mit dem Konto gelöscht. Auswertung im Supabase-Dashboard:
```sql
select mood, count(*) from feedback group by mood;
select created_at, page, mood, note from feedback where note is not null order by created_at desc limit 50;
```

**Aktion für dich:** Die Migration im Supabase SQL-Editor ausführen (Inhalt von `0006_feedback.sql` einfügen,
„Run"). Bis dahin zeigt der Bogen nach dem Senden „Hat nicht geklappt".

## 6. Apple App Store und Recht (Checkliste)

### Technik und Apple-Richtlinien
- [ ] **Apple Developer Program** (99 $/Jahr). Als Privatperson anmelden: dein Name erscheint als Anbieter im Store.
      Organisation (z. B. UG) braucht eine D-U-N-S-Nummer.
- [ ] **Bau ohne Mac:** Capacitor-Projekt anlegen, Build über Codemagic oder Expo EAS (Cloud-Mac). Details in
      `docs/ios-app.md`.
- [ ] **Bundle-ID** festlegen, z. B. `app.careerdojo.ios`. App-Icon 1024 px liegt in `assets/app-store-icon-1024.png`.
- [ ] **Guideline 4.2 (Mindestfunktionalität), gegen „Web-Wrapper"-Ablehnung**, mindestens zwei davon:
  - Lektionen offline (Inhalte sind Code, lassen sich mitliefern)
  - lokale Push-Erinnerung an fällige Wiederholungen (`@capacitor/local-notifications`, ohne Server)
  - Haptik bei richtigen Antworten (`@capacitor/haptics`)
  - Widget „Heute fällig" (später, braucht Swift)
- [ ] **Login und Konto löschen (Guideline 5.1.1(v)):** Wer ein Konto anlegen kann, muss es in der App löschen
      können. Ist vorhanden: Profil → Daten → Konto löschen (`/api/account/delete`).
- [ ] **Sign in with Apple (4.8):** nur Pflicht bei Logins über Google, Facebook usw. Login per E-Mail-Code ist
      davon ausgenommen.
- [ ] **App Privacy Labels** in App Store Connect:
  - Kontaktdaten: E-Mail-Adresse, mit Identität verknüpft, Zweck „App-Funktionalität"
  - Nutzungsdaten: Produktinteraktion (Lernfortschritt), verknüpft, „App-Funktionalität"
  - Sonstige Daten: Feedback-Text, verknüpft (falls angemeldet), „Produktverbesserung"
  - Kein Tracking, keine Werbung, keine Drittanbieter-Analytics (solange PostHog nicht aktiv ist)
- [ ] **Privacy Manifest** (`PrivacyInfo.xcprivacy`): verwendete „Required Reason APIs" angeben (UserDefaults
      durch Capacitor-Plugins).
- [ ] **Altersfreigabe:** Fragebogen ausfüllen, Ergebnis 4+. **Kategorie:** Bildung.
- [ ] **Store-Angaben:** Name, Untertitel (30 Zeichen), Beschreibung, Schlüsselwörter, Screenshots 6,9" und 6,5",
      Support-URL, Datenschutz-URL (Pflicht).
- [ ] **TestFlight:** interne Tester sofort, externe (bis 10.000) nach kurzer Beta-Prüfung. Die 5 Personen aus
      dem Nutzertest zuerst.
- [ ] **Review-Hinweise:** Demo-Zugang beilegen, da der Login per E-Mail-Code läuft. Vorschlag: Testkonto mit
      fester Adresse und Hinweis, dass alle Lektionen auch ohne Konto funktionieren.
- [ ] **Export Compliance:** nur Standard-HTTPS, daher „verwendet keine nicht ausgenommene Verschlüsselung"
      (`ITSAppUsesNonExemptEncryption = NO`).

### Recht (Deutschland, nicht-kommerziell)
- [ ] **EU-Händlerstatus (DSA)** in App Store Connect angeben: „kein Händler", solange nicht kommerziell.
      Ohne Angabe wird die App in der EU nicht angezeigt.
- [ ] **Impressum (§ 5 DDG):** Bei kostenlosen Angeboten umstritten, sicherer ist eins; öffentliche App
      im Store gilt in der Praxis als geschäftsmäßig. Name, ladungsfähige Anschrift, E-Mail. Seite `/impressum`,
      in der App erreichbar.
- [ ] **Datenschutzerklärung (Art. 13 DSGVO):** Seite `/datenschutz`, Inhalte:
  - Verantwortlicher, Kontakt
  - Daten: E-Mail (Login), Lernfortschritt, Feedback-Texte, technische Logs
  - Rechtsgrundlage: Art. 6 Abs. 1 lit. b (Vertrag/Nutzung), Feedback: lit. f (berechtigtes Interesse)
  - Empfänger und Auftragsverarbeiter: Supabase (Region prüfen, EU bevorzugt), Vercel, E-Mail-Versand
  - Drittlandtransfer: Vercel/Supabase USA, EU-US Data Privacy Framework bzw. Standardvertragsklauseln
  - Speicherdauer: bis Kontolöschung; anonyme Feedbacks 24 Monate
  - Rechte: Auskunft, Löschung, Export (in der App vorhanden), Beschwerde bei der Aufsichtsbehörde
  - Lokaler Speicher (localStorage) für Fortschritt ohne Konto: technisch notwendig, kein Banner nötig (§ 25 Abs. 2 TDDDG)
  - KI-APIs: derzeit keine. Falls später: Anbieter, Zweck, keine Nutzung zum Training, Hinweis vor der Eingabe
  - Analytics: derzeit keine. Falls PostHog: nur mit Einwilligung (Banner), EU-Hosting
- [ ] **AV-Verträge (Art. 28 DSGVO):** Supabase und Vercel stellen DPAs bereit, im Dashboard akzeptieren und ablegen.
- [ ] **Nutzungsbedingungen:** kurz, Seite `/nutzungsbedingungen`:
  - kostenlos, ohne Anspruch auf Verfügbarkeit
  - Inhalte dienen der Vorbereitung, keine Anlage- oder Finanzberatung, keine Garantie für Interview-Erfolg
  - Fallbeispiele (Boulderhalle „Überhang") sind erfunden
  - Missbrauch (automatisierte Anfragen, Spam im Feedback) führt zur Sperre
  - Haftung beschränkt auf Vorsatz und grobe Fahrlässigkeit, ausgenommen Schäden an Leben, Körper, Gesundheit.
    Formulierung vor dem Launch anwaltlich prüfen lassen (z. B. Generator von eRecht24 oder IT-Recht-Kanzlei)
- [ ] **Markenrecht:** „Career Dojo" im DPMA- und EUIPO-Register prüfen, bevor Logo und Store-Eintrag festgelegt werden.
- [ ] **Bankennamen:** keine Logos oder Namen echter Banken in Werbung und Screenshots (Markenrecht, Irreführung).

### Reihenfolge
1. Impressum, Datenschutz, Nutzungsbedingungen als Seiten (brauchen deine Angaben: Name, Anschrift, E-Mail).
2. Feedback-Migration ausführen, eigenes SMTP für Login-Mails.
3. Capacitor plus zwei native Funktionen (Offline, Erinnerungen).
4. Developer-Konto, TestFlight mit Testpersonen, dann Einreichung.
