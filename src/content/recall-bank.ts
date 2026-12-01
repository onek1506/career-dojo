// ============================================================
// Recall content per concept tag — needed to actually render a due
// concept as a recall slide in the daily session (Etappe 2). Content
// mirrors real questions/solutions already used in the K1/K2 lessons,
// not new material — this is a repackaging, not new curriculum.
//
// Tags without an entry here are skipped in session composition
// (gracefully — no crash, just not offered as a recall yet). Covers
// the topicTags actually in use today; meta-tags ('mixed', 'brainteasers',
// 'market-pitch') are intentionally left out — they don't reduce to one
// bare recall question.
// ============================================================

export interface RecallContent {
  prompt: string;
  modelAnswer: string;
  hint: string;
}

export const RECALL_BANK: Record<string, RecallContent> = {
  'three-statements': {
    prompt: 'Abschreibung steigt um 10, Steuersatz 40 %. Was passiert in GuV, Cash Flow und Bilanz?',
    modelAnswer:
      'GuV: Vorsteuergewinn −10, Steuern −4, Net Income −6. Cash Flow: NI −6, Abschreibung nicht zahlungswirksam also +10 zurück, Cash +4. Bilanz: Cash +4, PP&E −10, netto −6 — gedeckt durch Gewinnrücklagen −6.',
    hint: 'Denk an: immer bei der GuV anfangen, den Steuereffekt nicht vergessen.',
  },
  'ev-equity': {
    prompt: 'Market Cap 500, Debt 200, Cash 50. Enterprise Value?',
    modelAnswer: 'EV = Equity + Debt − Cash = 500 + 200 − 50 = 650.',
    hint: 'Denk an: Debt dazu, Cash weg — die Brücke von Equity zu EV.',
  },
  dcf: {
    prompt: 'Nenn die vier Schritte eines DCF, in der richtigen Reihenfolge.',
    modelAnswer:
      '1. Unlevered Free Cash Flows für ~5 Jahre projizieren. 2. Terminal Value schätzen (Gordon Growth oder Exit Multiple). 3. Beides mit dem WACC auf heute diskontieren — Summe ist der Enterprise Value. 4. Net Debt abziehen für Equity Value, durch Aktienzahl teilen für den Wert je Aktie.',
    hint: 'Denk an: Projektion → Terminal Value → Diskontieren → Equity-Brücke.',
  },
  ma: {
    prompt: 'Ein All-Stock-Deal verwässert das EPS des Käufers — warum, obwohl kein Cash abfließt?',
    modelAnswer:
      'Das kombinierte Net Income steigt zwar, aber die Aktienzahl steigt stärker (neue Aktien für den Deal) — der Nenner wächst schneller als der Zähler, das EPS sinkt. Der Preis der Aktienfinanzierung steht in keiner GuV-Zeile, er steckt im Nenner.',
    hint: 'Denk an: Zähler (Net Income) vs. Nenner (Aktienzahl) — wo steckt der Effekt?',
  },
  lbo: {
    prompt: 'Warum hebelt Fremdfinanzierung den Return in einem LBO?',
    modelAnswer:
      'Der Kaufpreis wird überwiegend mit Schulden finanziert, der Eigenkapital-Einsatz bleibt klein. Steigt der Firmenwert, fällt der gesamte Zuwachs auf diese kleine Eigenkapitalbasis — ein kleiner Wertzuwachs am Unternehmen wird zu einem großen prozentualen Zuwachs am Eigenkapital.',
    hint: 'Denk an: kleiner Eigenkapital-Einsatz, ganzer Wertzuwachs fällt darauf.',
  },
  fit: {
    prompt: "Was testet die Frage 'Walk me through your CV' wirklich?",
    modelAnswer:
      'Nicht Vollständigkeit, sondern Auswahl und Priorisierung — der Interviewer hat den Lebenslauf vor sich. Ein Anker-Satz, zwei bis drei Stationen mit rotem Faden zu IB, ein Schluss zum "Warum jetzt".',
    hint: 'Denk an: Auswahl statt Nacherzählung, roter Faden Richtung IB.',
  },
  'valuation-basics': {
    prompt: 'Wofür zahlt ein Käufer beim Kauf eines Unternehmens vor allem?',
    modelAnswer:
      'Für den künftigen Gewinn, den das Unternehmen erwarten lässt — nicht für das Inventar oder die Sachwerte. Ein Unternehmen ist so viel wert wie der Ertrag, den es in Zukunft bringt. Das ist das Fundament jeder Bewertung.',
    hint: 'Denk an: Zukunft, nicht Inventar.',
  },
  'valuation-methods': {
    prompt: 'Nenn die drei Wege, den Wert eines Unternehmens zu bestimmen.',
    modelAnswer:
      '1. Comparable Companies: wie ähnliche Firmen heute an der Börse bewertet sind. 2. Precedent Transactions: was bei früheren echten Übernahmen tatsächlich gezahlt wurde. 3. DCF: der künftige Gewinn wird geschätzt und auf heute zurückgerechnet.',
    hint: 'Denk an: Vergleichbare heute, echte Deals gestern, eigene Rechnung für morgen.',
  },
  'accounting-advanced': {
    prompt:
      'Stock-Based Compensation von 10 steht in der GuV, kein Cash fließt ab. Wie wirkt sich das auf den Free Cash Flow aus, verglichen mit dem Net Income allein?',
    modelAnswer:
      'FCF liegt 10 höher als das Net Income allein vermuten lässt — SBC ist wie D&A ein Non-Cash-Aufwand und wird im operativen Cash Flow zurückaddiert. Ökonomisch bleibt sie trotzdem ein realer Aufwand: Sie verwässert die bestehenden Aktionäre über neue Aktien, auch wenn kein Geld abfließt.',
    hint: 'Denk an: kein Geld fließt ab — wie bei Abschreibung, zurückaddieren.',
  },
};

export function hasRecallContent(conceptTag: string): boolean {
  return conceptTag in RECALL_BANK;
}

export function getRecallContent(conceptTag: string): RecallContent | null {
  return RECALL_BANK[conceptTag] ?? null;
}
