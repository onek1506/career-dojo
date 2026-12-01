// ============================================================
// German view of the glossary data for the public glossary pages.
// Source of truth stays src/data/glossary.ts (also used by lesson
// tooltips); this only selects the German fields and sorts them.
// ============================================================

import { GLOSSARY } from '@/content/glossary';

export interface GlossaryEntry {
  id: string;
  term: string;
  definition: string;
  example: string;
  formula?: string;
}

const collator = new Intl.Collator('de', { sensitivity: 'base' });

export const GLOSSARY_ENTRIES: GlossaryEntry[] = GLOSSARY.map((t) => ({
  id: t.id,
  term: t.termDe || t.term,
  definition: t.definitionDe || t.definition,
  example: t.exampleDe || t.example,
  formula: t.formula,
})).sort((a, b) => collator.compare(a.term, b.term));

export function getGlossaryEntry(id: string): GlossaryEntry | undefined {
  return GLOSSARY_ENTRIES.find((e) => e.id === id);
}

/** Alphabetical neighbours, for "weiter" navigation between term pages. */
export function getNeighbours(id: string): { prev?: GlossaryEntry; next?: GlossaryEntry } {
  const i = GLOSSARY_ENTRIES.findIndex((e) => e.id === id);
  if (i === -1) return {};
  return { prev: GLOSSARY_ENTRIES[i - 1], next: GLOSSARY_ENTRIES[i + 1] };
}

/** Case- and accent-insensitive match on term and definition. */
export function matchesQuery(entry: GlossaryEntry, query: string): boolean {
  const q = query.trim().toLocaleLowerCase('de');
  if (!q) return true;
  return (
    entry.term.toLocaleLowerCase('de').includes(q) || entry.definition.toLocaleLowerCase('de').includes(q)
  );
}
