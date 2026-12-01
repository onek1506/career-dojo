// ============================================================
// All copy of the public landing page (/) in one place, so texts
// can be edited without touching markup. Claims here must stay
// true: free, no password, start without an account.
// The entry question itself lives in the lesson data
// (k1-start-jahreskarte, slide 1), so landing and lesson never drift.
// ============================================================

export const LANDING = {
  hero: {
    title: 'Finance-Interviews, eine Frage nach der anderen.',
    trust: 'Kostenlos, ohne Anmeldung. Eine Lektion dauert 5 bis 10 Minuten.',
    continueCta: 'Weiter in der Lektion',
    harder: 'Zu leicht? Schwierigere Frage',
    hardest: 'Das ist die schwerste Einstiegsfrage.',
    levelLink: 'Einstieg selbst wählen',
    // One entry question per level, each the opening question of that level's
    // first lesson. Order = difficulty; "harder" steps through them.
    entries: [
      { level: 'k1', lessonId: 'k1-start-jahreskarte', slideId: 'k1-start-jahreskarte-umsatz', label: 'Grundlagen' },
      { level: 'k2', lessonId: 'k2-acc-1-bridge', slideId: 'k2-l1-ni', label: 'Interview-Logik' },
      { level: 'k3', lessonId: 'k3-acc-1-advanced-linkages', slideId: 'k3-l1-diagnose', label: 'Superday' },
    ],
  },
  method: {
    title: 'So lernst du hier',
    body: 'Jede Lektion beginnt mit einer Frage, wie sie im Interview kommt. Danach kommt sie wieder, kurz bevor du sie vergessen würdest. Mit Konto planen wir das für dich.',
    timeline: ['heute', 'in 3 Tagen', 'in 1 Woche', 'in 3 Wochen', 'in 6 Wochen'],
  },
  contents: {
    title: 'Was drin ist',
    levels: [
      { prefix: 'k1', name: 'Grundlagen', topics: 'Accounting, Bewertung, erste Fit-Fragen. Ohne Vorwissen.' },
      { prefix: 'k2', name: 'Interview-Logik', topics: 'Accounting-Drills, DCF, M&A, LBO, Fit.' },
      { prefix: 'k3', name: 'Superday', topics: 'Die Nachfragen, an denen sich Full-Time-Kandidaten unterscheiden.' },
    ],
    note: 'Investment Banking. Private Equity und Consulting folgen.',
  },
  faq: {
    title: 'Ehrlich gesagt',
    items: [
      {
        q: 'Warum ist das kostenlos?',
        a: 'Career Dojo ist ein unabhängiges Projekt. Es gibt derzeit keine bezahlte Version und keine Werbung.',
      },
      {
        q: 'Was passiert mit meinen Daten?',
        a: 'Ohne Konto bleibt dein Fortschritt nur in diesem Browser. Mit Konto speichern wir deine E-Mail-Adresse und deine Antworten, damit die Wiederholung auf jedem Gerät funktioniert. Export und Löschen gehen jederzeit im Profil.',
      },
      {
        q: 'Für wen ist das nichts?',
        a: 'Wenn dein Interview morgen ist: Wiederholung braucht ein paar Tage. Und wenn du dich auf Private Equity oder Consulting vorbereitest, sind diese Bereiche noch nicht fertig.',
      },
    ],
  },
  footer: {
    note: 'Career Dojo ist kostenlos und unabhängig. Keine Verbindung zu einer Bank oder Beratung.',
  },
} as const;
