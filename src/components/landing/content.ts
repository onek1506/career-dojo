// ============================================================
// All copy of the public landing page (/) in one place, so texts
// can be edited without touching markup. Claims here must stay
// true: free, no password, start without an account.
// ============================================================

export const LANDING = {
  hero: {
    eyebrow: 'Kostenlose Interview-Vorbereitung',
    title: 'Finance-Interviews lernt man nicht in der Nacht davor.',
    body:
      'Career Dojo bringt dir Accounting, Bewertung und deine eigene Geschichte in kurzen Lektionen bei. Was du gelernt hast, kommt zurück, kurz bevor du es vergessen würdest.',
    cta: 'Mit Investment Banking starten',
    ctaNote: 'Ohne Anmeldung starten. Kein Passwort, kein Abo.',
  },
  sample: {
    eyebrow: 'Eine Frage, wie sie im Interview kommt',
    question:
      'Die Abschreibung steigt um 10, der Steuersatz liegt bei 40 %. Was passiert mit GuV, Cash Flow und Bilanz?',
    reveal: 'Antwort zeigen',
    answer: [
      { label: 'GuV', text: 'Gewinn vor Steuern −10, Steuern −4, Net Income −6' },
      { label: 'Cash Flow', text: 'Net Income −6, Abschreibung +10 zurück, Cash +4' },
      { label: 'Bilanz', text: 'Cash +4, Sachanlagen −10, Eigenkapital −6' },
    ],
    note: 'Genau hier stocken viele Bewerber. Im Kurs rechnest du das Schritt für Schritt selbst durch.',
  },
  principles: {
    title: 'So funktioniert es',
    items: [
      {
        title: 'Kurze Lektionen',
        body: 'Ein Begriff pro Folie, erklärt an Beispielen wie einem Kaffeeladen. Fünf bis zehn Minuten pro Lektion, mit kleinen Fragen zwischendurch.',
      },
      {
        title: 'Wiederholung zur richtigen Zeit',
        body: 'Mit Konto fließt jede Antwort in deinen Lernstand ein. Deine tägliche Session holt genau das zurück, was gerade fällig ist.',
      },
      {
        title: 'Start auf deinem Niveau',
        body: 'Ganz am Anfang des Studiums, mittendrin oder kurz vor dem Superday: Du beginnst dort, wo du gerade stehst.',
      },
    ],
  },
  tracks: {
    title: 'Wähle deinen Bereich',
    items: [
      {
        id: 'ib',
        name: 'Investment Banking',
        body: 'Accounting, Bewertung, M&A, LBO und die Fragen zu deiner Person.',
        meta: '3 Niveaus · rund 50 Lektionen',
        href: '/onboarding/start',
        live: true,
      },
      { id: 'pe', name: 'Private Equity', body: 'In Vorbereitung.', meta: '', href: '', live: false },
      { id: 'consulting', name: 'Consulting', body: 'In Vorbereitung.', meta: '', href: '', live: false },
    ],
    start: 'Starten',
  },
  footer: {
    note: 'Career Dojo ist kostenlos und unabhängig. Keine Verbindung zu einer Bank oder Beratung.',
  },
} as const;
