# Projektstand (zuletzt aktualisiert: 2026-11-28)

## Live (master)
K1/K2/K3-Lektionsbäume, Supabase-Login (Magic Link) mit Cloud-Sync, Onboarding, Langzeit-Layer Etappe 1+2
(Spacing-Motor, `/session`), Mobile-Polish.

## Offene Branches (gepusht, NICHT gemerged — warten auf „merge das")
- `claude/fix-remove-public-example-api` — entfernt den öffentlichen Endpunkt `/api/example` (leitete beliebige
  Prompts mit dem OpenAI-Key weiter, ohne Auth). **Dringend, sobald möglich mergen.**
- `claude/feat-recall-bank-and-magic-link-fix` — K1-`topicTag`s, Recall-Bank-Lücken, Magic-Link-Landung auf `/`,
  Code-Eingabe als Fallback auf der Gate-Seite.
- `claude/chore-project-foundation` — Umzug nach `C:\dev\career-dojo`, CLAUDE.md, docs/, Prettier, VS Code.

## Offene Aktionen für den Nutzer
- Supabase-Dashboard: Redirect-URLs (`http://localhost:3000/auth/callback` + Prod-URL) und `{{ .Token }}` im
  Magic-Link-E-Mail-Template ergänzen. Ohne das ist der Login-Test nicht möglich.
- OpenAI-Konsole: Nutzung auf unbekannte Aufrufe prüfen, Ausgabenlimit setzen, ggf. Key rotieren.
- 2FA aktivieren: GitHub, Supabase, Vercel, OpenAI, Anthropic.
- Vor öffentlichem Launch: Domain (~10 €/Jahr) und eigenes SMTP (Supabase-Standardversand ist stark limitiert).
- Alter Ordner `C:\Users\kenow\.claude\Interview vorbereitung\career-dojo` bleibt als Backup, bis das Löschen bestätigt wird.

## Befunde der Prüfung (für den Sicherheits-Sprint)
- `next`-Parameter wird ungeprüft an `router.push/replace` übergeben (`auth/callback`, `auth/gate`, `auth/goal`) → `safeNext()`.
- Keine Security-Header (`vercel.json` enthält nur Cache-Regeln). CSP erst später, sie kann Seiten brechen.
- `npm audit --omit=dev` meldet high/critical (u.a. sharp/libvips). Details prüfen und gezielt aktualisieren.
- RLS ist aktiv auf `profiles`, `lesson_progress`, `concept_mastery`, `quiz_attempts` (Eigentümer-Regeln). Einmal den
  Supabase Security Advisor im Dashboard laufen lassen.
- Tutor (`/tutor`) nutzt keine KI-API, nur lokale Daten.
- `src/data/tracks.ts` existiert bereits (Track-Definitionen, vermutlich Legacy) → vor dem Hub-Entwurf prüfen.
- Root `/` ist ein reiner Client-Redirect („Lade…") → wird die öffentliche Landingpage (Session E).

## Nächster Schritt
Session B (Sicherheits-Sprint): `safeNext()`, Security-Header, Login mit Code als Hauptweg, Konto löschen/exportieren,
Turnstile-Captcha, `npm audit`, danach frischer `/code-review`. Modell: Opus 5.5, Plan-Modus. Siehe `ROADMAP.md`.

## Entscheidungen
- Projekt liegt unter `C:\dev\career-dojo` (vorher im `.claude`-Ordner).
- Vorerst keine Monetarisierung, öffentlich und kostenlos.
- Hub-Landingpage bei `/` als dünne Schicht. Routen bleiben (`/home`, `/course` …). Track-Spalte in der DB erst beim 2. Track.
- Lektionen bleiben TypeScript. Markdown-Entscheidung erst nach der Muster-Textüberarbeitung.
- Keine Skills und keine E2E-Tests jetzt. Kein Branch-Schutz auf master (Einzelperson), dafür 2FA.
- Prettier ohne Massenformatierung (VS Code formatiert nur geänderte Zeilen).
