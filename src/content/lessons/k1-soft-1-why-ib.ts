// ============================================================
// K1 · Modul 03 · Lektion 1: Warum Investment Banking? (redesign Etappe 6)
// Structure: Frage → Kern → Üben → Interview → Abschluss.
// Fit lessons are about the learner, not the case. Formats: build the answer
// (order with distractors), find the weak sentence, speak 60 seconds.
// Three parts of a good answer: Auslöser, Passung (mit Beleg), Richtung.
// ============================================================

import type { MicroLessonData } from '@/features/lesson/micro/types';

const MODULE = 'MODUL 03 · INTERVIEW';

export const k1SoftWhyIb: MicroLessonData = {
  id: 'k1-soft-1-why-ib',
  module: MODULE,
  titleDe: 'Warum Investment Banking?',
  topicTag: 'fit',
  nextPath: '/lesson/k1-soft-2-why-bank-why-you',
  slides: [
    {
      kind: 'minicheck',
      id: 'k1-soft1-pretest-best',
      prompt: 'Welche Antwort auf „Warum Investment Banking?“ überzeugt am ehesten?',
      options: [
        'Im Praktikum habe ich miterlebt, wie eine Übernahme unseren Mittelständler verändert hat. Seitdem will ich verstehen, wie solche Deals entstehen.',
        'Wegen der Bezahlung und der Karrierechancen.',
        'Ich will einfach so viel wie möglich lernen.',
        'Viele aus meinem Jahrgang bewerben sich auch, das hat mich neugierig gemacht.',
      ],
      correctIndex: 0,
      solution: 'Ein konkretes Erlebnis, das zur Arbeit im Banking führt, schlägt jede allgemeine Begründung.',
      optionFeedback: [
        'Ein echtes Erlebnis, ein klarer Bezug zur Arbeit. Darauf kann der Interviewer nachfragen, und genau das will er.',
        'Ehrlich, aber es sagt nichts über dich. Das gilt für jeden Bewerber und für jede gut bezahlte Branche.',
        'Lernen wollen alle. Ohne Bezug zur Arbeit im Banking ist der Satz austauschbar.',
        'Das erklärt, warum du dich umgeschaut hast, nicht warum Banking zu dir passt.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FIT · DIE ERSTE FRAGE',
      heading: 'Was der Interviewer wirklich wissen will',
      paragraphs: [
        'Hinter „Warum Investment Banking?“ stecken drei Fragen: Weißt du, worauf du dich einlässt? Hast du einen echten Grund? Bleibst du dabei, wenn die Wochen lang werden?',
        'Eine Antwort, die nach Bewerbungsratgeber klingt, beantwortet keine davon. Eine kurze, wahre Geschichte beantwortet alle drei.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FIT · DIE ERSTE FRAGE',
      heading: 'Drei Teile, je ein Satz',
      paragraphs: [
        '**Auslöser:** ein konkretes Erlebnis, das dich auf Finance gebracht hat. **Passung:** was an der Arbeit zu dir passt, mit einem Beleg. **Richtung:** warum dieser Schritt jetzt.',
        'Zum Beispiel: „In einer Fallstudie habe ich eine Boulderhalle bewertet und gemerkt, wie viel man aus drei Berichten herauslesen kann. Im Praktikum mochte ich am meisten die Wochen vor einer Präsentation, wenn alles zusammenkommen musste. Deshalb will ich jetzt dorthin, wo solche Analysen über echte Transaktionen entscheiden.“',
      ],
    },
    {
      kind: 'order',
      id: 'k1-soft1-build',
      prompt: 'Bau eine starke Antwort: Wähle drei Sätze und bring sie in die Reihenfolge Auslöser, Passung, Richtung.',
      items: [
        'Bei einem Uni-Projekt habe ich die Zahlen eines Familienunternehmens analysiert, das verkauft werden sollte.',
        'Am meisten hat mir gefallen, unter Zeitdruck aus vielen Zahlen eine klare Empfehlung zu machen.',
        'Genau diese Arbeit will ich jetzt an echten Transaktionen machen, deshalb bewerbe ich mich im M&A.',
      ],
      distractors: [
        'Investment Banking ist einfach der spannendste Job, den es gibt.',
        'Ich bin sehr teamfähig und belastbar.',
        'Ehrlich gesagt reizt mich vor allem das Gehalt.',
      ],
      solution:
        'Auslöser (das Uni-Projekt), Passung mit Beleg (Empfehlung unter Zeitdruck), Richtung (jetzt M&A). Die anderen Sätze behaupten etwas, ohne es zu belegen, oder sagen nichts über dich.',
    },
    {
      kind: 'spot-error',
      id: 'k1-soft1-weak-sentence',
      prompt: 'Diese Antwort ist fast gut. Ein Satz schwächt sie deutlich. Welcher?',
      sentences: [
        'Über ein Bewertungsprojekt an der Uni bin ich auf Corporate Finance gekommen.',
        'Im Praktikum habe ich gemerkt, dass mir Tempo und Verantwortung liegen.',
        'Außerdem ist das Gehalt im Banking natürlich unschlagbar.',
        'Deshalb will ich jetzt in ein Team, das Transaktionen von Anfang bis Ende begleitet.',
      ],
      errorIndex: 2,
      feedback: [
        'Dieser Satz ist ein guter Auslöser.',
        'Dieser Satz zeigt Passung. Noch besser mit einem konkreten Beispiel.',
        'Geld ist kein falscher Grund, aber als Begründung im Gespräch schwächt er alles davor. Er lässt den Interviewer zweifeln, ob du bleibst, wenn es hart wird.',
        'Dieser Satz gibt die Richtung vor.',
      ],
      solution: 'Ohne den Gehaltssatz bleibt eine klare Linie: Auslöser, Passung, Richtung.',
    },
    {
      kind: 'minicheck',
      id: 'k1-soft1-no-trigger',
      prompt: 'Du hast ehrlich gesagt noch keinen konkreten Auslöser. Was tust du?',
      options: [
        'In den nächsten Wochen einen schaffen: Event, Gespräch mit einer Analystin, eine eigene Fallstudie',
        'Einen glaubwürdigen erfinden',
        'Mit dem Gehalt argumentieren, das ist wenigstens ehrlich',
        'Die Frage im Gespräch umgehen',
      ],
      correctIndex: 0,
      solution: 'Ein echter Auslöser lässt sich schaffen. Erfundene Geschichten halten keiner Nachfrage stand.',
      optionFeedback: [
        'Ein Gespräch mit einer Analystin oder eine eigene kleine Bewertung reicht schon. Dann ist die Geschichte wahr, und du kannst jede Nachfrage beantworten.',
        'Erfundene Geschichten fallen bei der zweiten Nachfrage auf. Und Nachfragen kommen immer.',
        'Ehrlich, aber es beantwortet nicht, ob du zur Arbeit passt.',
        'Die Frage kommt in fast jedem Interview. Umgehen fällt mehr auf als eine einfache, wahre Antwort.',
      ],
    },
    {
      kind: 'recall',
      id: 'k1-soft1-interview',
      eyebrow: 'Interview',
      prompt: '„Warum Investment Banking?“ Antworte laut, höchstens 60 Sekunden, mit deinem eigenen Auslöser.',
      modelAnswer:
        'Ein Beispiel für den Aufbau, nicht zum Auswendiglernen: „Über ein Bewertungsprojekt an der Uni bin ich auf Corporate Finance gekommen. Im Praktikum habe ich gemerkt, dass ich am liebsten unter Zeitdruck aus vielen Zahlen eine Empfehlung mache. Deshalb will ich jetzt dorthin, wo solche Analysen über echte Transaktionen entscheiden.“ Prüfe bei dir: Ist der Auslöser konkret? Gibt es einen Beleg? Ist klar, warum jetzt?',
      hint: 'Drei Sätze: Auslöser, Passung, Richtung.',
    },
    {
      kind: 'retention',
      doneLabel: 'Warum Investment Banking? abgeschlossen.',
      marcus: {
        body: 'Die beste Antwort auf diese Frage ist eine, die nur du geben kannst. Schreib deine drei Sätze heute auf, auch wenn sie noch holpern. Bis zum Interview werden sie besser.',
      },
      next: { title: 'Warum diese Bank, warum du?', meta: '7 Min' },
    },
  ],
};
