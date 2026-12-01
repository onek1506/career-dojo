# Projektstand (zuletzt aktualisiert: 2026-12-01)

## Live (master)
K1/K2/K3-Lektionsbäume, Supabase-Login (Magic Link) mit Cloud-Sync, Onboarding, Langzeit-Layer Etappe 1+2
(Spacing-Motor, `/session`), Mobile-Polish. Hotfix gemerged: der öffentliche OpenAI-Endpunkt `/api/example` ist entfernt.

## Offene Branches — gepusht, NICHT gemerged (warten auf „merge das")
Die Kette baut aufeinander auf. **Ein Merge von `claude/chore-remove-legacy` übernimmt alles bis dahin.**

- `claude/chore-project-foundation` — Umzug, CLAUDE.md, docs/, Prettier, VS Code.
- `claude/feat-code-login` — K1-Tags, Recall-Bank, `safeNext()`, Security-Header, Login mit Code als Hauptweg.
- `claude/chore-security-deps` — Next 16.4.6, `npm audit` 0 Lücken.
- `claude/feat-account-data` — Daten-Export und Konto löschen (`/api/account/delete`).
- `claude/chore-guardrails` — `npm test`, `npm run check:content`, GitHub-CI, Lint-Basis.
- `claude/feat-landing` — Landingpage bei `/`, Metadaten, robots.txt, sitemap.xml.
- `claude/feat-home-session-card` — Home-Karte mit echten Fälligkeiten.
- `claude/fix-streak-first-day` — kein „Streak unterbrochen" für neue Nutzer.
- `claude/feat-glossary-seo` — Glossar serverseitig + 125 Begriffsseiten.
- `claude/docs-feature-inventory` — Inventur der Altlasten.
- `claude/feat-readiness` — Interview-Readiness-Spiegel (Etappe 3).
- `claude/feat-belts-share` — Dojo-Gürtel + „Fortschritt teilen".
- `claude/copy-detemplate-k1` — 32 Schablonen-Floskeln aus K1 entfernt, Stilguide-Entwurf.
- `claude/chore-remove-legacy` — **Kettenende.** ~25.300 Zeilen Altlast entfernt (Freigabe erteilt), `/lesson/[id]`
  nur noch Micro-Lektionen, Routing-Skript in den Layout-`<head>` verschoben (keine React-Warnung mehr).

Separat, als Vorschlag: `claude/copy-sample-lessons` (baut auf dem Kettenende auf) — zwei Musterlektionen nach dem
Stilguide (gezielte Eingriffe statt Neufassung) + typografische Apostrophe in der UI. Merge erst nach Durchsicht.

**Merge-Voraussetzung:** Mail-Template mit `{{ .Token }}` in Supabase gesetzt und ein echter Login per Code geklappt
(sonst bekommen Nutzer nach dem Merge keinen Code).

## Offene Aktionen für den Nutzer
- Supabase: im Browser anmelden, dann setzt Claude Template und Redirect-URLs laut `docs/supabase-email-template.md`
  (Projekt `grjgmoiqzvnrpjxvlyaw`). Danach einmal echt per Code anmelden (Code kommt ins eigene Postfach).
- `SUPABASE_SERVICE_ROLE_KEY` selbst in `.env.local` und Vercel eintragen (Secret — darf Claude nicht übertragen).
- Vercel: im Browser anmelden und die Domain nennen; dann setzt Claude `NEXT_PUBLIC_SITE_URL` (kein Secret).
- OpenAI-Ausgabenlimit, 2FA (GitHub, Supabase, Vercel, OpenAI, Anthropic) — selbst.
- Vor öffentlichem Launch: eigenes SMTP (Resend + Domain), Impressum/Datenschutz (Angaben nötig).
- Alter Ordner `C:\Users\kenow\.claude\Interview vorbereitung\career-dojo` bleibt als Backup bis Löschfreigabe.

## Neu auf `claude/feat-app-polish` (baut auf K3 auf, nicht gemerged)
- Logo (Serif-Schriftzug + Goldquadrat, `src/components/site/Logo.tsx`), App-Icons per `node scripts/make-icons.mjs`.
- iPhone: installierbare Web-App mit App-Modus (`is-app`, `web-only`/`app-only`), Installationshinweis; native
  App vorbereitet, siehe `docs/ios-app.md` (braucht Mac oder Cloud-Build und Apple-Konto).
- Login-Seite gekürzt, Profil neu geordnet (Attrappen entfernt: Sprache, Push, Lernzeit, Track, Marcus-Notizen),
  K4 ohne Schein-Warteliste, „Freund herausfordern“ (`/q/[id]`, Teilen-Knopf am Lektionsende).
- Offen, braucht Bestätigung: alte `src/app/favicon.ico` (Next-Standard) und ungenutzte Dateien
  (`MarcusTestimonials.tsx`, `lib/testimonials.ts`) löschen; kürzere Mail-Vorlage in Supabase eintragen.

## Hinweise für Sessions
- **Neuer Ordneraufbau (Phase 1, Branch `claude/chore-phase1-foundation`):** `src/features/<feature>/` (Komponenten, Logik in `lib/`), `src/content/` (Lektionen, Glossar, Recall-Bank), `src/lib/` nur Querschnitt. Die Karte in `CLAUDE.md` nennt noch die alten Pfade; Aktualisierung wartet auf Freigabe (Datei wird nicht mitten in einer Session geändert). Maßgeblich bis dahin: `docs/EDITING.md`.
- Sessions in `C:\dev\career-dojo` starten; dann läuft die Vorschau (`career-dojo`, Port 3000) aus dem richtigen Ordner.
- `next dev` schreibt `AGENTS.md` selbst um — mitcommitten. Nach gelöschten Routen erst `next dev` starten, sonst
  meldet der Typecheck veraltete Typen in `.next/dev/types`.
