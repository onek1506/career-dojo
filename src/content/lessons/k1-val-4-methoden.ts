// ============================================================
// K1 · Modul 02 · Lektion 4: Drei Wege zum Wert (redesign Etappe 6)
// Structure: Frage → Kern → Üben → Interview → Abschluss.
// Case: Boulderhalle „Überhang", alle Zahlen in Tsd. €. EBITDA 180 pro Jahr.
//   Comparable Companies: börsennotierte Fitnessketten, z. B. 6,5x → EV 1.170
//   Precedent Transactions: echte Übernahmen, meist höher (Kontrollprämie)
//   DCF: künftige Cash Flows prognostizieren und abzinsen
// ============================================================

import type { MicroLessonData } from '@/features/lesson/micro/types';

const MODULE = 'MODUL 02 · BEWERTUNG';

export const k1ValMethoden: MicroLessonData = {
  id: 'k1-val-4-methoden',
  module: MODULE,
  titleDe: 'Drei Wege zum Wert',
  topicTag: 'valuation-methods',
  nextPath: '/lesson/k1-soft-1-why-ib',
  slides: [
    {
      kind: 'minicheck',
      id: 'k1-val4-pretest-first-anchor',
      prompt: 'Du sollst in zehn Minuten einschätzen, was die Halle wert ist. Was ist der schnellste brauchbare Anhaltspunkt?',
      options: [
        'Nachsehen, zum Wievielfachen des EBITDA vergleichbare Firmen bewertet werden',
        'Die Wände neu schätzen lassen',
        'Die Umsätze der letzten zehn Jahre addieren',
        'Die Eigentümer nach ihrer Preisvorstellung fragen',
      ],
      correctIndex: 0,
      solution: 'Vergleichbare Firmen geben in Minuten eine Spanne. Genau so beginnen Banker fast jede Bewertung.',
      optionFeedback: [
        'Ein Multiple aus Vergleichsfirmen gibt in Minuten eine plausible Spanne. Das ist der erste von drei Wegen.',
        'Die Wände sagen wenig über den Wert aus, bezahlt werden die künftigen Einnahmen.',
        'Vergangene Umsätze aufzuaddieren ergibt keinen Wert. Es fehlen Kosten, und es zählt die Zukunft.',
        'Die Eigentümer wollen verkaufen, ihr Preis ist ein Wunsch, kein Maßstab.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Weg eins: Vergleichbare Unternehmen',
      paragraphs: [
        '**Comparable Companies** (kurz Comps): Man sucht börsennotierte Firmen, die ähnlich sind, etwa Fitnessketten. Deren Enterprise Value geteilt durch EBITDA ergibt ein Multiple, zum Beispiel 6,5x.',
        'Dieses Multiple wendet man auf die Halle an: 6,5 × 180 = **1.170**. Schnell und marktnah, aber nur so gut wie die Vergleichsfirmen.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Weg zwei: Vergangene Übernahmen',
      paragraphs: [
        '**Precedent Transactions**: Man schaut, was Käufer in echten Übernahmen ähnlicher Firmen bezahlt haben, etwa als eine Kette andere Hallen gekauft hat.',
        'Diese Werte liegen meist höher als bei Comps. Wer ein ganzes Unternehmen kauft, bekommt die **Kontrolle** und zahlt dafür einen Aufschlag, die Kontrollprämie.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FALL · BOULDERHALLE ÜBERHANG',
      heading: 'Weg drei: DCF',
      paragraphs: [
        'Beim **DCF** (Discounted Cash Flow) schätzt man die Cash Flows der nächsten Jahre und rechnet sie auf heute zurück, weil Geld in fünf Jahren weniger wert ist als Geld heute.',
        'Der DCF braucht keinen Markt, dafür viele Annahmen: Wachstum, Kosten, Zinssatz. Kleine Änderungen daran verschieben den Wert deutlich. Banker zeigen deshalb alle drei Wege nebeneinander.',
      ],
    },
    {
      kind: 'number',
      id: 'k1-val4-comps-ev',
      prompt: 'Börsennotierte Fitnessketten werden im Schnitt mit dem 6,5-Fachen ihres EBITDA bewertet. EBITDA der Halle: 180. Enterprise Value nach Comps?',
      answer: 1170,
      unit: 'Tsd. €',
      solution: '6,5 × 180 = 1.170 Tsd. €.',
      hints: [
        { value: 1080, text: '1.080 wäre das 6-Fache. Gefragt ist 6,5 × 180.' },
        { value: 1260, text: '1.260 wäre das 7-Fache. Gefragt ist 6,5 × 180.' },
      ],
    },
    {
      kind: 'minicheck',
      id: 'k1-val4-highest',
      prompt: 'Welcher Weg liefert typischerweise den höchsten Wert, und warum?',
      options: [
        'Vergangene Übernahmen, weil Käufer für die Kontrolle einen Aufschlag zahlen',
        'Comps, weil Börsenkurse immer zu hoch sind',
        'DCF, weil er nur mit echten Zahlen rechnet',
        'Alle drei liefern immer denselben Wert',
      ],
      correctIndex: 0,
      solution: 'Übernahmepreise enthalten die Kontrollprämie. Deshalb liegen sie meist über den Comps.',
      optionFeedback: [
        'Wer ein ganzes Unternehmen kauft, kann es steuern und zahlt dafür mehr. Diese Kontrollprämie steckt in Übernahmepreisen.',
        'Börsenkurse sind nicht systematisch zu hoch. Sie enthalten nur keine Kontrollprämie, deshalb liegen sie meist darunter.',
        'Der DCF rechnet mit Annahmen über die Zukunft, nicht mit echten Zahlen. Er kann höher oder niedriger liegen.',
        'Die drei Wege liefern Spannen, die sich überschneiden, aber selten deckungsgleich sind.',
      ],
    },
    {
      kind: 'spot-error',
      id: 'k1-val4-spot',
      prompt: 'Eine Kandidatin vergleicht die drei Methoden. Ein Satz ist falsch. Welcher?',
      sentences: [
        'Comps zeigen, wie der Markt vergleichbare Firmen heute bewertet.',
        'Vergangene Übernahmen enthalten meist eine Kontrollprämie.',
        'Ein DCF braucht keine Annahmen, weil er nur mit echten Zahlen rechnet.',
        'Banker zeigen meist alle drei Methoden nebeneinander.',
      ],
      errorIndex: 2,
      feedback: [
        'Dieser Satz stimmt.',
        'Dieser Satz stimmt.',
        'Der DCF besteht fast nur aus Annahmen: Wachstum, Margen, Investitionen, Zinssatz. Genau das macht ihn empfindlich.',
        'Dieser Satz stimmt. Meist als Balkengrafik mit Spannen, dem Football Field.',
      ],
      solution: 'Richtig wäre: „Ein DCF hängt stark von Annahmen ab, kleine Änderungen verschieben den Wert deutlich.“',
    },
    {
      kind: 'recall',
      id: 'k1-val4-interview',
      eyebrow: 'Interview',
      prompt:
        'Dein Interviewer fragt: „Welche Bewertungsmethoden kennst du, und wie unterscheiden sie sich?“ Antworte laut, in drei Sätzen.',
      modelAnswer:
        'Es gibt drei klassische Wege: Comparable Companies, also Multiples vergleichbarer börsennotierter Firmen; Precedent Transactions, also Preise aus vergangenen Übernahmen, die wegen der Kontrollprämie meist höher liegen; und den DCF, der künftige Cash Flows auf heute abzinst. Comps und Transaktionen sind marktnah, der DCF unabhängig vom Markt, aber stark von Annahmen abhängig. Deshalb zeigt man alle drei nebeneinander.',
      hint: 'Drei Namen, je ein Satz, dann warum man alle drei zeigt.',
    },
    {
      kind: 'retention',
      doneLabel: 'Modul Bewertung abgeschlossen.',
      marcus: {
        body: 'Was ist die Halle wert, für wen, und wie findet man es heraus: Damit hast du das Bewertungskapitel im Griff. Im Interview kommt als Nächstes fast immer die Frage nach dir selbst.',
      },
      next: { title: 'Warum Investment Banking?', meta: '7 Min' },
    },
  ],
};
