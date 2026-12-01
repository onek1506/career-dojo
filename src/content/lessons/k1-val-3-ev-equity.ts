// ============================================================
// K1 · Modul 02 · Lektion 3: Die Brücke (redesign Etappe 6)
// Structure: Frage → Kern → Üben → Interview → Abschluss.
// Case: Boulderhalle „Überhang", alle Zahlen in Tsd. €.
// Canon: see k1-val-1-was-ist-wert.ts
//   Brücke: Enterprise Value 1.260 − Nettoschulden 200 = Equity Value 1.060
//   Multiples: EV / EBITDA = 1.260 / 180 = 7,0x
//              Equity Value / Net Income = 1.060 / 72 ≈ 14,7x (KGV)
// Drill: 8x statt 7x → EV 1.440, Equity 1.240
// ============================================================

import type { MicroLessonData } from '@/features/lesson/micro/types';

const MODULE = 'MODUL 02 · BEWERTUNG';

export const k1EvEquityT2: MicroLessonData = {
  id: 'k1-val-3-ev-equity',
  module: MODULE,
  titleDe: 'Die Brücke',
  topicTag: 'ev-equity',
  nextPath: '/lesson/k1-val-4-methoden',
  slides: [
    {
      kind: 'number',
      id: 'k1-val3-pretest-ev',
      prompt: 'Eine andere Firma: Equity Value 500, Schulden 200, Bargeld 20. Wie hoch ist der Enterprise Value?',
      answer: 680,
      unit: 'Tsd. €',
      solution: '500 + 200 Schulden − 20 Bargeld = 680.',
      hints: [
        { value: 720, text: 'Bargeld wird abgezogen, nicht addiert: Es kommt beim Kauf mit und senkt den echten Preis.' },
        { value: 300, text: 'Schulden werden addiert: Wer kauft, muss sie übernehmen.' },
        { value: 700, text: 'Fast. Das Bargeld von 20 fehlt noch, es wird abgezogen.' },
        { value: 280, text: 'Andersherum: Schulden addieren, Bargeld abziehen.' },
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Die Brücke in einer Zeile',
      paragraphs: [
        'Schulden minus Bargeld heißen zusammen **Nettoschulden** (Net Debt). Bei der Halle: Kredit 260 minus Bank 60 = 200.',
        'Damit ist die Brücke eine einzige Rechnung: **Enterprise Value − Nettoschulden = Equity Value.** Im Interview gehst du sie in beide Richtungen.',
      ],
      mono: `Enterprise Value  1.260
− Nettoschulden   − 200
───────────────────────
Equity Value      1.060`,
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Kennzahlen passend kombinieren',
      paragraphs: [
        'Ein **Multiple** setzt einen Wert ins Verhältnis zu einer Ertragsgröße. Die Regel: Der Enterprise Value gehört allen Geldgebern, also passt er zu Größen **vor Zinsen**: EBITDA, EBIT, Umsatz. Der Equity Value gehört den Eigentümern, also passt er zu Größen **nach Zinsen**: Net Income.',
        'Bei der Halle: EV / EBITDA = 1.260 / 180 = **7,0x**. Equity Value / Net Income = 1.060 / 72 = rund **14,7x**. Das zweite heißt **KGV** (Kurs-Gewinn-Verhältnis, englisch P/E).',
      ],
    },
    {
      kind: 'minicheck',
      id: 'k1-val3-mismatch',
      prompt: 'Welche Kennzahl passt NICHT zusammen?',
      options: ['Equity Value / EBITDA', 'Enterprise Value / EBITDA', 'Enterprise Value / Umsatz', 'Aktienkurs / Gewinn je Aktie'],
      correctIndex: 0,
      solution: 'EBITDA steht vor den Zinsen und gehört allen Geldgebern. Dazu passt nur der Enterprise Value.',
      optionFeedback: [
        'EBITDA ist eine Größe vor Zinsen, sie gehört allen Geldgebern. Der Equity Value gehört nur den Eigentümern. Das passt nicht zusammen.',
        'Diese passt: beides vor Zinsen, beides für alle Geldgeber.',
        'Diese passt: Umsatz steht ganz oben, vor allen Zinsen.',
        'Diese passt: Kurs und Gewinn je Aktie sind beide Größen für Eigentümer, nach Zinsen. Das ist das KGV.',
      ],
    },
    {
      kind: 'order',
      id: 'k1-val3-order-bridge',
      prompt: 'Bring die Schritte vom Enterprise Value zum Wert je Anteil in die richtige Reihenfolge. Einer gehört nicht hinein.',
      items: ['Enterprise Value', 'Nettoschulden abziehen', 'Equity Value', 'Durch Anzahl der Anteile teilen', 'Wert je Anteil'],
      distractors: ['Abschreibung addieren'],
      solution:
        'Enterprise Value, Nettoschulden abziehen, Equity Value, durch die Anzahl der Anteile teilen, Wert je Anteil. Die Abschreibung gehört in die Kapitalflussrechnung, nicht in die Brücke.',
    },
    {
      kind: 'statements',
      id: 'k1-val3-eight-x',
      prompt:
        'Die Fitnesskette bietet am Ende das 8-Fache des EBITDA statt des 7-Fachen. EBITDA 180, Nettoschulden 200. Wie sehen die Preisschilder aus?',
      unit: 'Tsd. €',
      rows: [
        { label: 'Enterprise Value', answer: 1440 },
        { label: 'Equity Value', answer: 1240 },
      ],
      solution:
        'Enterprise Value: 8 × 180 = 1.440. Equity Value: 1.440 − 200 = 1.240. Ein Multiple-Punkt mehr bringt den Eigentümern 180 mehr, die Schulden bleiben gleich.',
    },
    {
      kind: 'recall',
      id: 'k1-val3-interview',
      eyebrow: 'Interview',
      prompt:
        'Dein Interviewer sagt: „Walk me through the bridge from enterprise value to equity value.“ Antworte laut, in zwei Sätzen.',
      modelAnswer:
        'Vom Enterprise Value ziehe ich die Nettoschulden ab, also die Schulden minus das Bargeld, und komme zum Equity Value. Bei der Boulderhalle: 1.260 minus 260 Kredit plus 60 Bargeld ergibt 1.060; geteilt durch die Anzahl der Anteile ergibt das den Wert je Anteil.',
      hint: 'Ein Schritt (Nettoschulden), dann die Zahlen 1.260 und 1.060.',
    },
    {
      kind: 'retention',
      doneLabel: 'Die Brücke abgeschlossen.',
      marcus: {
        body: 'Brücke und Kennzahl-Regel zusammen: vor Zinsen zum Enterprise Value, nach Zinsen zum Equity Value. Wer das auseinanderhält, besteht die Comps-Fragen der zweiten Runde.',
      },
      next: { title: 'Drei Wege zum Wert', meta: '8 Min' },
    },
  ],
};
