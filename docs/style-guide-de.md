# Stilguide Texte (Entwurf, wartet auf Freigabe)

Ziel: Texte sollen klingen wie ein erfahrener Mensch, der etwas erklärt, nicht wie ein Template.
`npm run check:content` prüft Struktur, nicht Stil — dieser Guide gilt beim Schreiben und im Review.

## Regeln
1. **Keine Schablonen-Sätze.** Ein Satz, der in mehr als zwei Lektionen wortgleich vorkommt, wird umgeschrieben
   oder gestrichen. Bereits entfernt: „Schau nochmal, du hast es gleich." (23×), „Fast — …" als Pflicht-Einstieg
   (23×), „Aber das hat Zeit." (9×).
2. **Fehler-Feedback = der konkrete Hinweis.** Die Oberfläche bietet „Nochmal versuchen"; der Text muss nicht
   dazu auffordern. Kein „Fast", wenn die Antwort weit daneben lag.
3. **Gedankenstriche sparsam** — höchstens einer pro Absatz. Lieber zwei Sätze.
4. **Keine Dreierreihen als Stilmittel** („konkret, persönlich, ehrlich"), außer der Inhalt hat wirklich drei Teile.
5. **Zahlen und Beispiele statt Adjektive.** „35 € nach Betriebskosten" statt „ein ordentlicher Gewinn".
6. **Fachbegriffe englisch, der Rest deutsch.** EBIT, Enterprise Value, Working Capital bleiben; keine
   Denglisch-Füllwörter.
7. **Typografie:** typografische Apostrophe (geht’s), Minus als „−" in Rechnungen, Euro mit Leerzeichen (20 €).
8. **Marcus' Ton je Niveau:** K1 geduldig und konkret (Kaffeeladen-Welt), K2 direkt wie im Interview-Call,
   K3 knapp und fordernd. Nie herablassend, nie Hype.
9. **Verbotene Floskeln:** „Tauche ein", „Lass uns gemeinsam", „Spannend, oder?", „Kein Problem!", „Easy",
   „Game-Changer", Emojis in Lektionstexten.

## Vorgehen für die große Überarbeitung
Zwei bis drei Musterlektionen nach diesem Guide neu schreiben → Freigabe → Rest je Modul.

## UI ohne KI-Look (seit 2026-12)
1. Labels als Text, nicht als Punkt-Kette („K3, Block A: Accounting", nicht „K3 · Block A · Accounting").
   Lektionsdaten dürfen `·` enthalten, die Anzeige wandelt es um (`src/features/lesson/micro/label.ts`).
2. Höchstens ein Ausrufezeichen pro Bildschirm, besser keins.
3. Listen nummerieren oder mit Linien trennen statt gleicher Karten.
4. Zahlen konkret („5 bis 10 Minuten"), keine Adjektive wie „blitzschnell".
5. Satzanfänge variieren; nie drei Sätze hintereinander mit „Du".
6. Kein Text, der sich selbst lobt („einzigartig", „revolutionär"). Keine Icons, keine Verläufe, keine Emojis.
