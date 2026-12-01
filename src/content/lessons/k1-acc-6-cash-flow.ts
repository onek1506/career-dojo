// ============================================================
// K1 · Modul 01 · Lektion 6: Die drei Schubladen (redesign Etappe 6)
// Structure: Frage → Kern → Üben → Interview → Abschluss.
// Case: Boulderhalle „Überhang", März, alle Zahlen in Tsd. €.
// Kapitalflussrechnung März:
//   Operativ: Net Income 6 + Abschreibung 5 = 11
//   Investitionen: neue Griffe − 8
//   Finanzierung: Kredittilgung − 2
//   Veränderung Bank + 1
// ============================================================

import type { MicroLessonData } from '@/features/lesson/micro/types';

const MODULE = 'MODUL 01 · ACCOUNTING';

export const k1CashFlowT2: MicroLessonData = {
  id: 'k1-acc-6-cash-flow',
  module: MODULE,
  titleDe: 'Die drei Schubladen',
  topicTag: 'three-statements',
  nextPath: '/lesson/k1-acc-7-three-statements',
  slides: [
    {
      kind: 'minicheck',
      id: 'k1-acc6-pretest-repay',
      prompt: 'Die Halle zahlt im März 2 Tsd. € ihres Kredits zurück. Wo taucht das in der GuV auf?',
      options: [
        'Gar nicht, nur die Zinsen stehen in der GuV',
        'Als Kosten von 2',
        'Als negativer Umsatz',
        'Als Abschreibung',
      ],
      correctIndex: 0,
      solution: 'Die Tilgung gibt geliehenes Geld zurück. Das ist kein Aufwand, also nicht in der GuV. Das Geld fließt trotzdem ab.',
      optionFeedback: [
        'Zurückgezahlt wird geliehenes Geld, das war nie Ertrag, also ist die Rückzahlung auch kein Aufwand. Trotzdem verlässt Geld das Konto. Dafür braucht es einen eigenen Bericht.',
        'Die Tilgung ist kein Aufwand: Die Halle gibt nur zurück, was sie geliehen hat. Kosten sind nur die Zinsen.',
        'Umsatz hat mit dem Kredit nichts zu tun. Die Rückzahlung steht gar nicht in der GuV.',
        'Abschreibung gehört zu Anlagen wie den Wänden, nicht zu Krediten.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Ein Bericht nur für das Geld',
      paragraphs: [
        'Die **Kapitalflussrechnung** (Cash Flow Statement) zeigt, wie viel Geld rein- und rausging, sortiert in drei Schubladen:',
        '**Laufendes Geschäft** (Operating): alles aus dem Betrieb der Halle. **Investitionen** (Investing): Wände, Griffe, alles, was Jahre hält. **Finanzierung** (Financing): Geld von Bank und Eigentümern, rein und zurück.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Der März, sortiert',
      paragraphs: [
        'Das laufende Geschäft startet beim Gewinn und korrigiert, was kein Geld war: 6 Net Income plus 5 Abschreibung = **11**.',
        'Investitionen: neue Griffe, **−8**. Finanzierung: Kredittilgung, **−2**. Zusammen: Auf dem Konto ist am Monatsende **1** mehr.',
      ],
      mono: `Laufendes Geschäft  11
Investitionen      − 8
Finanzierung       − 2
──────────────────────
Veränderung Bank   + 1`,
    },
    {
      kind: 'minicheck',
      id: 'k1-acc6-annual-pass',
      prompt: 'Eine Kundin kauft eine Jahreskarte für 600 € und zahlt sofort. In welche Schublade gehört das Geld?',
      options: ['Laufendes Geschäft', 'Finanzierung', 'Investitionen', 'In keine, es ist noch kein Umsatz'],
      correctIndex: 0,
      solution: 'Jahreskarten sind das Kerngeschäft der Halle: laufendes Geschäft, auch wenn der Umsatz erst über das Jahr verteilt wird.',
      optionFeedback: [
        'Die Halle verkauft, was sie anbietet: Klettern. Das ist laufendes Geschäft, egal wann der Umsatz gebucht wird.',
        'Finanzierung heißt Geld von Bank oder Eigentümern. Die Kundin ist keine Geldgeberin, sie kauft eine Leistung.',
        'Investitionen sind Ausgaben für Dinge, die Jahre halten. Hier kommt Geld rein, und zwar aus dem Betrieb.',
        'Die Kapitalflussrechnung zählt Geld, nicht Umsatz. Das Geld ist da, also steht es auch drin.',
      ],
    },
    {
      kind: 'statements',
      id: 'k1-acc6-april',
      prompt:
        'April: Net Income 6, Abschreibung 5. Die Halle baut einen neuen Bereich für 30 und nimmt dafür einen Kredit über 25 auf. Wie sehen die Schubladen aus?',
      unit: 'Tsd. €',
      rows: [
        { label: 'Laufendes Geschäft', answer: 11 },
        { label: 'Investitionen', answer: -30 },
        { label: 'Finanzierung', answer: 25 },
        { label: 'Veränderung Bank', answer: 6 },
      ],
      solution: 'Laufendes Geschäft 6 + 5 = 11. Investitionen −30. Finanzierung +25. Zusammen: 11 − 30 + 25 = +6.',
    },
    {
      kind: 'order',
      id: 'k1-acc6-order-cfs',
      prompt: 'Bring die Kapitalflussrechnung in die übliche Reihenfolge. Ein Baustein gehört nicht hinein.',
      items: [
        'Net Income',
        'Abschreibung wieder addieren',
        'Laufendes Geschäft',
        'Investitionen',
        'Finanzierung',
        'Veränderung Bank',
      ],
      distractors: ['Umsatz'],
      solution:
        'Start beim Net Income, Abschreibung addieren, ergibt das laufende Geschäft. Dann Investitionen, dann Finanzierung, am Ende die Veränderung der Bank. Der Umsatz steht in der GuV, die Kapitalflussrechnung beginnt eine Ebene tiefer.',
    },
    {
      kind: 'recall',
      id: 'k1-acc6-interview',
      eyebrow: 'Interview',
      prompt: 'Dein Interviewer sagt: „Walk me through the cash flow statement.“ Antworte laut, in drei Sätzen.',
      modelAnswer:
        'Die Kapitalflussrechnung beginnt beim Net Income und korrigiert alles, was kein Geld war, etwa die Abschreibung. Das ergibt den Cash Flow aus dem laufenden Geschäft. Dazu kommen die Investitionen und die Finanzierung, und die Summe ist die Veränderung des Kontostands, die in der Bilanz landet.',
      hint: 'Start beim Net Income, dann drei Schubladen, dann wohin das Ergebnis geht.',
    },
    {
      kind: 'retention',
      doneLabel: 'Die drei Schubladen abgeschlossen.',
      marcus: {
        body: '„Walk me through the cash flow statement“ kommt fast immer. Wer beim Net Income anfängt und mit dem Kontostand aufhört, ist durch. Als Nächstes hängen wir alle drei Berichte zusammen.',
      },
      next: { title: 'Der Groschen fällt', meta: '9 Min' },
    },
  ],
};
