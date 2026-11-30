'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { writeHandoff } from '@/lib/lesson/handoff';
import { getProfile, saveProfile } from '@/lib/onboarding/profile';
import { rich } from '@/components/lesson/micro/rich';

interface Props {
  lessonId: string;
  slideId: string;
  prompt: string;
  options: readonly string[];
  correctIndex: number;
  optionFeedback: readonly string[];
  trust: string;
  continueCta: string;
  continueNote: string;
  levelLink: string;
}

const mono = 'font-[family-name:var(--font-is-mono)]';
const serif = 'font-[family-name:var(--font-is-serif)]';
const sans = 'font-[family-name:var(--font-is-sans)]';

/**
 * The first slide of the entry lesson, rendered on the landing page.
 * One tap answers; the answer is handed to the lesson, which continues
 * on slide 2. Options keep their authored order so server and client
 * render the same markup.
 */
export default function EntryQuestion({
  lessonId,
  slideId,
  prompt,
  options,
  correctIndex,
  optionFeedback,
  trust,
  continueCta,
  continueNote,
  levelLink,
}: Props) {
  const router = useRouter();
  const [chosen, setChosen] = useState<number | null>(null);
  const answered = chosen !== null;
  const correct = chosen === correctIndex;

  const handleContinue = () => {
    if (chosen === null) return;
    writeHandoff({ lessonId, slideId, correct });
    if (!getProfile().onboardingCompletedAt) {
      const now = new Date();
      saveProfile({
        entryCategory: 'k1',
        onboardingCompletedAt: now.toISOString(),
        streakStarted: now.toISOString().slice(0, 10),
      });
    }
    router.push(`/lesson/${lessonId}`);
  };

  return (
    <div className="flex flex-col gap-6">
      <p className={`${serif} text-2xl sm:text-4xl leading-snug text-is-text-primary`}>{prompt}</p>

      <div className="grid grid-cols-2 gap-2 sm:gap-3" role="group" aria-label="Antwortmöglichkeiten">
        {options.map((opt, i) => {
          let state = 'border-is-bg-border hover:border-is-text-muted';
          if (answered && i === correctIndex) state = 'border-is-success bg-is-success-muted';
          else if (answered && i === chosen) state = 'border-is-error bg-is-error-muted';
          else if (answered) state = 'border-is-bg-border opacity-50';
          return (
            <button
              key={opt}
              type="button"
              disabled={answered}
              onClick={() => setChosen(i)}
              className={`${mono} min-h-[56px] rounded-lg border px-4 text-left text-lg tabular-nums text-is-text-primary transition-colors duration-150 disabled:cursor-default ${state}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {!answered && (
        <div className="flex flex-col gap-2">
          <span className={`${sans} text-sm text-is-text-secondary`}>{trust}</span>
          <Link
            href="/onboarding/start"
            className={`${sans} self-start text-sm text-is-text-muted underline underline-offset-4 hover:text-is-text-primary min-h-[44px] flex items-center`}
          >
            {levelLink}
          </Link>
        </div>
      )}

      {answered && (
        <div className="flex flex-col gap-5" aria-live="polite">
          <p className={`${sans} text-base sm:text-lg leading-relaxed text-is-text-primary border-l-2 border-is-text-muted pl-4`}>
            {rich(optionFeedback[chosen] ?? '')}
          </p>
          <button
            type="button"
            onClick={handleContinue}
            className={`${sans} self-stretch sm:self-start rounded-lg px-6 min-h-[52px] font-semibold bg-is-accent text-is-bg-primary hover:bg-is-accent-hover transition-colors`}
          >
            {continueCta}
            <span className="font-normal opacity-80"> · {continueNote}</span>
          </button>
        </div>
      )}
    </div>
  );
}
