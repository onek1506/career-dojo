// ============================================================
// K1 · Modul 02 · Lektion 1: Was ist die Halle wert? (redesign Etappe 6)
// Structure: Frage → Kern → Üben → Interview → Abschluss.
// Case: Boulderhalle „Überhang", alle Zahlen in Tsd. €.
// Valuation canon (module 02), built on module 01:
//   EBITDA 15 pro Monat → 180 pro Jahr; Net Income 6 pro Monat → 72 pro Jahr
//   Vergleichbare Hallen: 6x bis 8x EBITDA, Mitte 7x → Enterprise Value 1.260
//   Nettoschulden = Kredit 260 − Bank 60 = 200 → Equity Value 1.060
//   Buchwert Eigenkapital 300 (Bilanz) ≠ Marktwert
// ============================================================

import type { MicroLessonData } from '@/features/lesson/micro/types';

const MODULE = 'MODUL 02 · BEWERTUNG';

export const k1ValWasIstWert: MicroLessonData = {
  id: 'k1-val-1-was-ist-wert',
  module: MODULE,
  titleDe: 'Was ist die Halle wert?',
  topicTag: 'valuation-basics',
  nextPath: '/lesson/k1-val-2-ev-equity',
  slides: [
    {
      kind: 'minicheck',
      id: 'k1-val1-pretest-future',
      prompt:
        'Zwei Boulderhallen haben gleich teure Wände und Griffe. Halle A ist jeden Abend voll, Halle B halb leer. Welche ist mehr wert?',
      options: [
        'Halle A, weil sie künftig mehr Geld verdient',
        'Beide gleich, die Ausstattung ist dieselbe',
        'Halle B, weil sie noch Potenzial hat',
        'Das entscheidet der Kaufpreis der Wände',
      ],
      correctIndex: 0,
      solution: 'Ein Käufer zahlt für das Geld, das die Halle künftig verdient. Gleiche Wände, aber volle Abende sind mehr wert.',
      optionFeedback: [
        'Wer kauft, kauft die künftigen Einnahmen. Die Ausstattung ist nur das Werkzeug dafür. Genau dieser Gedanke trägt jede Bewertung.',
        'Gleiche Ausstattung, aber sehr unterschiedliche Einnahmen. Ein Käufer zahlt für das Geld, das die Halle verdient, nicht für die Wände.',
        'Potenzial zählt, aber nur, wenn es glaubhaft zu Geld wird. Halle A verdient dieses Geld schon heute.',
        'Die Wände haben bei beiden gleich viel gekostet. Den Unterschied machen die Einnahmen.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Ein Käufer zahlt für die Zukunft',
      paragraphs: [
        'Eine Fitnesskette überlegt, die Halle zu kaufen. Was sie interessiert, ist nicht, was die Wände gekostet haben, sondern wie viel Geld die Halle in den nächsten Jahren verdienen wird.',
        'Das ist der Kern jeder Bewertung: **Ein Unternehmen ist so viel wert wie das Geld, das es künftig erwirtschaftet.** Alle Methoden, die noch kommen, sind Wege, diese Zukunft in eine Zahl zu übersetzen.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Buchwert ist nicht Marktwert',
      paragraphs: [
        'In der Bilanz steht ein Eigenkapital von 300. Das ist der **Buchwert**: was die Eigentümer eingezahlt und an Gewinnen stehen gelassen haben.',
        'Die Kette würde für die Halle deutlich mehr zahlen, weil sie Gewinne für viele Jahre kauft. Die Halle macht im März 15 EBITDA, aufs Jahr gerechnet etwa **180**. Wer jedes Jahr 180 erwartet, zahlt dafür ein Vielfaches davon.',
      ],
    },
    {
      kind: 'number',
      id: 'k1-val1-annualize',
      prompt: 'Die Halle macht im März 15 Tsd. € EBITDA. Wenn jeder Monat ähnlich läuft: Wie viel ist das im Jahr?',
      answer: 180,
      unit: 'Tsd. €',
      solution: '15 × 12 Monate = 180 Tsd. € EBITDA im Jahr. Bewertet wird fast immer mit Jahreszahlen.',
      hints: [
        { value: 15, text: '15 ist ein Monat. Bewertet wird mit Jahreszahlen: mal 12.' },
        { value: 150, text: 'Ein Jahr hat 12 Monate, nicht 10: 15 × 12.' },
      ],
    },
    {
      kind: 'estimate',
      id: 'k1-val1-estimate-ev',
      prompt:
        'Die Halle verdient rund 180 Tsd. € EBITDA im Jahr. Vergleichbare Hallen wurden zum 6- bis 8-Fachen ihres EBITDA verkauft. Welcher Wert für das ganze Geschäft ist plausibel?',
      min: 0,
      max: 3000,
      step: 20,
      unit: 'Tsd. €',
      answer: 1260,
      accept: [1080, 1440],
      solution:
        '6 × 180 = 1.080, 8 × 180 = 1.440, die Mitte 7 × 180 = 1.260 Tsd. €. Dieses Vielfache heißt Multiple, und es ist der schnellste Weg zu einem ersten Wert. Mehr dazu in Lektion 4.',
    },
    {
      kind: 'minicheck',
      id: 'k1-val1-what-buyer-pays',
      prompt: 'Die Bilanz zeigt 300 Eigenkapital, die Kette bietet deutlich mehr. Was erklärt den Unterschied?',
      options: [
        'Die Kette bezahlt die Gewinne vieler künftiger Jahre',
        'Die Bilanz ist falsch',
        'Die Kette überschätzt die Wände',
        'Eigenkapital und Kaufpreis messen dasselbe, der Unterschied ist Zufall',
      ],
      correctIndex: 0,
      solution: 'Der Buchwert zeigt die Vergangenheit, der Kaufpreis die erwartete Zukunft.',
      optionFeedback: [
        'Die Bilanz schaut zurück: eingezahltes Geld und einbehaltene Gewinne. Der Kaufpreis schaut nach vorn: was die Halle noch verdienen wird.',
        'Die Bilanz ist richtig. Sie misst nur etwas anderes: Buchwerte, keine Marktwerte.',
        'Die Wände spielen für den Preis kaum eine Rolle. Bezahlt werden die künftigen Gewinne.',
        'Der Buchwert misst Vergangenheit, der Kaufpreis Zukunft. Dass der Preis höher ist, ist bei einem profitablen Geschäft die Regel.',
      ],
    },
    {
      kind: 'recall',
      id: 'k1-val1-interview',
      eyebrow: 'Interview',
      prompt:
        'Dein Interviewer fragt: „Warum ist ein Unternehmen meist mehr wert als das Eigenkapital in seiner Bilanz?“ Antworte laut, in zwei Sätzen.',
      modelAnswer:
        'Die Bilanz zeigt Buchwerte: was eingezahlt und an Gewinnen behalten wurde. Ein Käufer zahlt dagegen für das Geld, das das Unternehmen künftig verdient. Bei der Boulderhalle stehen 300 Eigenkapital in der Bilanz, aber bei 180 EBITDA im Jahr und dem 7-Fachen als Multiple liegt der Wert des Geschäfts bei rund 1.260 Tsd. €.',
      hint: 'Vergangenheit gegen Zukunft, dann die Zahlen 300 und 1.260.',
    },
    {
      kind: 'retention',
      doneLabel: 'Was ist die Halle wert? abgeschlossen.',
      marcus: {
        body: 'Wert ist Zukunft. Wer das in einem Satz sagen kann, hat das Fundament für jede Bewertungsfrage. Die 1.260 sind übrigens erst das erste von zwei Preisschildern.',
      },
      next: { title: 'Zwei Preisschilder', meta: '8 Min' },
    },
  ],
};
