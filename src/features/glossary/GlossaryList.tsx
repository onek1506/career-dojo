'use client';

// Rendered on the server with an empty query (full list in the HTML for
// search engines), then filtered live in the browser.

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { matchesQuery, type GlossaryEntry } from '@/features/glossary/lib/entries';

const mono = 'font-[family-name:var(--font-is-mono)]';
const sans = 'font-[family-name:var(--font-is-sans)]';

export default function GlossaryList({ entries }: { entries: GlossaryEntry[] }) {
  const [query, setQuery] = useState('');
  const visible = useMemo(() => entries.filter((e) => matchesQuery(e, query)), [entries, query]);

  return (
    <div className="flex flex-col gap-6">
      <label className="flex flex-col gap-2">
        <span className={`${mono} text-xs uppercase tracking-wider text-is-text-muted`}>Begriff suchen</span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="z.B. EBITDA, WACC, Goodwill"
          className={`${sans} w-full px-4 py-3 rounded-lg border border-is-bg-border bg-transparent text-is-text-primary outline-none focus:border-is-gold`}
        />
      </label>

      <p className={`${mono} text-xs text-is-text-muted`} aria-live="polite">
        {visible.length} {visible.length === 1 ? 'Begriff' : 'Begriffe'}
      </p>

      <ul className="flex flex-col divide-y divide-is-bg-border border-y border-is-bg-border">
        {visible.map((entry) => (
          <li key={entry.id}>
            <Link href={`/glossary/${entry.id}`} className="group flex flex-col gap-1 py-4 min-h-[44px]">
              <span className={`${sans} text-base font-semibold text-is-text-primary group-hover:text-is-gold transition-colors`}>
                {entry.term}
              </span>
              <span className={`${sans} text-sm text-is-text-secondary line-clamp-2`}>{entry.definition}</span>
            </Link>
          </li>
        ))}
      </ul>

      {visible.length === 0 && (
        <p className={`${sans} text-sm text-is-text-secondary`}>
          Dazu gibt es noch keinen Eintrag. Versuch es mit einem anderen Begriff.
        </p>
      )}
    </div>
  );
}
