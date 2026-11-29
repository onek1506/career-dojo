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
Befund aus den Musterlektionen: Die Inhalte sind gut (konkret, fachlich korrekt). Eine Neufassung würde mehr
zerstören als verbessern. Deshalb **gezielte Eingriffe statt Neufassung**:
- Bestätigungen („Genau.", „Richtig." als Satzanfang: K1 15×, K3 20×) durch eine inhaltliche Aussage ersetzen.
- Gedankenstriche auf höchstens einen pro Absatz.
- Formeln wie „Der ganze Kern, ein Satz:" streichen, die Aussage direkt hinschreiben.

Muster (Branch `claude/copy-sample-lessons`): `k1-acc-5-cash-flow` und `k3-lbo-3-edge-cases`.
Nach Freigabe: dieselben Eingriffe für die übrigen Lektionen, modulweise.
