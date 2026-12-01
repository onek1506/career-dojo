// ============================================================
// K1 · Modul 01 · Lektion 3: Die Bilanz, Teil 1 (redesign Etappe 6)
// Structure: Frage → Kern → Üben → Interview → Abschluss.
// Case: Boulderhalle „Überhang", Stichtag 31. März, alle Zahlen in Tsd. €.
// Balance sheet canon (module 01), shared with Teil 2:
//   Aktiva:  Kletterwände 540 (600 vor einem Jahr gebaut, 60 abgeschrieben),
//            Shop-Ware 15, Forderungen 10, Bank 60 → 625
//   Passiva: Kredit 260, Lieferanten 15, Jahreskarten (Deferred Revenue) 50,
//            Eigenkapital 300 → 625
// ============================================================

import type { MicroLessonData } from '@/features/lesson/micro/types';

const MODULE = 'MODUL 01 · ACCOUNTING';

export const k1BalanceSheetT1: MicroLessonData = {
  id: 'k1-acc-3-balance-sheet',
  module: MODULE,
  titleDe: 'Die Bilanz, Teil 1',
  topicTag: 'three-statements',
  nextPath: '/lesson/k1-acc-4-balance-sheet',
  slides: [
    {
      kind: 'minicheck',
      id: 'k1-acc3-pretest-asset',
      prompt: 'Was davon besitzt die Boulderhalle, im Sinne von: Es steht als Wert in ihrer Bilanz?',
      options: [
        'Die Kletterwände',
        'Die Miete für den nächsten Monat',
        'Die Stammkundin mit Jahreskarte',
        'Der gute Ruf in der Stadt',
      ],
      correctIndex: 0,
      solution: 'Die Wände gehören der Halle und haben einen Wert. Genau solche Dinge stehen auf der linken Seite der Bilanz.',
      optionFeedback: [
        'Die Wände gehören der Halle und sind etwas wert. Für solche Dinge gibt es eine eigene Seite in der Bilanz, um die geht es jetzt.',
        'Die Miete ist ein Kostenpunkt in der GuV, kein Besitz. Die Halle zahlt sie, sie bekommt dafür nichts, das sie später verkaufen könnte.',
        'Kundinnen besitzt man nicht. Ihr vorausbezahltes Geld ist sogar das Gegenteil: eine Leistung, die die Halle noch schuldet. Mehr dazu in Teil 2.',
        'Der Ruf ist wertvoll, steht aber nicht in der Bilanz. Er wurde nicht gekauft und lässt sich nicht verlässlich in Euro messen.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'GuV ist ein Film, die Bilanz ein Foto',
      paragraphs: [
        'Die GuV zeigt, was in einem Zeitraum passiert ist, etwa im März. Die **Bilanz** (Balance Sheet) zeigt dagegen einen Moment: alles, was die Halle am 31. März besitzt und schuldet.',
        'Die linke Seite heißt **Aktiva** (Assets): alles, was der Halle gehört und einen Wert hat. Die rechte Seite kommt in Teil 2.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Was die Halle besitzt',
      paragraphs: [
        'Die Kletterwände wurden vor genau einem Jahr für 600 gebaut. Ein Jahr Abschreibung (60) ist schon abgezogen, sie stehen also mit **540** in der Bilanz.',
        'Dazu kommen Kletterschuhe und Chalk im Shop, die noch nicht verkauft sind (**Vorräte**, 15), Rechnungen an Firmenkunden, die noch offen sind (**Forderungen**, 10), und das Geld auf dem Konto (**Bank**, 60).',
      ],
      mono: `Kletterwände           540
Vorräte (Shop-Ware)     15
Forderungen             10
Bank                    60
──────────────────────────
Aktiva gesamt          625`,
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Langfristig und kurzfristig',
      paragraphs: [
        'Die Wände bleiben viele Jahre in der Halle. Solche Dinge heißen **Anlagevermögen** (Fixed Assets): gekauft, um sie lange zu nutzen, nicht um sie zu verkaufen.',
        'Ware, Forderungen und Bank werden innerhalb eines Jahres zu Geld oder sind es schon. Das ist **Umlaufvermögen** (Current Assets). Im Interview ist dieser Unterschied wichtig, weil er zeigt, wie schnell ein Unternehmen an Geld kommt.',
      ],
    },
    {
      kind: 'minicheck',
      id: 'k1-acc3-liquidity',
      prompt: 'Welche Position wird für die Halle am schnellsten zu Geld auf dem Konto?',
      options: [
        'Forderungen an Firmenkunden, die in 30 Tagen zahlen',
        'Kletterschuhe im Shop-Regal',
        'Die Kletterwände',
        'Alle gleich schnell',
      ],
      correctIndex: 0,
      solution: 'Forderungen sind schon verdient, das Geld kommt nur noch. Ware muss erst verkauft werden, Wände gar nicht.',
      optionFeedback: [
        'Die Leistung ist erbracht, die Rechnung geschrieben, das Geld kommt in 30 Tagen. Schneller geht es nur mit Geld, das schon auf dem Konto ist.',
        'Die Schuhe müssen erst jemanden finden, der sie kauft. Das kann dauern.',
        'Die Wände sollen gar nicht zu Geld werden, die Halle braucht sie. Anlagevermögen.',
        'Ware muss erst verkauft werden, Wände gar nicht. Bei Forderungen fehlt nur noch die Zahlung.',
      ],
    },
    {
      kind: 'number',
      id: 'k1-acc3-wall-value',
      prompt:
        'Ende März des nächsten Jahres: Die Wände sind dann zwei Jahre alt, die Abschreibung bleibt bei 60 pro Jahr. Mit welchem Wert stehen sie in der Bilanz?',
      answer: 480,
      unit: 'Tsd. €',
      solution: '600 Kaufpreis − 2 × 60 Abschreibung = 480 Tsd. €.',
      hints: [
        { value: 600, text: '600 ist der Kaufpreis. In der Bilanz steht der Wert nach der bisherigen Abschreibung.' },
        { value: 540, text: '540 war der Wert nach einem Jahr. Ein weiteres Jahr Abschreibung kommt dazu.' },
        { value: 120, text: '120 ist die Abschreibung von zwei Jahren. Gefragt ist der Wert, der übrig bleibt.' },
      ],
    },
    {
      kind: 'statements',
      id: 'k1-acc3-shop-sale',
      prompt: 'Im April verkauft der Shop Ware, die im Einkauf 5 gekostet hat, für 8 bar. Wie ändern sich die Aktiva?',
      unit: 'Tsd. €',
      rows: [
        { label: 'Vorräte', answer: -5 },
        { label: 'Bank', answer: 8 },
        { label: 'Aktiva gesamt', answer: 3 },
      ],
      solution:
        'Die Ware verlässt das Regal: Vorräte −5. Das Geld kommt aufs Konto: Bank +8. Die Aktiva wachsen um 3, genau um den Gewinn aus dem Verkauf. Wo dieser Gewinn auf der rechten Seite auftaucht, zeigt Teil 2.',
    },
    {
      kind: 'recall',
      id: 'k1-acc3-interview',
      eyebrow: 'Interview',
      prompt:
        'Dein Interviewer fragt: „Was ist der Unterschied zwischen GuV und Bilanz?“ Antworte laut, in zwei Sätzen.',
      modelAnswer:
        'Die GuV zeigt einen Zeitraum: Umsatz, Kosten und Gewinn, zum Beispiel für einen Monat. Die Bilanz zeigt einen Stichtag: was das Unternehmen besitzt und wie das finanziert ist. Bei der Boulderhalle sind das 625 Tsd. € an Aktiva am 31. März.',
      hint: 'Film und Foto: Zeitraum gegen Stichtag.',
    },
    {
      kind: 'retention',
      doneLabel: 'Die Bilanz, Teil 1 abgeschlossen.',
      marcus: {
        body: 'Film gegen Foto: Mit diesem Bild beantwortest du die Frage in zehn Sekunden. Offen ist noch, woher die 625 eigentlich kamen. Das ist die rechte Seite.',
      },
      next: { title: 'Die Bilanz, Teil 2', meta: '8 Min' },
    },
  ],
};
