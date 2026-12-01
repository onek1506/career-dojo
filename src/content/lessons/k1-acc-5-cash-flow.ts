// ============================================================
// K1 · Modul 01 · Lektion 5: Gewinn ist nicht Geld (redesign Etappe 6)
// Structure: Frage → Kern → Üben → Interview → Abschluss.
// Case: Boulderhalle „Überhang", März, alle Zahlen in Tsd. €.
// Builds on the entry lesson (Jahreskarte) and GuV Teil 2:
//   Net Income 6 + Abschreibung 5 (kein Geldfluss) − neue Griffe 8 (Investition)
//   = Bank +3 (vereinfacht, Kredittilgung folgt in Lektion 6)
// ============================================================

import type { MicroLessonData } from '@/features/lesson/micro/types';

const MODULE = 'MODUL 01 · ACCOUNTING';

export const k1CashFlowT1: MicroLessonData = {
  id: 'k1-acc-5-cash-flow',
  module: MODULE,
  titleDe: 'Gewinn ist nicht Geld',
  topicTag: 'three-statements',
  nextPath: '/lesson/k1-acc-6-cash-flow',
  slides: [
    {
      kind: 'minicheck',
      id: 'k1-acc5-pretest-da-cash',
      prompt:
        'Die Abschreibung der Kletterwände senkt den Gewinn im März um 5 Tsd. €. Wie viel Geld verlässt dafür im März das Konto?',
      options: ['0 €', '5 Tsd. €', '600 Tsd. €', '60 Tsd. €'],
      correctIndex: 0,
      solution: 'Die Wände wurden beim Bau bezahlt. Die Abschreibung verteilt nur den Kaufpreis, es fließt kein Geld mehr.',
      optionFeedback: [
        'Bezahlt wurde beim Bau, vor einem Jahr. Die Abschreibung ist eine Kostenbuchung ohne Geldfluss, und genau solche Unterschiede zwischen Gewinn und Geld sind das Thema hier.',
        'Die 5 sind Kosten in der GuV, aber kein Geld, das im März das Konto verlässt. Bezahlt wurden die Wände beim Bau.',
        '600 haben die Wände beim Bau gekostet, das Geld ist längst weg. Im März fließt dafür nichts.',
        '60 ist die Abschreibung eines ganzen Jahres, und auch die ist kein Geldfluss.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Drei Gründe, warum Gewinn und Geld auseinanderlaufen',
      paragraphs: [
        '**Zeitpunkt.** Umsatz zählt, wenn die Leistung erbracht ist. Das Geld kommt früher (Jahreskarten) oder später (Firmenkunden).',
        '**Kosten ohne Geldfluss.** Die Abschreibung senkt den Gewinn, Geld fließt dabei keins.',
        '**Ausgaben ohne Kosten.** Kauft die Halle neue Griffe, ist das Geld sofort weg. In der GuV erscheinen sie aber erst nach und nach, als Abschreibung über die Jahre, in denen sie genutzt werden.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Der März in Zahlen',
      paragraphs: [
        'Die Halle macht im März 6 Gewinn. Die 5 Abschreibung haben kein Geld gekostet, also kommen sie wieder dazu. Neue Griffe für 8 wurden bar bezahlt, die stehen nicht in der GuV, kosten aber Geld.',
        'Ergebnis: Auf dem Konto sind am Monatsende 3 mehr, nicht 6. Vereinfacht, denn eine Zahlung an die Bank fehlt noch. Die kommt in der nächsten Lektion.',
      ],
      mono: `Net Income          6
+ Abschreibung    + 5
− neue Griffe     − 8
─────────────────────
Veränderung Bank  + 3`,
    },
    {
      kind: 'minicheck',
      id: 'k1-acc5-capex',
      prompt: 'Welche Zahlung kostet die Halle im März Geld, erscheint aber im März nicht als Kosten in der GuV?',
      options: [
        'Kauf neuer Griffe für 8',
        'Gehalt der Trainer',
        'Abschreibung der Wände',
        'Miete für die Halle',
      ],
      correctIndex: 0,
      solution: 'Griffe sind eine Investition: Geld sofort weg, in der GuV erst über Jahre als Abschreibung.',
      optionFeedback: [
        'Die Griffe halten Jahre. Das Geld ist sofort weg, in der GuV landen sie verteilt als Abschreibung.',
        'Gehälter kosten Geld und stehen im selben Monat in der GuV. Beides passt zusammen.',
        'Die Abschreibung steht in der GuV, kostet aber kein Geld. Gesucht ist das Gegenteil.',
        'Die Miete kostet Geld und steht im selben Monat als Kosten in der GuV.',
      ],
    },
    {
      kind: 'statements',
      id: 'k1-acc5-april',
      prompt:
        'April: Net Income wieder 6, Abschreibung 5, keine neuen Griffe. Ein Firmenkunde bezahlt eine alte Rechnung über 10. Was ändert sich?',
      unit: 'Tsd. €',
      rows: [
        { label: 'Net Income', answer: 6 },
        { label: 'Forderungen', answer: -10 },
        { label: 'Veränderung Bank', answer: 21 },
      ],
      solution:
        'Der Gewinn bleibt 6, die bezahlte Rechnung war schon im alten Monat Umsatz. Die Forderungen sinken um 10, das Geld kommt aufs Konto. Bank: 6 + 5 Abschreibung + 10 Zahlung = 21.',
    },
    {
      kind: 'spot-error',
      id: 'k1-acc5-spot',
      prompt: 'Ein Kandidat erklärt, warum Gewinn und Cash nicht dasselbe sind. Ein Satz ist falsch. Welcher?',
      sentences: [
        'Umsatz wird gebucht, wenn die Leistung erbracht ist, nicht wenn das Geld kommt.',
        'Abschreibungen senken den Gewinn, ohne dass Geld fließt.',
        'Investitionen in neue Anlagen senken den Gewinn sofort in voller Höhe.',
        'Deshalb braucht man neben der GuV einen eigenen Bericht nur für das Geld.',
      ],
      errorIndex: 2,
      feedback: [
        'Dieser Satz stimmt.',
        'Dieser Satz stimmt.',
        'Investitionen kosten sofort Geld, erscheinen in der GuV aber nur verteilt, als Abschreibung. Sofort in voller Höhe trifft es das Konto, nicht den Gewinn.',
        'Dieser Satz stimmt. Das ist die Kapitalflussrechnung.',
      ],
      solution: 'Richtig wäre: „Investitionen senken sofort den Kontostand, den Gewinn aber nur verteilt über die Nutzungsdauer.“',
    },
    {
      kind: 'recall',
      id: 'k1-acc5-interview',
      eyebrow: 'Interview',
      prompt:
        'Dein Interviewer fragt: „Kann ein profitables Unternehmen pleitegehen?“ Antworte laut, in zwei bis drei Sätzen.',
      modelAnswer:
        'Ja. Gewinn und Geld laufen auseinander: Kunden zahlen später, Investitionen kosten sofort Geld, tauchen aber erst über Jahre in der GuV auf. Wenn das Konto leer ist, bevor das Geld reinkommt, kann ein Unternehmen seine Rechnungen nicht zahlen, obwohl es auf dem Papier Gewinn macht.',
      hint: 'Ja, und dann einer der drei Gründe als Beispiel.',
    },
    {
      kind: 'retention',
      doneLabel: 'Gewinn ist nicht Geld abgeschlossen.',
      marcus: {
        body: '„Kann ein profitables Unternehmen pleitegehen?“ ist eine Lieblingsfrage im ersten Call, weil sie zeigt, ob jemand Gewinn und Geld auseinanderhält. Du hast jetzt drei Gründe und ein Beispiel.',
      },
      next: { title: 'Die drei Schubladen', meta: '8 Min' },
    },
  ],
};
