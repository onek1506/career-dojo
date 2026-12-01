// ============================================================
// K1 · Modul 02 · Lektion 2: Zwei Preisschilder (redesign Etappe 6)
// Structure: Frage → Kern → Üben → Interview → Abschluss.
// Case: Boulderhalle „Überhang", alle Zahlen in Tsd. €.
// Canon: see k1-val-1-was-ist-wert.ts
//   Equity Value 1.060 + Kredit 260 − Bank 60 = Enterprise Value 1.260
// Drill: Ausschüttung 50 aus der Bank → Nettoschulden +50, EV 0, Equity −50
// ============================================================

import type { MicroLessonData } from '@/features/lesson/micro/types';

const MODULE = 'MODUL 02 · BEWERTUNG';

export const k1EvEquityT1: MicroLessonData = {
  id: 'k1-val-2-ev-equity',
  module: MODULE,
  titleDe: 'Zwei Preisschilder',
  topicTag: 'ev-equity',
  nextPath: '/lesson/k1-val-3-ev-equity',
  slides: [
    {
      kind: 'minicheck',
      id: 'k1-val2-pretest-real-cost',
      prompt:
        'Die Fitnesskette zahlt den Eigentümern 1.060 Tsd. € und übernimmt den Kredit der Halle über 260. Die 60 auf dem Konto der Halle gehören danach ihr. Was hat sie das Geschäft wirklich gekostet?',
      options: ['1.260', '1.060', '1.320', '800'],
      correctIndex: 0,
      solution: '1.060 an die Eigentümer + 260 Kredit, den sie jetzt zurückzahlen muss − 60, die schon auf dem Konto liegen = 1.260.',
      optionFeedback: [
        'Kaufpreis plus übernommene Schulden, minus das Geld, das mitkommt. Genau diese Zahl hat einen eigenen Namen.',
        '1.060 gehen an die Eigentümer. Den Kredit muss die Kette aber auch bezahlen, und das Konto bekommt sie dazu.',
        '1.060 + 260 stimmt bis hierher. Die 60 auf dem Konto bekommt die Kette aber mit, die senken den echten Preis.',
        'Schulden machen den Kauf teurer, nicht billiger: Die Kette muss sie zurückzahlen.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Preisschild eins: Equity Value',
      paragraphs: [
        'Der **Equity Value** ist, was den Eigentümern gehört und was sie für ihre Anteile bekommen: hier 1.060 Tsd. €. Bei börsennotierten Unternehmen ist das der Börsenwert, also Aktienkurs mal Anzahl der Aktien.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Preisschild zwei: Enterprise Value',
      paragraphs: [
        'Der **Enterprise Value** ist der Wert des Geschäfts selbst, unabhängig davon, wie es finanziert ist. Man bekommt ihn, indem man zum Equity Value die Schulden addiert und das Bargeld abzieht.',
        'Wie beim Hauskauf: Der Preis des Hauses ist derselbe, egal wie viel davon die Bank finanziert hat. Der Eigenanteil des Verkäufers ist nur ein Teil davon.',
      ],
      mono: `Equity Value         1.060
+ Schulden (Kredit)  + 260
− Bargeld (Bank)      − 60
──────────────────────────
Enterprise Value     1.260`,
    },
    {
      kind: 'minicheck',
      id: 'k1-val2-which-includes-debt',
      prompt: 'Welches Preisschild rechnet die Schulden mit ein?',
      options: ['Enterprise Value', 'Equity Value', 'Beide gleich', 'Keines von beiden'],
      correctIndex: 0,
      solution: 'Enterprise Value = Equity Value + Schulden − Bargeld. Er misst das Geschäft für alle Geldgeber.',
      optionFeedback: [
        'Der Enterprise Value gehört allen Geldgebern: Eigentümern und Bank. Deshalb stecken die Schulden drin.',
        'Der Equity Value ist nur der Anteil der Eigentümer, nach Abzug der Schulden.',
        'Genau darin unterscheiden sie sich: der eine mit, der andere ohne Schulden.',
        'Der Enterprise Value enthält sie, er ist der Wert für alle Geldgeber.',
      ],
    },
    {
      kind: 'statements',
      id: 'k1-val2-dividend',
      prompt:
        'Vor dem Verkauf schüttet die Halle 50 vom Konto an die Eigentümer aus. Das Geschäft selbst ändert sich nicht. Was ändert sich an den Preisschildern?',
      unit: 'Tsd. €',
      rows: [
        { label: 'Nettoschulden', answer: 50 },
        { label: 'Enterprise Value', answer: 0 },
        { label: 'Equity Value', answer: -50 },
      ],
      solution:
        'Bank −50, also Nettoschulden +50. Das Geschäft ist gleich viel wert: Enterprise Value unverändert. Den Eigentümern bleibt 50 weniger in der Firma: Equity Value −50. Das Geld haben sie ja schon bekommen.',
    },
    {
      kind: 'spot-error',
      id: 'k1-val2-spot',
      prompt: 'Ein Kandidat erklärt die beiden Werte. Ein Satz ist falsch. Welcher?',
      sentences: [
        'Der Equity Value ist der Wert, der den Eigentümern zusteht.',
        'Der Enterprise Value steht nur den Aktionären zu.',
        'Zum Enterprise Value kommt man, wenn man Schulden addiert und Bargeld abzieht.',
        'Wie viel Kredit ein Unternehmen hat, ändert den Enterprise Value nicht direkt.',
      ],
      errorIndex: 1,
      feedback: [
        'Dieser Satz stimmt.',
        'Der Enterprise Value gehört allen Geldgebern: Eigentümern und Kreditgebern. Den Aktionären allein steht der Equity Value zu.',
        'Dieser Satz stimmt.',
        'Dieser Satz stimmt. Mehr Kredit verschiebt nur die Aufteilung zwischen Bank und Eigentümern.',
      ],
      solution: 'Richtig wäre: „Der Enterprise Value ist der Wert des Geschäfts für alle Geldgeber, Eigentümer und Kreditgeber zusammen.“',
    },
    {
      kind: 'recall',
      id: 'k1-val2-interview',
      eyebrow: 'Interview',
      prompt:
        'Dein Interviewer fragt: „What is the difference between enterprise value and equity value?“ Antworte laut, in zwei Sätzen.',
      modelAnswer:
        'Der Equity Value ist der Wert, der den Eigentümern gehört, bei börsennotierten Firmen der Börsenwert. Der Enterprise Value ist der Wert des gesamten Geschäfts für alle Geldgeber: Equity Value plus Schulden minus Bargeld. Bei der Boulderhalle sind das 1.060 und 1.260 Tsd. €.',
      hint: 'Wem gehört welcher Wert, dann die Rechnung dazwischen.',
    },
    {
      kind: 'retention',
      doneLabel: 'Zwei Preisschilder abgeschlossen.',
      marcus: {
        body: 'Enterprise Value und Equity Value verwechseln viele unter Druck. Merk dir die Halle: 1.260 für das Geschäft, 1.060 für die Eigentümer, dazwischen Kredit und Konto.',
      },
      next: { title: 'Die Brücke', meta: '8 Min' },
    },
  ],
};
