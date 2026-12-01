// ============================================================
// K1 · Modul 01 · Lektion 8: Geld, das in der Halle feststeckt (redesign Etappe 6)
// Structure: Frage → Kern → Üben → Interview → Abschluss.
// Case: Boulderhalle „Überhang", 31. März, alle Zahlen in Tsd. €.
// Working capital (operating, simplified) from the balance sheet canon:
//   Vorräte 15 + Forderungen 10 − Lieferanten 15 − Jahreskarten 50 = −40
//   Negative: Kundinnen finanzieren die Halle vorab.
// Rule: Working Capital steigt → operativer Cash Flow sinkt (und umgekehrt).
// ============================================================

import type { MicroLessonData } from '@/features/lesson/micro/types';

const MODULE = 'MODUL 01 · ACCOUNTING';

export const k1WorkingCapital: MicroLessonData = {
  id: 'k1-acc-8-working-capital',
  module: MODULE,
  titleDe: 'Geld, das in der Halle feststeckt',
  topicTag: 'three-statements',
  nextPath: '/lesson/k1-val-1-was-ist-wert',
  slides: [
    {
      kind: 'minicheck',
      id: 'k1-acc8-pretest-inventory',
      prompt: 'Die Halle kauft Shop-Ware für 10 Tsd. € auf Vorrat und bezahlt sofort. Verkauft ist noch nichts. Was passiert?',
      options: [
        'Gewinn unverändert, Bank −10',
        'Gewinn −10, Bank −10',
        'Gewinn −10, Bank unverändert',
        'Beides unverändert',
      ],
      correctIndex: 0,
      solution: 'Kosten entstehen erst beim Verkauf (Wareneinsatz). Das Geld ist aber sofort weg und steckt jetzt im Regal.',
      optionFeedback: [
        'Kosten werden die Schuhe erst, wenn sie verkauft sind. Bis dahin steckt das Geld im Regal fest. Genau darum geht es jetzt.',
        'Der Gewinn sinkt erst, wenn die Ware verkauft wird, als Wareneinsatz. Vorher ist es nur Geld, das zu Ware geworden ist.',
        'Andersherum. Das Geld ist sofort weg, der Gewinn ist noch nicht betroffen.',
        'Das Geld ist weg, es steckt jetzt im Regal. Nur der Gewinn bleibt vorerst gleich.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Wo Geld festhängt und wo es vorab kommt',
      paragraphs: [
        '**Vorräte** und **Forderungen** binden Geld: Es ist ausgegeben oder verdient, aber noch nicht zurück auf dem Konto. **Lieferantenrechnungen** und **Anzahlungen** wirken umgekehrt: Die Halle hat das Geld schon, bezahlt oder geleistet wird später.',
        'Der Saldo daraus heißt **Working Capital**: Vorräte plus Forderungen minus Lieferanten minus Anzahlungen.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Die Halle hat negatives Working Capital',
      paragraphs: [
        'Bei der Halle ist es **−40**. Das ist kein Warnsignal: Die Jahreskarten sind vorab bezahlt, die Kundinnen finanzieren den Betrieb. Fitnessstudios und Software-Abos funktionieren genauso.',
        'Die Regel für jede Frage: **Steigt das Working Capital, sinkt der Cash Flow aus dem laufenden Geschäft.** Mehr Geld im Regal oder bei Kunden heißt weniger auf dem Konto.',
      ],
      mono: `Vorräte            15
+ Forderungen    + 10
− Lieferanten    − 15
− Jahreskarten   − 50
─────────────────────
Working Capital  − 40`,
    },
    {
      kind: 'minicheck',
      id: 'k1-acc8-rule',
      prompt: 'Die Forderungen der Halle steigen um 6, weil Firmenkunden langsamer zahlen. Was passiert mit dem operativen Cash Flow?',
      options: ['Er sinkt um 6', 'Er steigt um 6', 'Er bleibt gleich, nur die Bilanz ändert sich', 'Er sinkt um 6 × 25 %'],
      correctIndex: 0,
      solution: 'Höhere Forderungen = Umsatz gebucht, Geld noch nicht da. Im Cash Flow wird das abgezogen: −6.',
      optionFeedback: [
        'Der Umsatz ist im Gewinn schon drin, das Geld aber nicht. Die Kapitalflussrechnung zieht die 6 deshalb ab.',
        'Andersherum: Mehr Geld steckt bei Kunden fest, also weniger auf dem Konto.',
        'Die Bilanz ändert sich, und die Kapitalflussrechnung zeigt genau diese Änderung als fehlendes Geld.',
        'Steuern spielen hier keine Rolle. Es geht nur um den Zeitpunkt der Zahlung: −6.',
      ],
    },
    {
      kind: 'statements',
      id: 'k1-acc8-april-cfo',
      prompt:
        'April: Net Income 6, Abschreibung 5. Die Forderungen steigen um 6, die Vorräte sinken um 3. Wie hoch ist der operative Cash Flow?',
      unit: 'Tsd. €',
      rows: [
        { label: 'Veränderung Working Capital', answer: 3 },
        { label: 'Laufendes Geschäft (Cash Flow)', answer: 8 },
      ],
      solution:
        'Working Capital: Forderungen +6, Vorräte −3, zusammen +3. Operativer Cash Flow: 6 Net Income + 5 Abschreibung − 3 Working Capital = 8.',
    },
    {
      kind: 'spot-error',
      id: 'k1-acc8-spot',
      prompt: 'Eine Kandidatin erklärt Working Capital. Ein Satz ist falsch. Welcher?',
      sentences: [
        'Working Capital ist das Geld, das im laufenden Betrieb gebunden ist.',
        'Steigende Forderungen erhöhen den operativen Cash Flow, weil mehr Umsatz gebucht wird.',
        'Steigende Vorräte senken den operativen Cash Flow.',
        'Negatives Working Capital kann ein Vorteil sein, wenn Kunden im Voraus zahlen.',
      ],
      errorIndex: 1,
      feedback: [
        'Dieser Satz stimmt.',
        'Mehr Forderungen heißt: Umsatz ist gebucht, das Geld aber noch beim Kunden. Der operative Cash Flow sinkt.',
        'Dieser Satz stimmt. Geld ist zu Ware im Regal geworden.',
        'Dieser Satz stimmt, die Boulderhalle ist das Beispiel.',
      ],
      solution:
        'Richtig wäre: „Steigende Forderungen senken den operativen Cash Flow, weil Umsatz gebucht ist, das Geld aber noch fehlt.“',
    },
    {
      kind: 'recall',
      id: 'k1-acc8-interview',
      eyebrow: 'Interview',
      prompt:
        'Dein Interviewer fragt: „Was ist Working Capital, und warum interessiert es einen Banker?“ Antworte laut, in zwei bis drei Sätzen.',
      modelAnswer:
        'Working Capital ist das Geld, das im laufenden Betrieb steckt: Vorräte und Forderungen minus Lieferantenverbindlichkeiten und Anzahlungen. Es interessiert, weil es zwischen Gewinn und Cash Flow steht: Wächst es, bindet das Unternehmen Geld, obwohl es Gewinn macht. Bei einer Boulderhalle ist es sogar negativ, weil Jahreskarten vorab bezahlt werden.',
      hint: 'Definition, dann die Regel (steigt, Cash sinkt), dann ein Beispiel.',
    },
    {
      kind: 'retention',
      doneLabel: 'Modul Accounting abgeschlossen.',
      marcus: {
        body: 'GuV, Bilanz, Kapitalflussrechnung, Verknüpfung, Working Capital: Das ist das Fundament, auf dem jede Bewertungsfrage steht. Als Nächstes geht es darum, was die Halle eigentlich wert ist.',
      },
      next: { title: 'Was ist ein Unternehmen wert?', meta: '8 Min' },
    },
  ],
};