- Prüf-Befehle: `npm run typecheck`, `npm run lint`, `npm test`, `npm run check:content`.

## Befunde / Stand der Qualität
- Lint: 7 Warnungen (0 Fehler). `check:content`: 50 Lektionen, 0 Fehler, 0 Hinweise, Stil-Hinweise in 27 Lektionen. 57 Tests.
- CSP-Basis aktiv (frame-ancestors, object-src, base-uri, form-action); script-src braucht Nonces. RLS aktiv auf allen 4 Tabellen.
- Gürtel und Readiness-Höchststand liegen nur lokal (nicht in der Cloud).

## Nächste Schritte
**Launch-Sprint (seit 2026-12-01 live, master 0ffd307):** Store-Anleitung und Mail-Anbieter: `docs/app-stores.md`. Logo nur Schriftzug. Nächster Schritt: native iOS-App per Capacitor, Build über GitHub Actions (macOS-Runner), kein Play Store. Lücken-Fix, Anti-KI-Bereinigung, Feedback-Bogen;
Vorlagen für Logo, TikTok, App Store und Recht in `docs/launch-sprint.md`. Offen für den Nutzer: Migration
`0006_feedback.sql` im Supabase SQL-Editor ausführen. Ebenen K1/K2/K3 heißen in der UI Grundlagen/Interview-Logik/Superday, „Block X" entfällt.

**Bei „weiter": Checkliste am Ende von `docs/review-2026-12.md` abarbeiten** (Review Dezember 2026: K3,
Hauptseite, Lektions-Einstellungen, Aufgabenmechanik, Sicherheit). Branch von master, nach „merge das" mergen.

0. **Überarbeitung** nach `docs/concept-redesign.md` (Entscheidungen dort festgehalten, Storyline Boulderhalle
   „Überhang"). Kette: `claude/chore-remove-legacy` → `claude/docs-redesign-concept` →
   `claude/feat-entry-durchstich` (Etappe 1+2) → `claude/feat-redesign-stage3` (Etappe 3) →
   `claude/docs-user-test` (Etappe 4) → **`claude/feat-task-formats` (Kettenende, Etappe 5)**. Nutzertests führt der Nutzer
   durch (5 Personen); Ergebnisse anonymisiert an Claude geben. Etappe 5 (Aufgabenformate) fertig,
   Etappe 6 (auf `claude/chore-phase1-foundation`): **K1 Modul 01 Accounting komplett auf Boulderhalle** (8 Lektionen)
   **und Modul 02 Bewertung** (4 Lektionen: Wert = Zukunft, Enterprise/Equity Value, Brücke und Multiples,
   drei Methoden). Zahlenwelt in den Kopfkommentaren. Rechenblöcke mit `npm run format:blocks` ausrichten.
   Kein K1-Inhalt nennt mehr den Kaffeeladen. **Modul 03 Fit/Interview** (3 Lektionen) ebenfalls neu. Damit ist
   **K1 komplett** im neuen Aufbau. **K2 als Deal-Story „Projekt Überhang“** (Branch `claude/content-k2-deal-story`):
   neue Einstiege aller 16 Lektionen (`scripts/k2-deal-hooks.mjs`), fünf Fallaufgaben mit festen Zahlen, K2 frei von
   Stil-Hinweisen. **K3 als Superday zum selben Deal** (Branch `claude/content-k3-superday`, Kettenende): 16 Einstiege,
   drei Fallaufgaben; alle 50 Lektionen ohne Stil-Hinweise. Offen: K2/K3-Multiple-Choice ohne Fehlerdiagnose.
   **Live seit 2026-12-01:** master = gesamte Kette bis K2 (Merge-Commit d0e98f7), Vercel-Deployment geprüft.
   Supabase-Mail-Vorlage mit Code ist eingetragen. Offen: echter Login-Test per Code, Site URL auf die Live-Domain
   (siehe `docs/supabase-email-template.md`), „merge das“ für K3 (`claude/content-k3-superday`).
1. Nach Freigabe der Muster: Stilguide-Eingriffe modulweise auf alle Lektionen (gezielt, nicht neu schreiben).
2. Bindung Teil 2: Streak-Freeze, Erinnerungen (braucht SMTP/Domain), Freundes-Challenge.
3. Analytics (PostHog EU + Einwilligung) und Rechtstexte, sobald Angaben/Keys vorliegen.
4. Gürtel/Readiness in Supabase synchronisieren.

## Entscheidungen
- Projekt unter `C:\dev\career-dojo`. Vorerst keine Monetarisierung, öffentlich und kostenlos.
- `/` ist der neutrale Hub (Gold = Marke, Orange = IB). Track-Spalte in der DB erst beim zweiten Track.
- Keine KI-Live-Interview-Funktion vorerst. Login: Code zuerst, Link als Zweitweg.
- Lektionen bleiben TypeScript. Texte: gezielte Eingriffe nach Stilguide statt Neufassung.
- Kein Branch-Schutz auf master; Prettier ohne Massenformatierung.
