// ============================================================
// K1 · Modul 03 · Lektion 2: Warum diese Bank, warum du? (redesign Etappe 6)
// Structure: Frage → Kern → Üben → Interview → Abschluss.
// One logic for both questions: claim plus one concrete proof.
// ============================================================

import type { MicroLessonData } from '@/features/lesson/micro/types';

const MODULE = 'MODUL 03 · INTERVIEW';

export const k1SoftWhyBankWhyYou: MicroLessonData = {
  id: 'k1-soft-2-why-bank-why-you',
  module: MODULE,
  titleDe: 'Warum diese Bank, warum du?',
  topicTag: 'fit',
  nextPath: '/lesson/k1-soft-3-spring-week',
  slides: [
    {
      kind: 'minicheck',
      id: 'k1-soft2-pretest-bank',
      prompt: 'Was ist die stärkere Antwort auf „Warum unsere Bank?“',
      options: [
        'Auf der Karrieremesse hat mir eine Analystin aus Ihrem M&A-Team erzählt, dass Analysten bei Ihnen früh mit Kunden sprechen. Genau das suche ich.',
        'Sie sind eine der führenden Banken weltweit.',
        'Ihre Unternehmenskultur gefällt mir sehr.',
        'Sie haben Standorte in vielen Ländern.',
      ],
      correctIndex: 0,
      solution: 'Eine Begegnung und ein konkretes Merkmal der Bank, verbunden mit dem, was du suchst.',
      optionFeedback: [
        'Ein echtes Gespräch, ein konkreter Unterschied, ein Bezug zu dir. Das kann kein anderer Bewerber genauso sagen.',
        'Das steht auf der Website. Es zeigt nicht, dass du dich mit der Bank beschäftigt hast.',
        'Was genau an der Kultur? Ohne Beispiel ist das ein Satz, den die Bank jeden Tag hört.',
        'Ein Fakt ohne Bezug zu dir. Warum ist das für dich wichtig?',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FIT · DIE ZWEITE UND DRITTE FRAGE',
      heading: 'Warum diese Bank: Belege statt Lob',
      paragraphs: [
        'Lob kann jeder. Was zählt, sind Dinge, die du nur weißt, wenn du dich wirklich beschäftigt hast: ein Gespräch mit jemandem aus dem Team, ein Deal, den die Bank begleitet hat, wie das Team aufgebaut ist.',
        'Eine kleine Boutique bietet oft früh Verantwortung und Kundenkontakt, eine große Bank internationale Deals und Struktur. Wer weiß, was davon er sucht, beantwortet die Frage fast von selbst.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FIT · DIE ZWEITE UND DRITTE FRAGE',
      heading: 'Warum du: jede Behauptung mit Beleg',
      paragraphs: [
        '„Ich arbeite gut unter Druck“ sagt jeder. Glaubwürdig wird es erst mit einer Situation: was los war, was du getan hast, was dabei herauskam. Ein Satz Behauptung, ein Satz Beleg, ein Satz Bezug zur Stelle.',
        'Beide Fragen folgen also derselben Logik: **Konkret vor allgemein.** Wer das verinnerlicht, braucht für keine Fit-Frage eine auswendig gelernte Antwort.',
      ],
    },
    {
      kind: 'order',
      id: 'k1-soft2-build-you',
      prompt: 'Bau eine Antwort auf „Warum sollten wir dich nehmen?“: Behauptung, Beleg, Bezug. Drei Sätze gehören nicht hinein.',
      items: [
        'Ich arbeite verlässlich, auch wenn es eng wird.',
        'Im Praktikum habe ich zwei Wochen lang die Monatsplanung allein übernommen, als meine Kollegin ausfiel, und alle Termine gehalten.',
        'Genau diese Verlässlichkeit braucht ein Analyst, wenn vor einer Präsentation alles gleichzeitig fertig werden muss.',
      ],
      distractors: [
        'Ich bin ein echter Teamplayer.',
        'Ich bin sehr ehrgeizig und motiviert.',
        'Ich habe in fast allen Fächern gute Noten.',
      ],
      solution:
        'Behauptung, konkreter Beleg aus dem Praktikum, Bezug zur Stelle. Die drei übrigen Sätze sind Behauptungen ohne Beleg und ohne Bezug.',
    },
    {
      kind: 'minicheck',
      id: 'k1-soft2-pressure',
      prompt: 'Wie belegst du „Ich arbeite gut unter Druck“ am besten?',
      options: [
        'Mit einer konkreten Situation: was los war, was du getan hast, was dabei herauskam',
        'Indem du es zweimal sagst, mit Nachdruck',
        'Mit dem Hinweis, dass Freunde das auch über dich sagen',
        'Mit deinen Noten',
      ],
      correctIndex: 0,
      solution: 'Situation, Handlung, Ergebnis. Eine echte Geschichte ist der einzige Beleg, der zählt.',
      optionFeedback: [
        'Eine kurze, echte Geschichte mit Ergebnis. Darauf kann der Interviewer nachfragen, und du hast die Antwort.',
        'Wiederholung macht eine Behauptung nicht glaubwürdiger.',
        'Fremdurteile ohne Situation bleiben Behauptungen.',
        'Noten zeigen Fleiß, aber nicht, wie du unter Zeitdruck arbeitest.',
      ],
    },
    {
      kind: 'spot-error',
      id: 'k1-soft2-weak-bank',
      prompt: 'Eine Kandidatin antwortet auf „Warum unsere Bank?“. Ein Satz passt nicht zum Rest. Welcher?',
      sentences: [
        'Ihr Team hat im letzten Jahr mehrere Verkäufe von Familienunternehmen begleitet.',
        'Genau solche Mandate haben mich in meinem Praktikum am meisten interessiert.',
        'Außerdem sind Sie eine der größten Banken der Welt, das reizt mich.',
        'Und die Analystin, mit der ich gesprochen habe, hat den frühen Kundenkontakt betont.',
      ],
      errorIndex: 2,
      feedback: [
        'Dieser Satz zeigt, dass du dich mit dem Team beschäftigt hast.',
        'Dieser Satz verbindet die Bank mit dir.',
        'Größe ist ein Fakt, den jeder kennt, und kein Grund, der zu dir passt. Neben den konkreten Sätzen wirkt er wie ein Lückenfüller.',
        'Dieser Satz ist ein starker Beleg: ein echtes Gespräch.',
      ],
      solution: 'Ohne den Größensatz bleibt eine Antwort, die nur jemand geben kann, der sich wirklich informiert hat.',
    },
    {
      kind: 'recall',
      id: 'k1-soft2-interview',
      eyebrow: 'Interview',
      prompt: '„Warum sollten wir gerade dich nehmen?“ Antworte laut, in drei Sätzen: Behauptung, Beleg, Bezug.',
      modelAnswer:
        'Ein Beispiel für den Aufbau: „Ich arbeite verlässlich, auch wenn es eng wird. Im Praktikum habe ich zwei Wochen lang die Monatsplanung allein übernommen, als meine Kollegin ausfiel, und alle Termine gehalten. Genau diese Verlässlichkeit braucht ein Analyst vor einer Präsentation.“ Prüfe bei dir: Ist der Beleg eine echte Situation mit Ergebnis?',
      hint: 'Eine Stärke, eine Situation, ein Bezug zur Stelle.',
    },
    {
      kind: 'retention',
      doneLabel: 'Warum diese Bank, warum du? abgeschlossen.',
      marcus: {
        body: 'Konkret vor allgemein: Mit dieser einen Regel hast du die drei häufigsten Fit-Fragen abgedeckt. Sammle ab jetzt kleine Geschichten aus Praktika und Projekten, sie sind dein Material.',
      },
      next: { title: 'Wie eine Spring Week abläuft', meta: '7 Min' },
    },
  ],
};
