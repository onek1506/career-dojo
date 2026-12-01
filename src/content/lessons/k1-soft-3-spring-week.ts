// ============================================================
// K1 · Modul 03 · Lektion 3: Wie eine Spring Week abläuft (redesign Etappe 6)
// Structure: Frage → Kern → Üben → Interview → Abschluss.
// Last lesson of the K1 path: what a spring week is, what to bring,
// a short recap of everything K1 covered on the bouldering gym.
// ============================================================

import type { MicroLessonData } from '@/features/lesson/micro/types';

const MODULE = 'MODUL 03 · INTERVIEW';

export const k1SoftSpringWeek: MicroLessonData = {
  id: 'k1-soft-3-spring-week',
  module: MODULE,
  titleDe: 'Wie eine Spring Week abläuft',
  topicTag: 'fit',
  nextPath: '/lesson/k1-bridge-16-ausblick',
  slides: [
    {
      kind: 'minicheck',
      id: 'k1-soft3-pretest-focus',
      prompt: 'Worauf achtet eine Bank in einer Spring Week vor allem?',
      options: [
        'Ob du interessiert bist, gute Fragen stellst und mit Menschen umgehen kannst',
        'Ob du ein DCF-Modell bauen kannst',
        'Ob du jeden Fachbegriff kennst',
        'Wie viele Kontakte du in der Woche sammelst',
      ],
      correctIndex: 0,
      solution: 'Eine Spring Week ist ein Kennenlernen. Fachwissen hilft, aber beobachtet wird vor allem, wie du dich einbringst.',
      optionFeedback: [
        'Niemand erwartet in einer Spring Week fertige Analysten. Beobachtet wird, ob du neugierig, wach und angenehm im Umgang bist.',
        'Ein DCF erwartet in der Spring Week niemand. Das kommt frühestens im Praktikum.',
        'Grundwissen hilft, aber geprüft wird es kaum. Wichtiger ist, wie du fragst und zuhörst.',
        'Viele Kontakte ohne echtes Gespräch bringen wenig. Zwei gute Gespräche wirken stärker.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FIT · DIE SPRING WEEK',
      heading: 'Ein paar Tage Kennenlernen',
      paragraphs: [
        'Eine Spring Week dauert meist zwei bis fünf Tage: Präsentationen der Bereiche, Workshops, Gespräche mit Analysten und kleine Fallaufgaben in Gruppen. Für viele ist sie der Weg in ein späteres Praktikum.',
        'Beobachtet wirst du die ganze Zeit, auch beim Mittagessen. Nicht, um dich zu prüfen, sondern um zu sehen, wie du mit Menschen und mit Neuem umgehst.',
      ],
    },
    {
      kind: 'concept',
      eyebrow: 'FIT · DIE SPRING WEEK',
      heading: 'Was du mitbringst',
      paragraphs: [
        '**Eine Vorstellung in 30 Sekunden:** wer du bist, was dich auf Finance gebracht hat, was dich an der Bank interessiert. **Drei gute Fragen** an Analysten, über ihre Arbeit, nicht über Gehalt oder Arbeitszeiten.',
        '**Grundwissen:** GuV, Bilanz, Kapitalflussrechnung, Enterprise und Equity Value. Genau das, was du an der Boulderhalle durchgerechnet hast. Und danach: eine kurze Nachricht an die Leute, mit denen du gesprochen hast.',
      ],
    },
    {
      kind: 'minicheck',
      id: 'k1-soft3-good-question',
      prompt: 'Welche Frage an eine Analystin hinterlässt den besten Eindruck?',
      options: [
        'Woran arbeitet Ihr Team gerade, soweit Sie darüber sprechen dürfen, und was war daran für Sie neu?',
        'Wie viel verdient man im ersten Jahr?',
        'Wie lange arbeitet man wirklich?',
        'Was macht Ihre Abteilung eigentlich?',
      ],
      correctIndex: 0,
      solution: 'Eine Frage nach ihrer Arbeit und ihrer Erfahrung zeigt Interesse und lädt zu einem echten Gespräch ein.',
      optionFeedback: [
        'Interesse an ihrer Arbeit, Respekt vor der Vertraulichkeit, eine persönliche Note. So entsteht ein Gespräch, an das sie sich erinnert.',
        'Legitim, aber nicht in diesem Rahmen. Die Antwort findest du auch anders, und die Frage bleibt hängen.',
        'Verständlich, wirkt in der ersten Begegnung aber so, als ginge es dir vor allem um den Aufwand.',
        'Das hättest du vorher nachlesen können. Besser ist eine Frage, die zeigt, dass du es getan hast.',
      ],
    },
    {
      kind: 'spot-error',
      id: 'k1-soft3-intro',
      prompt: 'Eine Kandidatin stellt sich am ersten Morgen in 30 Sekunden vor. Ein Satz passt nicht. Welcher?',
      sentences: [
        'Ich studiere BWL im dritten Semester.',
        'Über eine Fallstudie, in der ich eine Boulderhalle bewertet habe, bin ich auf Corporate Finance gekommen.',
        'Ehrlich gesagt bin ich vor allem hier, weil die Spring Week gut im Lebenslauf aussieht.',
        'Ich freue mich darauf, mehr über die Arbeit im M&A-Team zu erfahren.',
      ],
      errorIndex: 2,
      feedback: [
        'Dieser Satz ist ein guter, knapper Einstieg.',
        'Dieser Satz ist ein konkreter Auslöser. Genau so etwas bleibt hängen.',
        'Vielleicht ehrlich, aber in diesem Moment sagt der Satz: Ich bin nicht wegen euch hier. Das bleibt hängen, und zwar negativ.',
        'Dieser Satz zeigt Interesse und gibt den Gesprächspartnern einen Anknüpfungspunkt.',
      ],
      solution: 'Ohne den Lebenslauf-Satz bleibt eine Vorstellung mit klarem Auslöser und echtem Interesse.',
    },
    {
      kind: 'concept',
      eyebrow: 'RÜCKBLICK',
      heading: 'Was du jetzt kannst',
      paragraphs: [
        'Am Anfang stand eine Jahreskarte für 600 €. Inzwischen hast du für die Boulderhalle eine GuV bis zum Net Income gelesen, eine Bilanz mit 625 auf beiden Seiten, eine Kapitalflussrechnung in drei Schubladen, die klassische Verknüpfungsfrage und den Weg vom Enterprise Value 1.260 zum Equity Value 1.060.',
        'Damit gehst du in eine Spring Week mit mehr Grundlagen als die meisten. Was noch fehlt, ist Übung unter Zeitdruck. Darum geht es im nächsten Schritt.',
      ],
    },
    {
      kind: 'recall',
      id: 'k1-soft3-interview',
      eyebrow: 'Interview',
      prompt: 'Erster Morgen der Spring Week: Stell dich in 30 Sekunden vor. Antworte laut.',
      modelAnswer:
        'Ein Beispiel für den Aufbau: „Ich bin [Name], studiere [Fach] im [Semester]. Über [konkreter Auslöser] bin ich auf Corporate Finance gekommen. Mich interessiert besonders [Bereich], und ich freue mich, diese Woche zu sehen, wie die Arbeit dort im Alltag aussieht.“ Prüfe bei dir: Unter 30 Sekunden? Ein konkreter Auslöser? Ein Anknüpfungspunkt für Fragen?',
      hint: 'Wer du bist, was dich hergebracht hat, was dich interessiert.',
    },
    {
      kind: 'retention',
      doneLabel: 'Grundlagen abgeschlossen.',
      marcus: {
        body: 'Du hast das Fundament, das viele erst kurz vor dem Interview aufbauen. Ab jetzt zählt Wiederholung. Die tägliche Session holt die Themen zurück, kurz bevor sie verblassen.',
      },
      next: { title: 'Rückblick & Ausblick', meta: '3 Min' },
    },
  ],
};
