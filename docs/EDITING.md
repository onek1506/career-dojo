# Wo ändere ich was?

Nach jeder Änderung: `npm run typecheck`, dann im Browser ansehen (`npm run dev`).

| Ich will … | Datei |
|---|---|
| Texte der Startseite (`/`) ändern | `src/components/landing/content.ts` |
| Text/Quiz einer Lektion ändern | `src/components/lesson/micro/data/<lektions-id>.ts` |
| Recall-Frage (Wiederholung in der Session) ändern | `src/lib/mastery/recall-bank.ts` |
| Wiederholungs-Intervalle, Session-Mix, Härte ändern | `src/lib/mastery/config.ts` |
| Tägliche Marcus-Nachricht auf Home ändern | `src/lib/home/marcus-messages.ts` |
| Home-Karten (Session, nächste Lektion) ändern | `src/components/home/` |
| Texte der Session-Seite ändern | `src/app/session/page.tsx` |
| Onboarding-Folien ändern | `src/components/onboarding/` |
| Login-Seite ändern | `src/app/auth/gate/page.tsx` |
| Farben, Schriften, Abstände ändern | `src/app/globals.css` (`--is-*`-Variablen) |
| Glossar ändern | `src/data/glossary.ts` (sehr große Datei: per Suche öffnen) |

## Aufbau einer Lektion

Eine Lektion ist eine Liste von Folien (`slides`). Typen: `hook` (Einstieg), `concept` (Erklärung),
`minicheck` (Quizfrage), `recall` (Frage ohne Optionen, Selbstbewertung), `summary`, `retention` (Abschluss).

- `**fett**` in Absätzen wird als fett dargestellt.
- `minicheck`: `correctIndex` zählt ab 0. `solution` ist der Rechenweg, `marcusCorrect`/`marcusWrong` das Feedback.
- `topicTag` an der Lektion legt fest, welchem Thema die Antworten zugeordnet werden (Wiederholung/Statistik).
  Jeder `topicTag` braucht einen Eintrag in `recall-bank.ts`, sonst wird er in der Session übersprungen.
- Neue Lektion: Datei anlegen **und** in `src/components/lesson/micro/registry.ts` eintragen (Import und Listeneintrag). Prüfen, dass
  `nextPath` der Vorgänger-Lektion stimmt.

## Datenbank
Änderungen nie direkt im Dashboard, sondern als neue Datei in `supabase/migrations/` (fortlaufend nummeriert).
