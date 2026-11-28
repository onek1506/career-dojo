# Projektstand (zuletzt aktualisiert: 2026-11-28)

## Live (master)
K1/K2/K3-Lektionsbäume, Supabase-Login (Magic Link) mit Cloud-Sync, Onboarding, Langzeit-Layer Etappe 1+2
(Spacing-Motor, `/session`), Mobile-Polish. **Noch live: öffentlicher Endpunkt `/api/example` (siehe unten).**

## Offene Branches — gepusht, NICHT gemerged (warten auf „merge das")
Merge-Reihenfolge = Liste von oben nach unten. Jeder Branch baut auf dem vorherigen auf.

1. `claude/fix-remove-public-example-api` — entfernt `/api/example` (leitete beliebige Prompts mit dem OpenAI-Key
   weiter, ohne Auth). Eigenständig von master. **Dringend.**
2. `claude/chore-project-foundation` — Umzug, CLAUDE.md, docs/, Prettier, VS Code.
3. `claude/feat-code-login` — enthält `claude/feat-recall-bank-and-magic-link-fix` (K1-Tags, Recall-Bank, Magic-Link-
   Landung) + `safeNext()` + Security-Header + Login mit Code als Hauptweg.
   **Erst mergen, wenn das Mail-Template `{{ .Token }}` enthält** (sonst kein Code in der Mail).
4. `claude/chore-security-deps` — Next 16.4.6, sharp 0.35, audit fix → `npm audit` 0 Lücken.
5. `claude/feat-account-data` — Profil „Deine Daten": Export (JSON) und Konto löschen (`/api/account/delete`).
6. `claude/chore-guardrails` — Inhaltsprüfung (`npm run check:content`), Vitest (`npm test`), GitHub-CI, Lint-Basis.
   CI auf GitHub grün.
7. `claude/feat-landing` — öffentliche Landingpage bei `/`, Metadaten, robots.txt, sitemap.xml, Manifest-Farben.
8. `claude/feat-home-session-card` — Home-Karte zeigt echte Fälligkeiten (`useTodaySession`, geteilt mit `/session`).
9. `claude/fix-streak-first-day` — kein „Streak unterbrochen" für neue Nutzer, ruhigere Streak-Texte.
10. `claude/feat-glossary-seo` — serverseitiges Glossar + eine Seite pro Begriff (125), Sitemap mit 127 URLs.
11. `claude/docs-feature-inventory` — `docs/feature-inventory.md`: ~26.000 Zeilen Altlast, **wartet auf Löschfreigabe**.
12. `claude/feat-readiness` — Interview-Readiness-Spiegel (Etappe 3) auf `/stats` + Zeile auf `/home`; ersetzt die
    Stärken/Schwächen-Matrix, die für aktuelle Lektionen nie Daten bekam.
13. `claude/feat-belts-share` — Dojo-Gürtel (Weiß/Gelb/Orange/Schwarz, nur Palette, steigen nur) + „Fortschritt teilen".
14. `claude/copy-detemplate-k1` — Schablonen-Floskeln aus K1 entfernt (32 Stellen), `docs/style-guide-de.md` (Entwurf).
    **Letzter Branch der Kette — ein Merge dieses Branches übernimmt 2–14.**

Am einfachsten: Branch 1 sofort mergen. Danach den jeweils letzten Branch der Kette (enthält alle davor) in einem
Schritt, sobald der Code-Login mit echter Mail getestet ist.

## Offene Aktionen für den Nutzer
- Supabase-Dashboard: Mail-Template und Redirect-URLs laut `docs/supabase-email-template.md`.
- `SUPABASE_SERVICE_ROLE_KEY` ist in `.env.local` leer → aus Supabase (Settings → API) eintragen, ebenso in Vercel
  (Production). Ohne ihn meldet „Konto löschen" „gerade nicht verfügbar".
- Domain: `NEXT_PUBLIC_SITE_URL=https://deine-domain` in Vercel setzen, sobald die Domain verbunden ist
  (Sitemap, Robots, Metadaten nutzen sonst die Vercel-URL). Domain auch in Supabase Redirect-URLs eintragen.
- OpenAI-Konsole: Nutzung prüfen, Ausgabenlimit setzen, ggf. Key rotieren.
- 2FA: GitHub, Supabase, Vercel, OpenAI, Anthropic.
- Vor öffentlichem Launch: eigenes SMTP (z.B. Resend mit der eigenen Domain), Impressum und Datenschutz (Angaben
  des Nutzers nötig).
- Alter Ordner `C:\Users\kenow\.claude\Interview vorbereitung\career-dojo` bleibt als Backup bis Löschfreigabe.

## Hinweise für Sessions
- Sessions immer in `C:\dev\career-dojo` starten. Eine Session, die im alten Ordner begann, startet die Vorschau
  aus dem alten Ordner (dann: `npx next dev --port 3001` aus dem neuen Ordner und im Browser-Tab öffnen).
- `next dev` (ab 16.4) schreibt `AGENTS.md` selbst um — das ist gewollt, einfach mitcommitten.
- Prüf-Befehle: `npm run typecheck`, `npm run lint`, `npm test`, `npm run check:content`.

## Befunde / Altlasten
- `check:content`: 2 Hinweise — `acc-1-income-statement`, `acc-1c-ebit` (Prototyp-Lektionen) sind nicht in der
  K-Navigation; gehören zur Feature-Inventur zusammen mit `/lesson/balance-sheet`, `/cash-flow-statement`,
  `/three-statements-linked`, `/solve`, `/quiz`, `/review`, `src/data/*-content.ts`, `src/data/tracks.ts`.
- Lint: 32 Warnungen (meist `set-state-in-effect` beim Laden aus localStorage) — bewusst als Warnung, Umbau später.
- `/glossary` ist clientseitig gerendert mit Icons → für SEO serverseitig umbauen.
- CSP fehlt bewusst noch (braucht Nonces).
- RLS aktiv auf allen 4 Tabellen; Supabase Security Advisor einmal im Dashboard laufen lassen.

## Nächste Schritte
1. Altlasten löschen (nach Freigabe, siehe `docs/feature-inventory.md`), danach `/lesson/[id]` verschlanken.
2. Stilguide freigeben → 2–3 Musterlektionen neu schreiben → Rest je Modul.
3. Bindung Teil 2: Streak-Freeze, Erinnerungen (braucht SMTP/Domain), Freundes-Challenge.
4. Analytics (PostHog EU + Einwilligung) und Rechtstexte, sobald Angaben/Keys vorliegen.
5. Gürtel und Readiness in die Cloud synchronisieren (heute nur lokal).

## Entscheidungen
- Projekt liegt unter `C:\dev\career-dojo`. Vorerst keine Monetarisierung, öffentlich und kostenlos.
- `/` ist der neutrale Hub (Gold = Marke, Orange = IB). Routen bleiben (`/home`, `/course` …). Track-Spalte in der DB
  erst beim zweiten Track. Keine KI-Live-Interview-Funktion vorerst.
- Login: Code aus der Mail ist der Hauptweg, Link der Zweitweg.
- Lektionen bleiben TypeScript. Keine Skills, keine E2E-Tests jetzt, kein Branch-Schutz auf master.
- Prettier ohne Massenformatierung (VS Code formatiert nur geänderte Zeilen).
