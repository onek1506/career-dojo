/**
 * Lesson data writes labels as "K3 · BLOCK A · ACCOUNTING". Shown to learners
 * they become plain text without internal codes: level codes get their names
 * (K3 → Superday), "Block A" is dropped, middots become comma/colon.
 * "K3 · BLOCK A · ACCOUNTING" → "Superday: ACCOUNTING".
 */
export const LEVEL_NAMES: Record<string, string> = {
  K1: 'Grundlagen',
  K2: 'Interview-Logik',
  K3: 'Superday',
};

export function labelParts(label: string): string[] {
  return label
    .split(/\s*·\s*/)
    .filter(Boolean)
    .filter((p) => !/^block\s+[a-z]$/i.test(p))
    .map((p) => LEVEL_NAMES[p.toUpperCase()] ?? p);
}

export function plainLabel(label: string): string {
  const parts = labelParts(label);
  if (parts.length === 0) return label;
  if (parts.length === 1) return parts[0];
  return `${parts.slice(0, -1).join(', ')}: ${parts[parts.length - 1]}`;
}

const ACRONYMS = new Set(['EV', 'M&A', 'LBO', 'DCF', 'IB', 'PE', 'VC']);

/** "EV & MULTIPLES" → "EV & Multiples", "FIT & MOCK" → "Fit & Mock". */
export function titleCase(text: string): string {
  return text
    .split(' ')
    .map((w) =>
      ACRONYMS.has(w.toUpperCase()) || w.length < 2
        ? w.toUpperCase()
        : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(),
    )
    .join(' ');
}
