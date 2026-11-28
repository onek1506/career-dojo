@AGENTS.md

# Career-Dojo — Arbeitsregeln

Duolingo-artige Interview-Vorbereitung (aktuell: Investment Banking). Next.js 16 (Turbopack), Supabase, Vercel.
Chat auf Deutsch; Code, Kommentare und Commit-Messages auf Englisch.

Sessionstart: `docs/STATE.md` lesen. Sessionende: aktualisieren. Plan und Reihenfolge: `docs/ROADMAP.md`.

## Standing Rules
- Kein Agenten-Fanout, kein Workflow-Tool. Alles im Main-Loop (ein Multi-Agent-Lauf hat ~2,5 Mio Token verbrannt). Subagents nur auf ausdrückliche Anweisung.
- Nach jeder Änderung im echten Browser-Preview verifizieren, nie nur tsc/Build/HTTP 200. Vorher bestätigen, welche Registry tatsächlich rendert (siehe Karte).
- Design-Tokens exakt: #0A0A0B / #F5F5F0 / #FF6B00 / #D4AF37. Schriften: Instrument Serif / JetBrains Mono / Inter. Keine Icons in neuer UI. Tokens liegen in `src/app/globals.css` (`--is-*`).
- Git: Branch von master, chirurgische Änderungen, Branch pushen, **Merge nach master nur nach ausdrücklichem „merge das"**. Neue Aufgaben dürfen auf dem Branch der vorherigen aufbauen.
- Löschen/Überschreiben (auch getrackte Dateien entfernen) sowie Änderungen an `.env*`, `.gitignore`, Infrastruktur nur nach Bestätigung.
- Keine Secrets in Chat, Code oder Commits. `.env.local` bleibt lokal.

## Karte
- Lektionen: Daten in `src/components/lesson/micro/data/<id>.ts`. Gerendert wird NUR über `src/components/lesson/micro/registry.ts` (`/lesson/[id]`). `src/lib/home/lesson-registry.ts`, `src/lib/course/course-utils.ts` u.a. sind Metadaten für Navigation/Skill-Tree.
- K1/K2/K3 = Niveaus (Einstiegskategorien), K4 = nur Orientierung ohne Lektionsbaum. IDs: `k1-…`, `k2-…`, `k3-…`.
- Langzeit-Layer: `src/lib/mastery/` (`config.ts` = einzige Stelle für Intervalle/Mix; `engine.ts`, `session.ts`, `recall-bank.ts`). Ohne `topicTag` an der Lektion (oder `conceptTag` je Frage) wird nichts getrackt. Ohne Eintrag in `recall-bank.ts` wird ein fälliges Konzept in der Session übersprungen.
- Auth/Supabase: `src/lib/supabase/` (AuthProvider, Client), Seiten in `src/app/auth/`. Schema in `supabase/migrations/` (Änderung = neue nummerierte Datei). RLS ist auf jeder Tabelle Pflicht.
- Onboarding: `src/components/onboarding/`, Profil: `src/lib/onboarding/profile.ts`.
- Legacy (vor Nutzung prüfen, ob noch aktiv): `src/data/{ib,consulting,pe,vc}-content.ts`, `src/data/tracks.ts`, `/solve`, `/quiz`, `/review`.

## Token-Hygiene
- Große Dateien nie komplett lesen, sondern Grep/Zeilenbereich: `src/data/ib-content.ts` (5k Zeilen), `consulting-content.ts`, `glossary.ts`, `src/app/lesson/[id]/page.tsx`.
- Lange Ausgaben kürzen (`| tail`). Screenshots nur zur finalen Abnahme, sonst Seitentext/read_page.
- CLAUDE.md nicht mitten in einer Session ändern.

## Befehle
- Dev: Preview-Config `career-dojo` (Port 3000). `npm run typecheck`, `npm run lint`, `npm run format -- <dateien>`.
- Vor jedem Commit: `npm test` (Vitest, inkl. Inhaltsprüfung) und `npm run check:content` (lesbarer Bericht). Die
  GitHub-CI führt typecheck, lint, test und check:content bei jedem Push aus.
- Texte: `docs/style-guide-de.md`. Readiness/Gürtel: `src/lib/readiness/`.
- Next 16 hat Breaking Changes: bei unbekannten APIs gezielt das passende Kapitel in `node_modules/next/dist/docs/` lesen.

## Weiteres
- „Wo ändere ich was?": `docs/EDITING.md`.
- Alter Todo-Lock-Workflow (TODO.md): `docs/archive/CLAUDE.old.md`, nur auf Zuruf „Setz dich an die Todos".
