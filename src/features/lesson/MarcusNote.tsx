'use client';

import type { ReactNode } from 'react';

export type MarcusTone = 'gentle' | 'sharp';

export interface MarcusNoteProps {
  /** Legacy mail-style subject line. No longer rendered (redesign: margin note). */
  subject?: string;
  body: string | ReactNode;
  tone?: MarcusTone;
}

/**
 * Marcus as the VP who marks up your draft: a margin note with a thin gold
 * rule, serif italic, initials at the end. No header, no box, no avatar.
 */
export default function MarcusNote({ body }: MarcusNoteProps) {
  return (
    <aside className="border-l border-is-gold pl-4 py-1" role="note" aria-label="Notiz von Marcus Hart">
      <div className="font-[family-name:var(--font-is-serif)] italic text-lg sm:text-xl leading-snug text-is-text-primary">
        {body}
      </div>
      <span className="mt-2 block font-[family-name:var(--font-is-mono)] text-[11px] tracking-wider text-is-gold">
        MH
      </span>
    </aside>
  );
}
