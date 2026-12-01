// ============================================================
// K1 · Modul 01 · Lektion 4: Die Bilanz, Teil 2 (redesign Etappe 6)
// Structure: Frage → Kern → Üben → Interview → Abschluss.
// Case: Boulderhalle „Überhang", Stichtag 31. März, alle Zahlen in Tsd. €.
// Balance sheet canon: see k1-acc-3-balance-sheet.ts
//   Passiva: Kredit 260, Lieferanten 15, Jahreskarten 50 → Fremdkapital 325;
//            Eigenkapital 300 → 625 = Aktiva 625
// ============================================================

import type { MicroLessonData } from '@/features/lesson/micro/types';

const MODULE = 'MODUL 01 · ACCOUNTING';

export const k1BalanceSheetT2: MicroLessonData = {
  id: 'k1-acc-4-balance-sheet',
  module: MODULE,
  titleDe: 'Die Bilanz, Teil 2',
  topicTag: 'three-statements',
  nextPath: '/lesson/k1-acc-5-cash-flow',
  slides: [
    {
      kind: 'number',
      id: 'k1-acc4-pretest-equity',
      prompt:
        'Die Halle besitzt Werte von 625 Tsd. €. 325 davon wurden geliehen oder sind noch nicht verdient. Wie viel gehört den Eigentümern selbst?',
      answer: 300,
      unit: 'Tsd. €',
      solution: '625 − 325 = 300 Tsd. € gehören den Eigentümern.',
      hints: [
        { value: 950, text: 'Was geliehen ist, gehört den Eigentümern nicht. Es wird abgezogen, nicht addiert.' },
        { value: 325, text: '325 gehört anderen: der Bank, Lieferanten, Kundinnen. Gefragt ist der Rest.' },
        { value: 625, text: '625 ist alles, was die Halle besitzt. Ein Teil davon gehört aber anderen.' },
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Die rechte Seite: woher das Geld kam',
      paragraphs: [
        'Jeder Euro auf der linken Seite musste irgendwoher kommen. Die rechte Seite der Bilanz, die **Passiva**, zeigt genau das. Es gibt nur zwei Quellen: Geld von anderen (**Fremdkapital**, Liabilities) und Geld der Eigentümer (**Eigenkapital**, Equity).',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Was die Halle anderen schuldet',
      paragraphs: [
        'Die Bank hat für die Wände einen **Kredit** gegeben: 260. Lieferanten von Chalk und Schuhen warten noch auf ihr Geld: 15.',
        'Und dann die Jahreskarten: 50 sind bezahlt, aber noch nicht abgeklettert. Die Halle schuldet diese Leistung, deshalb stehen sie als **Deferred Revenue** auf der Schuldenseite. Das kennst du aus der Einstiegslektion.',
      ],
      mono: `Kredit                 260
Lieferanten             15
Jahreskarten (Deferred) 50
──────────────────────────
Fremdkapital           325`,
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Warum die Bilanz immer aufgeht',
      paragraphs: [
        'Was nicht anderen gehört, gehört den Eigentümern: **Eigenkapital**, 300. Darin steckt das Geld, das sie bei der Gründung eingezahlt haben, plus die Gewinne, die in der Halle geblieben sind.',
        'Beide Seiten beschreiben dasselbe Geld, einmal wofür es steht, einmal woher es kam. Deshalb gilt immer: **Aktiva = Fremdkapital + Eigenkapital.**',
      ],
      mono: `Aktiva            Passiva
Wände       540   Kredit         260
Vorräte      15   Lieferanten     15
Forderung    10   Jahreskarten    50
Bank         60   Eigenkapital   300
────────────────────────────────────
Summe       625   Summe          625`,
    },
    {
      kind: 'minicheck',
      id: 'k1-acc4-deferred',
      prompt: 'Warum steht eine bezahlte Jahreskarte auf der Schuldenseite der Halle?',
      options: [
        'Weil die Halle das Klettern noch schuldet',
        'Weil die Kundin das Geld zurückfordern kann',
        'Weil Jahreskarten Verlust bringen',
        'Weil das Geld noch nicht auf dem Konto ist',
      ],
      correctIndex: 0,
      solution: 'Bezahlt, aber noch nicht geleistet: Die Halle schuldet ein Jahr Klettern. Das ist eine Verbindlichkeit, keine Bankschuld.',
      optionFeedback: [
        'Geld ist da, Leistung steht aus. Jeden Monat wird ein Zwölftel davon zu Umsatz, und die Schuld wird kleiner.',
        'Zurückfordern kann sie es normalerweise nicht. Geschuldet ist die Leistung, nicht das Geld.',
        'Jahreskarten bringen Umsatz, nur eben verteilt über das Jahr.',
        'Das Geld ist längst auf dem Konto, die Karte wurde im Voraus bezahlt. Genau deshalb entsteht die Schuld.',
      ],
    },
    {
      kind: 'statements',
      id: 'k1-acc4-new-loan',
      prompt: 'Die Halle nimmt einen weiteren Kredit über 40 auf, das Geld landet auf dem Konto. Was ändert sich?',
      unit: 'Tsd. €',
      rows: [
        { label: 'Bank', answer: 40 },
        { label: 'Kredit', answer: 40 },
        { label: 'Eigenkapital', answer: 0 },
        { label: 'Bilanzsumme', answer: 40 },
      ],
      solution:
        'Links kommt Geld dazu (Bank +40), rechts eine Schuld (Kredit +40). Den Eigentümern gehört dadurch nicht mehr: Eigenkapital 0. Beide Seiten wachsen um 40, die Bilanz geht weiter auf.',
    },
    {
      kind: 'spot-error',
      id: 'k1-acc4-spot-equity',
      prompt: 'Ein Kandidat erklärt Eigenkapital. Ein Satz ist falsch. Welcher?',
      sentences: [
        'Eigenkapital ist der Teil der Finanzierung, der den Eigentümern gehört.',
        'Es ist gleich Aktiva minus Fremdkapital.',
        'Eigenkapital ist das Geld, das die Firma auf dem Bankkonto hat.',
        'Bleiben Gewinne im Unternehmen, wächst das Eigenkapital.',
      ],
      errorIndex: 2,
      feedback: [
        'Dieser Satz stimmt.',
        'Dieser Satz stimmt, das ist die Bilanzgleichung umgestellt.',
        'Das Bankkonto steht links bei den Aktiva. Eigenkapital ist eine Finanzierungsquelle auf der rechten Seite. Bei der Halle: 300 Eigenkapital, aber nur 60 auf der Bank.',
        'Dieser Satz stimmt. Einbehaltene Gewinne erhöhen das Eigenkapital.',
      ],
      solution:
        'Richtig wäre: „Eigenkapital zeigt, wie viel der Finanzierung den Eigentümern gehört, nicht wie viel Geld auf dem Konto liegt.“',
    },
    {
      kind: 'recall',
      id: 'k1-acc4-interview',
      eyebrow: 'Interview',
      prompt: 'Dein Interviewer fragt: „Warum ist die Bilanz immer ausgeglichen?“ Antworte laut, in zwei Sätzen.',
      modelAnswer:
        'Weil beide Seiten dasselbe Geld beschreiben: links, wofür es eingesetzt ist, rechts, woher es kommt. Jede Buchung verändert deshalb beide Seiten gleich, zum Beispiel ein neuer Kredit über 40: Bank plus 40, Kredit plus 40.',
      hint: 'Zwei Blickwinkel auf dasselbe Geld, dann ein Beispiel.',
    },
    {
      kind: 'retention',
      doneLabel: 'Die Bilanz, Teil 2 abgeschlossen.',
      marcus: {
        body: 'Eigenkapital mit dem Kontostand verwechseln: Das passiert im Interview öfter, als man denkt. Du hast jetzt die Zahl, die das widerlegt: 300 gegen 60.',
      },
      next: { title: 'Gewinn ist nicht Geld', meta: '7 Min' },
    },
  ],
};
