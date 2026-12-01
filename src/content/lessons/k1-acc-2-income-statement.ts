// ============================================================
// K1 · Modul 01 · Lektion 2: Die GuV, Teil 2 (redesign Etappe 6)
// Structure: Frage → Kern → Üben → Interview → Abschluss.
// Case: Boulderhalle „Überhang", März, alle Zahlen in Tsd. €.
// Continues from Teil 1 (operatives Ergebnis 15 = EBITDA):
//   Kletterwände 600 über 10 Jahre → Abschreibung 60 pro Jahr = 5 pro Monat
//   EBITDA 15 − Abschreibung 5 = EBIT 10
//   EBIT 10 − Zinsen 2 (Kredit für die Wände) = Ergebnis vor Steuern 8
//   Steuern 25 % (vereinfacht) = 2 → Net Income 6
// ============================================================

import type { MicroLessonData } from '@/features/lesson/micro/types';

const MODULE = 'MODUL 01 · ACCOUNTING';

export const k1IncomeStatementT2: MicroLessonData = {
  id: 'k1-acc-2-income-statement',
  module: MODULE,
  titleDe: 'Die GuV, Teil 2',
  topicTag: 'three-statements',
  nextPath: '/lesson/k1-acc-3-balance-sheet',
  slides: [
    {
      kind: 'minicheck',
      id: 'k1-acc2-pretest-da',
      prompt:
        'Die Halle hat Kletterwände für 600 Tsd. € gebaut. Sie halten zehn Jahre. Wie viel davon steht im März als Kosten in der GuV?',
      options: ['5 Tsd. €', '600 Tsd. €', '60 Tsd. €', '0 €'],
      correctIndex: 0,
      solution: '600 ÷ 10 Jahre = 60 pro Jahr. 60 ÷ 12 Monate = 5 Tsd. € im März.',
      optionFeedback: [
        'Die Wände werden auf ihre Nutzungsdauer verteilt: 600 ÷ 10 Jahre ÷ 12 Monate = 5. Diese Verteilung hat einen Namen, und um den geht es jetzt.',
        '600 ist der Kaufpreis. In der GuV wird er auf die zehn Jahre verteilt, in denen die Wände genutzt werden.',
        '60 ist ein ganzes Jahr. Für einen Monat sind es 60 ÷ 12 = 5.',
        'Die Wände nutzen sich jeden Monat ab. Dieser Wertverlust ist ein Kostenpunkt in der GuV.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Die 15 heißen EBITDA',
      paragraphs: [
        'Das operative Ergebnis aus Teil 1, 15 Tsd. €, heißt **EBITDA**: Earnings Before Interest, Taxes, Depreciation and Amortization. Auf Deutsch das Ergebnis vor Zinsen, Steuern und Abschreibungen.',
        'Banker mögen EBITDA, weil es zeigt, was das Geschäft selbst verdient. Wie die Halle finanziert ist und wie alt ihre Wände sind, spielt dafür noch keine Rolle. Deshalb lassen sich zwei Hallen damit gut vergleichen.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Abschreibung: die Wände, verteilt',
      paragraphs: [
        'Die Wände haben 600 Tsd. € gekostet und halten zehn Jahre. Statt den ganzen Betrag in einem Monat abzuziehen, verteilt die GuV ihn: 5 pro Monat. Das ist die **Abschreibung** (Depreciation, kurz D&A).',
        'Zieht man sie vom EBITDA ab, bleibt das **EBIT** (Earnings Before Interest and Taxes): das Ergebnis aus dem laufenden Geschäft, nach dem Verschleiß der Wände.',
      ],
      mono: `EBITDA                  15
− Abschreibung         − 5
──────────────────────────
EBIT                    10`,
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Zinsen, Steuern, Net Income',
      paragraphs: [
        'Die Wände wurden zum Teil mit einem Kredit bezahlt. Dafür fallen im März **2** an Zinsen an. Übrig bleibt das Ergebnis vor Steuern: 8.',
        'Darauf zahlt die Halle Steuern, hier vereinfacht 25 %, also 2. Was ganz unten steht, ist der Gewinn: **Net Income**, 6 Tsd. €.',
      ],
      mono: `EBIT                    10
− Zinsen               − 2
Ergebnis vor Steuern     8
− Steuern (25 %)       − 2
──────────────────────────
Net Income               6`,
    },
    {
      kind: 'order',
      id: 'k1-acc2-order-staircase',
      prompt: 'Bring die Zwischenergebnisse der GuV in die richtige Reihenfolge, von oben nach unten. Eines gehört nicht in die GuV.',
      items: ['Umsatz', 'Bruttogewinn', 'EBITDA', 'EBIT', 'Ergebnis vor Steuern', 'Net Income'],
      distractors: ['Kontostand'],
      solution:
        'Umsatz, Bruttogewinn, EBITDA, EBIT, Ergebnis vor Steuern, Net Income. Der Kontostand steht nicht in der GuV: Gewinn ist nicht dasselbe wie Geld auf dem Konto.',
    },
    {
      kind: 'statements',
      id: 'k1-acc2-new-wall',
      prompt:
        'Die Halle baut einen neuen Bereich. Die Abschreibung steigt von 5 auf 9 pro Monat, alles andere bleibt gleich. Wie sieht die GuV im April aus?',
      unit: 'Tsd. €',
      rows: [
        { label: 'EBITDA', answer: 15 },
        { label: 'EBIT', answer: 6 },
        { label: 'Steuern', answer: 1 },
        { label: 'Net Income', answer: 3 },
      ],
      solution:
        'EBITDA bleibt 15, weil es vor der Abschreibung steht. EBIT: 15 − 9 = 6. Nach 2 Zinsen bleiben 4, davon 25 % Steuern = 1. Net Income 3.',
    },
    {
      kind: 'spot-error',
      id: 'k1-acc2-spot-ebitda',
      prompt: 'Eine Kandidatin erklärt EBITDA. Ein Satz ist falsch. Welcher?',
      sentences: [
        'EBITDA ist das Ergebnis vor Zinsen, Steuern und Abschreibungen.',
        'Man nutzt es, um Unternehmen mit unterschiedlicher Finanzierung zu vergleichen.',
        'Weil die Abschreibungen fehlen, entspricht EBITDA dem Geld, das am Ende auf dem Konto landet.',
        'Bei der Boulderhalle sind es im März 15 Tsd. €.',
      ],
      errorIndex: 2,
      feedback: [
        'Dieser Satz stimmt, das ist die Definition.',
        'Dieser Satz stimmt. Zinsen hängen an der Finanzierung, deshalb stehen sie unter dem EBITDA.',
        'EBITDA ist kein Geldfluss. Steuern, Zinsen, neue Wände und andere Ausgaben fehlen darin, obwohl sie echtes Geld kosten.',
        'Dieser Satz stimmt: 85 Bruttogewinn minus 70 Betriebskosten.',
      ],
      solution:
        'Richtig wäre: „EBITDA ist ein Näherungswert für das operative Ergebnis, aber kein Geldfluss.“ Was wirklich aufs Konto kommt, zeigt die Kapitalflussrechnung, ein paar Lektionen weiter.',
    },
    {
      kind: 'recall',
      id: 'k1-acc2-interview',
      eyebrow: 'Interview',
      prompt:
        'Dein Interviewer fragt: „Was ist der Unterschied zwischen EBITDA und EBIT?“ Antworte laut, in zwei Sätzen, mit einem Beispiel.',
      modelAnswer:
        'EBITDA ist das operative Ergebnis vor Zinsen, Steuern und Abschreibungen, EBIT zieht zusätzlich die Abschreibungen ab. Bei der Boulderhalle sind es 15 und 10 Tsd. €: Die 5 dazwischen sind die Abschreibung der Kletterwände, also der verteilte Kaufpreis.',
      hint: 'Erst der eine Unterschied (Abschreibung), dann die Zahlen 15 und 10.',
    },
    {
      kind: 'retention',
      doneLabel: 'Die GuV, Teil 2 abgeschlossen.',
      marcus: {
        body: 'Von 100 Umsatz bis 6 Net Income, Zeile für Zeile. Wer EBITDA mit Geld auf dem Konto verwechselt, fällt in jedem zweiten Interview auf. Du nicht mehr.',
      },
      next: { title: 'Was der Laden besitzt', meta: '8 Min' },
    },
  ],
};
