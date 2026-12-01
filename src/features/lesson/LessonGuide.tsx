'use client';

import { createContext, useContext, type ReactNode } from 'react';

// ============================================================
// In-lesson guide (redesign Etappe 2, docs/concept-redesign.md §3).
// Collapsed: one quiet line of phase words. Expanded: exactly three things,
// "Gerade" (this slide's goal), "Bisher" (what was covered so far) and
// "Begriffe" (glossary terms on this slide). While a question is open,
// "Bisher" is locked so the guide never turns retrieval into lookup.
// ============================================================

export interface LessonGuideData {
  phases: string[];
  phaseIndex: number;
  stepLabel: string; // "3 / 8"
  current: string;
  sofar: string[];
  terms: { term: string; definition: string }[];
  locked: boolean;
  onPause: () => void;
}

const LessonGuideContext = createContext<LessonGuideData | null>(null);

export function LessonGuideProvider({ value, children }: { value: LessonGuideData; children: ReactNode }) {
  return <LessonGuideContext.Provider value={value}>{children}</LessonGuideContext.Provider>;
}

export function useLessonGuide(): LessonGuideData | null {
  return useContext(LessonGuideContext);
}

const mono = 'font-[family-name:var(--font-is-mono)]';
const serif = 'font-[family-name:var(--font-is-serif)]';
const sans = 'font-[family-name:var(--font-is-sans)]';

/** The collapsed phase line. Tapping it toggles the guide. */
export function PhaseLine({
  guide,
  open,
  onToggle,
}: {
  guide: LessonGuideData;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls="lesson-guide"
      aria-label={open ? 'Leitfaden schließen' : 'Leitfaden öffnen'}
      className="w-full min-h-[40px] flex items-center gap-4 whitespace-nowrap"
    >
      <span className={`${mono} flex min-w-0 gap-2.5 sm:gap-4 overflow-hidden text-[11px] sm:text-xs uppercase`}>
        {guide.phases.map((phase, i) => (
          <span
            key={phase}
            className={i === guide.phaseIndex ? 'text-is-text-primary' : 'text-is-text-muted opacity-60'}
          >
            {phase}
          </span>
        ))}
      </span>
      <span className={`${sans} ml-auto shrink-0 text-xs text-is-text-muted underline underline-offset-4`}>
        {open ? 'schließen' : 'Leitfaden'}
      </span>
    </button>
  );
}

/** The expanded guide body. Placement (sheet vs. column) is the layout's job. */
export function GuidePanel({ guide, onClose }: { guide: LessonGuideData; onClose: () => void }) {
  return (
    <div className="flex flex-col gap-6 p-5">
      <section className="flex flex-col gap-1">
        <h3 className={`${mono} text-[11px] uppercase tracking-wider text-is-text-muted`}>Gerade</h3>
        <p className={`${serif} text-xl leading-snug text-is-text-primary`}>{guide.current}</p>
      </section>

      <section className="flex flex-col gap-2">
        <h3 className={`${mono} text-[11px] uppercase tracking-wider text-is-text-muted`}>Bisher in dieser Lektion</h3>
        {guide.locked ? (
          <p className={`${sans} text-sm text-is-text-muted`}>Nach deiner Antwort wieder sichtbar.</p>
        ) : guide.sofar.length === 0 ? (
          <p className={`${sans} text-sm text-is-text-muted`}>Noch nichts, du bist am Anfang.</p>
        ) : (
          <ol className="flex flex-col gap-2">
            {guide.sofar.map((item) => (
              <li key={item} className={`${sans} text-sm text-is-text-secondary leading-relaxed`}>
                {item}
              </li>
            ))}
          </ol>
        )}
      </section>

      {guide.terms.length > 0 && (
        <section className="flex flex-col gap-2">
          <h3 className={`${mono} text-[11px] uppercase tracking-wider text-is-text-muted`}>Begriffe auf dieser Folie</h3>
          <dl className="flex flex-col gap-3">
            {guide.terms.map((t) => (
              <div key={t.term} className="flex flex-col gap-0.5">
                <dt className={`${sans} text-sm font-semibold text-is-text-primary`}>{t.term}</dt>
                <dd className={`${sans} text-sm text-is-text-secondary leading-relaxed`}>{t.definition}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <button
        type="button"
        onClick={onClose}
        className={`${sans} self-start min-h-[44px] text-sm text-is-text-muted underline underline-offset-4 hover:text-is-text-primary`}
      >
        Schließen
      </button>
    </div>
  );
}
