// ============================================================
// K1 · Modul 01 · Lektion 1: Die GuV, Teil 1 (redesign Etappe 6 sample)
// Structure: Frage → Kern → Üben → Interview → Abschluss.
// Case: Boulderhalle „Überhang", one month, all figures in Tsd. €.
// Number world (module 01 canon):
//   Umsatz 100 (Eintritte + Mitgliedschaften 80, Shop + Bistro 20)
//   COGS 15 (Einkauf der verkauften Ware) → Bruttogewinn 85
//   OpEx 70 (Miete 30, Personal 35, Marketing 5) → operatives Ergebnis 15 (= EBITDA)
// Teil 2 names the 15 (EBITDA) and continues to Net Income.
// ============================================================

import type { MicroLessonData } from '@/features/lesson/micro/types';

const MODULE = 'MODUL 01 · ACCOUNTING';

export const k1IncomeStatementT1: MicroLessonData = {
  id: 'k1-acc-1-income-statement',
  module: MODULE,
  titleDe: 'Die GuV, Teil 1',
  topicTag: 'three-statements',
  nextPath: '/lesson/k1-acc-2-income-statement',
  slides: [
    {
      kind: 'minicheck',
      id: 'k1-acc1-pretest-gp',
      prompt:
        'Die Boulderhalle nimmt im März 100 Tsd. € ein. 20 davon kommen aus Shop und Bistro, und die verkaufte Ware hat im Einkauf 15 gekostet. Was bleibt nach diesen direkten Kosten?',
      options: ['85 Tsd. €', '5 Tsd. €', '80 Tsd. €', '115 Tsd. €'],
      correctIndex: 0,
      solution: '100 Umsatz − 15 Wareneinsatz = 85 Tsd. €.',
      optionFeedback: [
        'Die Ware wird vom gesamten Umsatz abgezogen: 100 − 15 = 85. Genau diese Zahl hat einen eigenen Namen, und um den geht es jetzt.',
        '5 ist nur das, was Shop und Bistro allein übrig lassen (20 − 15). Gefragt ist die ganze Halle: 100 − 15.',
        '80 ist der Umsatz ohne Shop und Bistro. Abgezogen wird aber nur die Ware, nicht der ganze Shop-Umsatz: 100 − 15.',
        'Kosten werden abgezogen, nicht addiert. 100 − 15 = 85.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Die GuV liest man von oben nach unten',
      paragraphs: [
        'Die **GuV** (Gewinn- und Verlustrechnung, englisch **Income Statement**) ist der erste der drei großen Finanzberichte. Oben steht, was reinkommt. Darunter wird Stufe für Stufe abgezogen. Unten steht, was übrig bleibt.',
        'Alle Zahlen hier sind in Tausend Euro, kurz Tsd. €. So stehen sie in jedem Geschäftsbericht, und so rechnet man auch im Interview.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Umsatz und Bruttogewinn',
      paragraphs: [
        'Ganz oben steht der **Umsatz** (Revenue): 100 Tsd. € im März, 80 aus Eintritten und Mitgliedschaften, 20 aus Shop und Bistro.',
        'Direkt darunter kommen die Kosten der verkauften Ware, der **Wareneinsatz** oder **COGS** (Cost of Goods Sold): Kletterschuhe, Chalk und Getränke für 15. Was bleibt, heißt **Bruttogewinn** (Gross Profit).',
        'Auffällig: Eintritte kosten fast nichts zusätzlich. Ob 300 oder 310 Leute klettern, die Wand ist dieselbe. Deshalb ist der Bruttogewinn einer Halle so hoch.',
      ],
      mono: `Umsatz                 100
− Wareneinsatz        − 15
──────────────────────────
Bruttogewinn            85`,
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Die Kosten, die immer laufen',
      paragraphs: [
        'Die Halle hat weitere Kosten, die nicht an einem verkauften Produkt hängen: Miete 30, Personal für Theke, Trainings und Routenbau 35, Marketing 5. Zusammen sind das die **Betriebskosten** (OpEx, Operating Expenses): 70.',
        'Sie fallen an, egal ob der März voll oder leer war. Zieht man sie ab, bleibt das **operative Ergebnis**: 15. In der nächsten Lektion bekommt es seinen Fachnamen.',
      ],
      mono: `Bruttogewinn            85
− Betriebskosten      − 70
──────────────────────────
Operatives Ergebnis     15`,
    },
    {
      kind: 'minicheck',
      id: 'k1-acc1-cogs-or-opex',
      prompt: 'Welche dieser Ausgaben gehört in den Wareneinsatz (COGS)?',
      options: [
        'Einkauf der Kletterschuhe, die im Shop verkauft wurden',
        'Miete für die Halle',
        'Werbung auf Instagram',
        'Gehalt der Thekenkraft',
      ],
      correctIndex: 0,
      solution: 'COGS sind nur die Kosten der Ware, die tatsächlich verkauft wurde. Miete, Werbung und Gehälter laufen unabhängig davon: Betriebskosten.',
      optionFeedback: [
        'Die Schuhe wurden verkauft, ihr Einkaufspreis hängt direkt an diesem Verkauf. Das ist Wareneinsatz.',
        'Die Miete fällt jeden Monat gleich an, egal was verkauft wird. Das sind Betriebskosten.',
        'Werbung soll Umsatz bringen, hängt aber an keinem einzelnen Verkauf. Betriebskosten.',
        'Das Gehalt läuft, auch wenn an einem Tag niemand etwas kauft. Betriebskosten.',
      ],
    },
    {
      kind: 'statements',
      id: 'k1-acc1-april',
      prompt:
        'Im April kommen 10 Tsd. € mehr aus Eintritten rein. Ware und Betriebskosten bleiben wie im März. Wie sieht die GuV jetzt aus?',
      unit: 'Tsd. €',
      rows: [
        { label: 'Umsatz', answer: 110 },
        { label: 'Bruttogewinn', answer: 95 },
        { label: 'Operatives Ergebnis', answer: 25 },
      ],
      solution:
        'Umsatz 100 + 10 = 110. Wareneinsatz bleibt 15, Bruttogewinn 95. Betriebskosten bleiben 70, operatives Ergebnis 25. Zehn mehr Umsatz, zehn mehr Ergebnis: Eintritte kosten fast nichts zusätzlich.',
    },
    {
      kind: 'order',
      id: 'k1-acc1-order-guv',
      prompt: 'Bring die Zeilen der GuV in die richtige Reihenfolge, von oben nach unten. Eine gehört gar nicht hinein.',
      items: ['Umsatz', 'Wareneinsatz abziehen', 'Bruttogewinn', 'Betriebskosten abziehen', 'Operatives Ergebnis'],
      distractors: ['Kauf einer neuen Kletterwand'],
      solution:
        'Umsatz, Wareneinsatz abziehen, Bruttogewinn, Betriebskosten abziehen, operatives Ergebnis. Die neue Wand steht nicht als Kauf in der GuV, sie wird über Jahre verteilt. Wie, kommt in der nächsten Lektion.',
    },
    {
      kind: 'recall',
      id: 'k1-acc1-interview',
      eyebrow: 'Interview',
      prompt:
        'Dein Interviewer fragt: „Was ist der Unterschied zwischen Umsatz und Bruttogewinn?“ Antworte laut, in zwei Sätzen, mit der Boulderhalle als Beispiel.',
      modelAnswer:
        'Umsatz ist alles, was reinkommt, bevor etwas abgezogen wird. Der Bruttogewinn ist der Umsatz minus die direkten Kosten der verkauften Ware, bei der Halle 100 minus 15 Wareneinsatz, also 85 Tsd. €. Davon müssen dann noch Miete, Personal und alle anderen Betriebskosten bezahlt werden.',
      hint: 'Erst die Definition, dann die Zahl: 100 minus 15.',
    },
    {
      kind: 'retention',
      doneLabel: 'Die GuV, Teil 1 abgeschlossen.',
      marcus: {
        body: 'Umsatz minus Kosten kann jeder. Den Unterschied zwischen Wareneinsatz und Betriebskosten erklären im ersten Call erstaunlich wenige sauber. Du jetzt schon.',
      },
      next: { title: 'Die GuV, Teil 2', meta: '9 Min' },
    },
  ],
};
