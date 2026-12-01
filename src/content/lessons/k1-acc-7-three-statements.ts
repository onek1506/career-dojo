// ============================================================
// K1 · Modul 01 · Lektion 7: Der Groschen fällt (redesign Etappe 6)
// Structure: Frage → Kern → Üben → Interview → Abschluss.
// Case: Boulderhalle „Überhang", alle Zahlen in Tsd. €, Steuersatz 25 %.
// The classic linking question, gym version:
//   Abschreibung +8 → Steuern −2 → Net Income −6
//   Kapitalflussrechnung: −6 + 8 = Bank +2
//   Bilanz: Wände −8, Bank +2 → Aktiva −6; Eigenkapital −6
// Transfer: Gehalt +4 (zahlungswirksam) → NI −3, Bank −3, Eigenkapital −3
// Recall uses the textbook version (+10, 40 %) as a transfer check.
// ============================================================

import type { MicroLessonData } from '@/features/lesson/micro/types';

const MODULE = 'MODUL 01 · ACCOUNTING';

export const k1ThreeStatements: MicroLessonData = {
  id: 'k1-acc-7-three-statements',
  module: MODULE,
  titleDe: 'Der Groschen fällt',
  topicTag: 'three-statements',
  nextPath: '/lesson/k1-acc-8-working-capital',
  slides: [
    {
      kind: 'minicheck',
      id: 'k1-acc7-pretest-ni',
      prompt: 'Die Abschreibung der Halle steigt um 8 Tsd. €, Steuersatz 25 %. Um wie viel ändert sich das Net Income?',
      options: ['−6', '−8', '−2', '+2'],
      correctIndex: 0,
      solution: 'Vor Steuern −8. Die Steuer sinkt um 25 % davon, also um 2. Net Income −6.',
      optionFeedback: [
        'Vor Steuern −8, die Steuer sinkt um 2, bleibt −6. Und das ist erst der erste von drei Berichten.',
        '−8 ist der Effekt vor Steuern. Weniger Gewinn heißt auch weniger Steuern: 8 × 25 % = 2.',
        '−2 ist die Steuerersparnis, nicht die Änderung des Gewinns.',
        '+2 ist, was mit dem Kontostand passiert. Gefragt ist das Net Income.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Net Income ist die Brücke',
      paragraphs: [
        'Die drei Berichte hängen an zwei Stellen zusammen. Das **Net Income** aus der GuV ist die erste Zeile der Kapitalflussrechnung und wandert in der Bilanz ins **Eigenkapital**.',
        'Die **Veränderung der Bank** am Ende der Kapitalflussrechnung landet auf der Aktivseite der Bilanz. Wer diese zwei Brücken kennt, kann jede Verknüpfungsfrage durchgehen.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Abschreibung plus 8, einmal ganz durch',
      paragraphs: [
        '**GuV:** Kosten +8, Steuern −2, Net Income **−6**. **Kapitalflussrechnung:** Start bei −6, die 8 Abschreibung kamen nie vom Konto, also wieder dazu: Bank **+2**.',
        '**Bilanz:** Links sinken die Wände um 8, die Bank steigt um 2, zusammen −6. Rechts sinkt das Eigenkapital um 6. Beide Seiten −6, die Bilanz geht auf.',
      ],
      mono: `GuV            Net Income    − 6
Cash Flow      − 6 + 8       + 2
Bilanz links   Wände, Bank   − 6
Bilanz rechts  Eigenkapital  − 6`,
    },
    {
      kind: 'minicheck',
      id: 'k1-acc7-why-up',
      prompt: 'Warum steigt der Kontostand, obwohl der Gewinn sinkt?',
      options: [
        'Weil höhere Abschreibung Steuern spart, ohne selbst Geld zu kosten',
        'Weil Abschreibung Geld aufs Konto bringt',
        'Weil die Wände verkauft werden',
        'Weil der Umsatz steigt',
      ],
      correctIndex: 0,
      solution: 'Die Abschreibung kostet kein Geld, senkt aber die Steuer um 2. Diese 2 bleiben auf dem Konto.',
      optionFeedback: [
        'Die Abschreibung selbst kostet nichts. Aber sie senkt den Gewinn und damit die Steuer, und die gesparten 2 bleiben auf dem Konto.',
        'Abschreibung bringt kein Geld. Sie spart nur Steuern, weil sie den Gewinn senkt.',
        'Verkauft wird nichts. Die Wände verlieren nur in der Bilanz an Wert.',
        'Der Umsatz bleibt gleich. Die Änderung kommt allein über die Steuer.',
      ],
    },
    {
      kind: 'order',
      id: 'k1-acc7-order-answer',
      prompt: 'So beantwortest du die Frage im Interview: Bring die Schritte in die richtige Reihenfolge. Einer gehört nicht hinein.',
      items: [
        'GuV: Net Income −6 nach Steuern',
        'Kapitalflussrechnung: Abschreibung addieren, Bank +2',
        'Bilanz: Wände −8, Bank +2, Eigenkapital −6',
        'Prüfen: beide Seiten −6',
      ],
      distractors: ['Umsatz steigt um 8'],
      solution:
        'Immer in dieser Reihenfolge: GuV, Kapitalflussrechnung, Bilanz, Kontrolle. Der Umsatz ändert sich bei einer Abschreibung nicht.',
    },
    {
      kind: 'statements',
      id: 'k1-acc7-salary',
      prompt:
        'Zum Vergleich: Die Halle zahlt 4 Tsd. € mehr Gehalt, sofort überwiesen. Steuersatz 25 %. Was ändert sich?',
      unit: 'Tsd. €',
      rows: [
        { label: 'Net Income', answer: -3 },
        { label: 'Veränderung Bank', answer: -3 },
        { label: 'Eigenkapital', answer: -3 },
      ],
      solution:
        'Net Income: −4 vor Steuern, Steuer −1, also −3. Anders als die Abschreibung kostet Gehalt echtes Geld: nichts wird addiert, Bank −3. Eigenkapital −3, Aktiva −3, die Bilanz geht auf.',
    },
    {
      kind: 'recall',
      id: 'k1-acc7-interview',
      eyebrow: 'Interview',
      prompt:
        'Jetzt die Lehrbuch-Version: „Depreciation goes up by 10, tax rate 40 %. Walk me through the three statements.“ Antworte laut.',
      modelAnswer:
        'GuV: Vor Steuern −10, Steuern −4, Net Income −6. Kapitalflussrechnung: Start bei −6, die 10 Abschreibung wieder addieren, Cash +4. Bilanz: Sachanlagen −10, Cash +4, also Aktiva −6; auf der Passivseite sinkt das Eigenkapital um 6. Beide Seiten −6, die Bilanz geht auf.',
      hint: 'Gleiche Schritte wie bei der Halle, andere Zahlen: 10 und 40 %.',
    },
    {
      kind: 'retention',
      doneLabel: 'Der Groschen fällt abgeschlossen.',
      marcus: {
        body: 'Das war die häufigste technische Frage überhaupt. Zahl zuerst, dann die drei Berichte in fester Reihenfolge, dann die Kontrolle. So klingt eine Antwort, die man nicht auswendig gelernt hat.',
      },
      next: { title: 'Geld, das in der Halle feststeckt', meta: '8 Min' },
    },
  ],
};
