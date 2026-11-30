// ============================================================
// Entry lesson (redesign pilot, docs/concept-redesign.md):
// starts with the question instead of a briefing, so the very first slide
// can also live on the landing page (answer is handed over, see
// lib/lesson/handoff.ts). Case: the bouldering gym "Überhang".
// Numbers: annual pass 600 € (50 €/month); corporate deal 20 × 50 € = 1.000 €
// per month, paid one month later; new wall 60.000 € over 10 years
// = 6.000 € depreciation per year. Taxes ignored on purpose (K1).
// ============================================================

import type { MicroLessonData } from '../types';

const MODULE = 'MODUL 00 · ORIENTIERUNG';

export const k1StartJahreskarte: MicroLessonData = {
  id: 'k1-start-jahreskarte',
  module: MODULE,
  titleDe: 'Die Jahreskarte',
  topicTag: 'three-statements',
  nextPath: '/lesson/k1-orient-1-spielfeld',
  slides: [
    {
      kind: 'minicheck',
      id: 'k1-start-jahreskarte-umsatz',
      prompt:
        'Dir gehört die Boulderhalle „Überhang“. Am 1. Januar kauft jemand eine Jahreskarte für 600 € und zahlt sofort. Wie viel davon ist Umsatz im Januar?',
      options: ['50 €', '600 €', '0 €', '300 €'],
      correctIndex: 0,
      solution: '600 € ÷ 12 Monate = 50 € Umsatz pro Monat. Die übrigen 550 € sind schon auf dem Konto, aber noch nicht verdient.',
      optionFeedback: [
        'Umsatz zählt, wenn die Leistung erbracht ist. Im Januar ist ein Monat Klettern erbracht: 600 € ÷ 12 = 50 €.',
        '600 € ist das Geld auf dem Konto. Verdient ist es aber erst, wenn geklettert wurde, und im Januar ist das ein Zwölftel.',
        'Im Januar wurde schon geklettert. Ein Zwölftel der Leistung ist erbracht, das zählt als Umsatz.',
        'Ein halbes Jahr ist im Januar noch nicht vorbei. Pro Monat zählt ein Zwölftel der 600 €.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Geld da, Umsatz noch nicht',
      paragraphs: [
        'Die 600 € liegen seit dem 1. Januar auf dem Konto. Verdient sind sie erst, wenn die Kundin ein Jahr lang klettern durfte. Die **GuV** (Gewinn- und Verlustrechnung) verteilt den Betrag deshalb: 50 € pro Monat.',
        'Bis dahin schuldet die Halle ihr die Leistung. In der **Bilanz** steht der Rest als Verbindlichkeit, im Englischen **Deferred Revenue**. Ende Januar sind das noch 550 €.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Umsatz da, Geld noch nicht',
      paragraphs: [
        'Ein Softwarehaus aus der Nachbarschaft bucht für sein Team 20 Mitgliedschaften zu je 50 € im Monat. Die Rechnung für März bezahlt es Ende April.',
        'Im März klettert das Team, also gehören die 1.000 € als Umsatz in den März. Das Geld kommt erst im April. Bis dahin steht es in der Bilanz als **Forderung**.',
      ],
    },
    {
      kind: 'number',
      id: 'k1-start-jahreskarte-maerz',
      prompt:
        'Im März laufen 30 Jahreskarten (je 600 €, bezahlt im Januar) und der Firmenvertrag (1.000 € im Monat, bezahlt einen Monat später). Wie viel Umsatz steht für März in der GuV?',
      answer: 2500,
      unit: '€',
      solution: 'Jahreskarten: 30 × 50 € = 1.500 €. Firmenvertrag: 1.000 €. Umsatz im März: 2.500 €.',
      hints: [
        { value: 1000, text: 'Die Jahreskarten fehlen. Jede bringt 50 € Umsatz pro Monat, auch wenn sie im Januar bezahlt wurde.' },
        { value: 1500, text: 'Der Firmenvertrag fehlt. Er zählt im März, weil im März geklettert wird. Wann das Geld kommt, spielt für den Umsatz keine Rolle.' },
        { value: 18000, text: '30 × 600 € ist das Geld aus dem Januar. Für den März zählt nur ein Monat pro Karte.' },
        { value: 19000, text: '30 × 600 € ist das Geld aus dem Januar. Für den März zählt nur ein Monat pro Karte.' },
        { value: 0, text: 'Das wäre der Geldeingang im März. Gefragt ist der Umsatz, also die Leistung, die im März erbracht wurde.' },
      ],
    },
    {
      kind: 'minicheck',
      id: 'k1-start-jahreskarte-cash',
      prompt: 'Und wie viel Geld kommt im März aus diesen beiden Quellen tatsächlich aufs Konto?',
      options: ['0 €', '2.500 €', '1.000 €', '1.500 €'],
      correctIndex: 0,
      solution: 'Die Jahreskarten wurden im Januar bezahlt, der Firmenkunde zahlt den März erst im April. 2.500 € Umsatz, 0 € Zufluss.',
      optionFeedback: [
        '2.500 € Umsatz und kein Euro Zufluss. Genau diese Lücke zwischen Gewinn und Geld ist das Thema dieser Lektion.',
        '2.500 € ist der Umsatz. Geld fließt im März aus keiner der beiden Quellen.',
        'Die 1.000 € für März zahlt der Firmenkunde erst Ende April.',
        'Die Jahreskarten sind seit Januar bezahlt. Im März kommt dafür nichts mehr rein.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Die neue Wand',
      paragraphs: [
        'Zum Jahresbeginn baut die Halle eine neue Kletterwand für 60.000 € und bezahlt sofort. Das Konto ist am selben Tag 60.000 € leichter.',
        'In der GuV taucht die Wand nur anteilig auf. Sie hält zehn Jahre, also stehen jedes Jahr 6.000 € **Abschreibung** als Kosten in der GuV. Geld fließt dabei keins mehr, das ist beim Kauf passiert.',
      ],
    },
    {
      kind: 'minicheck',
      id: 'k1-start-jahreskarte-wand',
      prompt: 'Im ersten Jahr, ohne Steuern: Um wie viel senkt die Wand den Gewinn, um wie viel das Geld auf dem Konto?',
      options: [
        'Gewinn −6.000 €, Konto −60.000 €',
        'Beides −60.000 €',
        'Gewinn −60.000 €, Konto −6.000 €',
        'Beides −6.000 €',
      ],
      correctIndex: 0,
      solution: 'Abschreibung: 60.000 € ÷ 10 Jahre = 6.000 € pro Jahr in der GuV. Bezahlt wurden 60.000 € sofort.',
      optionFeedback: [
        'Die GuV verteilt die Kosten auf zehn Jahre, das Konto zahlt alles am ersten Tag.',
        'Fürs Konto stimmt das. In der GuV wird die Wand auf ihre zehn Jahre verteilt.',
        'Andersherum. Bezahlt wird sofort und komplett, verteilt wird nur in der GuV.',
        'Für die GuV stimmt das. Das Geld ist aber beim Kauf komplett weg.',
      ],
    },
    {
      kind: 'recall',
      id: 'k1-start-jahreskarte-interview',
      eyebrow: 'Interview',
      prompt: 'Dein Interviewer fragt: „Warum ist Gewinn nicht dasselbe wie Cash?“ Antworte laut, in zwei bis drei Sätzen.',
      modelAnswer:
        'Gewinn zählt Umsatz und Kosten dann, wenn die Leistung erbracht oder verbraucht wird. Cash zählt, wann Geld tatsächlich fließt. Eine Jahreskarte bringt sofort 600 € Cash, aber nur 50 € Umsatz pro Monat. Eine neue Kletterwand kostet sofort 60.000 € Cash, im Gewinn aber nur 6.000 € Abschreibung pro Jahr.',
      hint: 'Ein Beispiel für jede Richtung reicht: die Jahreskarte und die Wand.',
    },
    {
      kind: 'retention',
      doneLabel: 'Erste Lektion abgeschlossen.',
      marcus: {
        body: 'Gewinn gegen Cash: An dieser Frage hängen im ersten Interview erstaunlich viele. Du hast jetzt zwei Beispiele, die du nicht mehr vergisst. Mit Konto kommt die Frage in ein paar Tagen wieder, kurz bevor du sie vergessen würdest.',
      },
      next: { title: 'Das Spielfeld: was eine Investmentbank macht', meta: '7 Min' },
    },
  ],
};
