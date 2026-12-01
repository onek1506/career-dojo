'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { writeHandoff } from '@/features/lesson/lib/handoff';
import { getProfile, saveProfile, type EntryCategory } from '@/features/onboarding/lib/profile';
import { rich } from '@/features/lesson/micro/rich';

export interface EntryQuestionData {
  level: Exclude<EntryCategory, 'k4'>;
  label: string;
  lessonId: string;
  slideId: string;
  prompt: string;
  options: readonly string[];
  correctIndex: number;
  optionFeedback: readonly string[];
}

interface Props {
  entries: EntryQuestionData[];
  trust: string;
  continueCta: string;
  harder: string;
  hardest: string;
  levelLink: string;
  /** Level switch and self-select link; off for a single shared question. */
  showLevelControls?: boolean;
}

const mono = 'font-[family-name:var(--font-is-mono)]';
const serif = 'font-[family-name:var(--font-is-serif)]';
const sans = 'font-[family-name:var(--font-is-sans)]';

/**
 * The opening question of a level's first lesson, rendered on the landing
 * page. One tap answers; "harder" swaps to the next level's question, so
 * advanced visitors pick their level by doing instead of filling in a form.
 * Options keep their authored order so server and client render the same.
 */
export default function EntryQuestion({
  entries,
  trust,
  continueCta,
  harder,
  hardest,
  levelLink,
  showLevelControls = true,
}: Props) {
  const router = useRouter();
  const [level, setLevel] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const entry = entries[level];
  const answered = chosen !== null;
  const correct = chosen === entry.correctIndex;
  const isHardest = level === entries.length - 1;
  // Numbers sit in a two-column grid in mono; sentences get one column in sans.
  const textOptions = entry.options.some((o) => o.length > 14);

  const handleContinue = () => {
    if (chosen === null) return;
    writeHandoff({ lessonId: entry.lessonId, slideId: entry.slideId, correct });
    if (!getProfile().onboardingCompletedAt) {
      const now = new Date();
      saveProfile({
        entryCategory: entry.level,
        onboardingCompletedAt: now.toISOString(),
        streakStarted: now.toISOString().slice(0, 10),
      });
    }
    router.push(`/lesson/${entry.lessonId}`);
  };

  const handleHarder = () => {
    setLevel((l) => Math.min(l + 1, entries.length - 1));
    setChosen(null);
  };

  return (
    <div className="flex flex-col gap-6">
      {level > 0 && (
        <span className={`${mono} text-xs uppercase tracking-wider text-is-text-muted`}>{entry.label}</span>
      )}
      <p key={entry.slideId} className={`${serif} text-2xl sm:text-4xl leading-snug text-is-text-primary`}>
        {entry.prompt}
      </p>

      <div
        className={`grid gap-2 sm:gap-3 ${textOptions ? 'grid-cols-1' : 'grid-cols-2'}`}
        role="group"
        aria-label="Antwortmöglichkeiten"
      >
        {entry.options.map((opt, i) => {
          let state = 'border-is-bg-border hover:border-is-text-muted';
          if (answered && i === entry.correctIndex) state = 'border-is-success bg-is-success-muted';
          else if (answered && i === chosen) state = 'border-is-error bg-is-error-muted';
          else if (answered) state = 'border-is-bg-border opacity-50';
          return (
            <button
              key={`${entry.slideId}-${opt}`}
              type="button"
              disabled={answered}
              onClick={() => setChosen(i)}
              className={`${textOptions ? `${sans} text-base py-3` : `${mono} text-lg tabular-nums`} min-h-[56px] rounded-lg border px-4 text-left text-is-text-primary transition-colors duration-150 disabled:cursor-default ${state}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {!answered && (
        <div className="flex flex-col gap-1">
          <span className={`${sans} text-sm text-is-text-secondary`}>{trust}</span>
          {showLevelControls && (
            <div className="flex flex-wrap gap-x-6">
              {isHardest ? (
                <span className={`${sans} text-sm text-is-text-muted min-h-[44px] flex items-center`}>
                  {hardest}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleHarder}
                  className={`${sans} text-sm text-is-text-muted underline underline-offset-4 hover:text-is-text-primary min-h-[44px]`}
                >
                  {harder}
                </button>
              )}
              <Link
                href="/onboarding/start"
                className={`${sans} text-sm text-is-text-muted underline underline-offset-4 hover:text-is-text-primary min-h-[44px] flex items-center`}
              >
                {levelLink}
              </Link>
            </div>
          )}
        </div>
      )}

      {answered && (
        <div className="flex flex-col gap-5" aria-live="polite">
          <p
            className={`${sans} text-base sm:text-lg leading-relaxed text-is-text-primary border-l-2 border-is-text-muted pl-4`}
          >
            {rich(entry.optionFeedback[chosen] ?? '')}
          </p>
          <button
            type="button"
            onClick={handleContinue}
            className={`${sans} self-stretch sm:self-start rounded-lg px-6 min-h-[52px] font-semibold bg-is-accent text-is-bg-primary hover:bg-is-accent-hover transition-colors`}
          >
            {continueCta}
          </button>
        </div>
      )}
    </div>
  );
}
