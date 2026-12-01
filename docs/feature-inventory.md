# Feature-Inventur (Stand 2026-11-28)

Grundlage: Welche Seiten sind aus der aktuellen App erreichbar (Landingpage, Onboarding, Home-Navigation
Home · Kurs · Statistik · Profil)? Ermittelt über alle Links und `router.push`-Ziele im Code.

## Kern — bleibt
`/`, `/home`, `/course`, `/lesson/[id]` (Micro-Lektionen K1/K2/K3), `/session`, `/stats`, `/profile`,
`/onboarding/start`, `/auth/*`, `/glossary`, `/glossary/[id]`, `/api/account/delete`.

## Verwaist — kein Link führt hierher
| Route | Zeilen | Bemerkung |
|---|---:|---|
| `/review` | 522 | alte Wiederholung auf Basis der Legacy-Inhalte; ersetzt durch `/session` |
| `/tutor` | 432 | „Tutor"-Chat ohne echte KI (lokale Antworten) — wirkt wie KI, ist es nicht |
| `/solve`, `/solve/[type]` | 609 | McKinsey-Solve/BCG/Bain-Übungen (+ `online-tests.ts`, 449) |
| `/brainteasers` | 261 | Daten bleiben ggf. für K3-Lektion „Brainteaser" interessant |
| `/install` | 233 | alte Installationsseite (Install-Banner wurden bereits entfernt) |
| `/quiz/[id]` | 20 | |
| `/onboarding` | 5 | leitet nur auf `/onboarding/start` weiter |

## Legacy-Insel — nur untereinander verlinkt
- `/skill-tree` (173) mit 4-Track-Inhalten: `src/data/ib-content.ts` (5.218), `consulting-content.ts` (3.040),
  `pe-content.ts` (466), `vc-content.ts` (360), `content.ts` (77), Maskottchen `characters.ts` (302).
- Alte Einzel-Lektionen: `src/components/lesson/{income-statement, balance-sheet, cash-flow-statement,
  three-statements-linked}` (zusammen ~9.000) mit Routen `/lesson/balance-sheet` usw.
- Prototyp-Micro-Lektionen `acc-1-income-statement`, `acc-1c-ebit` (in `income-statement-micro.ts`).
- Nicht mehr importiert: `src/components/BottomNav.tsx` (51).
- `src/app/lesson/[id]/page.tsx` (1.106) enthält neben dem Micro-Pfad den kompletten Legacy-Renderer;
  nach dem Aufräumen schrumpft sie auf den Micro-Pfad.

**Summe: rund 26.000 Zeilen, grob die Hälfte des Codes.**

## Empfehlung
1. Verwaiste Routen und die Legacy-Insel in einem eigenen Branch entfernen (git-Historie bewahrt alles).
2. `/lesson/[id]` auf Micro-Lektionen reduzieren; unbekannte IDs → 404.
3. Brainteaser-Daten behalten, falls sie später als K3-Übung zurückkommen sollen — sonst ebenfalls weg.
4. Danach: `check:content` meldet keine Hinweise mehr, Lint-Warnungen sinken deutlich, Builds und jede Suche
   im Code werden schneller und günstiger (weniger Token).

Wichtig vor dem Löschen: `/stats` hängt nicht an den Legacy-Inhalten (geprüft); `/review` nutzt
`src/lib/use-review-stats.ts` und fällt mit weg.

**Status: wartet auf Freigabe zum Löschen.**
