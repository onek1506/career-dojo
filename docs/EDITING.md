# Wo ändere ich was?

Nach jeder Änderung: `npm run typecheck`, dann im Browser ansehen (`npm run dev`).

| Ich will … | Datei |
|---|---|
| Texte der Startseite (`/`) ändern | `src/features/landing/content.ts` |
| Text/Quiz einer Lektion ändern | `src/content/lessons/<lektions-id>.ts` |
| Recall-Frage (Wiederholung in der Session) ändern | `src/content/recall-bank.ts` |
| Wiederholungs-Intervalle, Session-Mix, Härte ändern | `src/lib/mastery/config.ts` |
| Tägliche Marcus-Nachricht auf Home ändern | `src/features/home/lib/marcus-messages.ts` |
| Home (Aufgabe des Tages, Statuszeilen) ändern | `src/features/home/` |
| Texte der Session-Seite ändern | `src/app/session/page.tsx` |
| Onboarding-Folien ändern | `src/features/onboarding/` |
| Login-Seite ändern | `src/app/auth/gate/page.tsx` |
| Farben, Schriften, Abstände ändern | `src/app/globals.css` (`--is-*`-Variablen) |
| Glossar ändern | `src/content/glossary.ts` (sehr große Datei: per Suche öffnen) |

## Aufbau einer Lektion

Eine Lektion ist eine Liste von Folien (`slides`). Typen: `hook` (Einstieg), `concept` (Erklärung),
`minicheck` (Quizfrage, mit `optionFeedback` je Option), `number` (Zahl eintippen), `order` (Reihenfolge, mit
`distractors` auch „Antwort bauen“), `spot-error` (Fehler finden), `estimate` (Schätzen), `statements` (mehrere
Zeilen), `recall` (laut antworten, Selbstbewertung), `summary`, `retention` (Abschluss). Neuer Aufbau:
Frage, Kern, Üben, Interview, Abschluss (Muster: `src/content/lessons/k1-income-statement-t1.ts`).

- `**fett**` in Absätzen wird als fett dargestellt.
- `minicheck`: `correctIndex` zählt ab 0. `solution` ist der Rechenweg, `marcusCorrect`/`marcusWrong` das Feedback.
- `topicTag` an der Lektion legt fest, welchem Thema die Antworten zugeordnet werden (Wiederholung/Statistik).
  Jeder `topicTag` braucht einen Eintrag in `recall-bank.ts`, sonst wird er in der Session übersprungen.
- Neue Lektion: Datei anlegen **und** in `src/features/lesson/micro/registry.ts` eintragen (Import und Listeneintrag). Prüfen, dass
  `nextPath` der Vorgänger-Lektion stimmt.

## Datenbank
Änderungen nie direkt im Dashboard, sondern als neue Datei in `supabase/migrations/` (fortlaufend nummeriert).
