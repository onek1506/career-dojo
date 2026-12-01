'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { playCorrectSound, playWrongSound } from '@/lib/sounds';
import { calculateQuizXp } from '../xp';
import { rich } from '../rich';
import type { QuizResult } from '../types';

// Shared building blocks for the task formats (order, spot-error, estimate,
// statements), so every format looks and scores the same way.

export const mono = 'font-[family-name:var(--font-is-mono)]';
export const serif = 'font-[family-name:var(--font-is-serif)]';
export const sans = 'font-[family-name:var(--font-is-sans)]';

export type TaskState = 'idle' | 'wrong-1' | 'wrong-final' | 'correct';

/**
 * Two-attempt scoring shared by all graded formats. `singleAttempt` makes the
 * first wrong answer final (used by estimates, where a second try is trivial).
 */
export function useTaskAttempts(
  slideId: string,
  baseXp: number,
  onAnswer: (key: string, result: QuizResult) => void,
  singleAttempt = false,
) {
  const [state, setState] = useState<TaskState>('idle');
  const [firstTry, setFirstTry] = useState(true);

  const submit = (correct: boolean) => {
    if (correct) {
      const attempts: 1 | 2 = state === 'wrong-1' ? 2 : 1;
      playCorrectSound();
      setState('correct');
      onAnswer(slideId, { correct: true, attempts, ...calculateQuizXp(true, attempts, baseXp) });
      return;
    }
    playWrongSound();
    setFirstTry(false);
    if (state === 'idle' && !singleAttempt) {
      setState('wrong-1');
    } else {
      setState('wrong-final');
      onAnswer(slideId, { correct: false, attempts: 2, ...calculateQuizXp(false, 2, baseXp) });
    }
  };

  return { state, firstTry, submit, resolved: state === 'correct' || state === 'wrong-final' };
}

export function TaskHeader({ quizIndex, quizTotal, kind }: { quizIndex: number; quizTotal: number; kind: string }) {
  return (
    <span className={`${mono} text-xs text-is-text-muted tracking-wider uppercase`}>
      Frage {quizIndex} / {quizTotal} · {kind}
    </span>
  );
}

export function TaskPrompt({ children }: { children: string }) {
  return (
    <h2 className={`${serif} text-xl sm:text-3xl font-medium text-is-text-primary leading-tight`}>{rich(children)}</h2>
  );
}

export function TaskCta({ label, disabled, onClick }: { label: string; disabled?: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={[
        `${sans} w-full min-h-[44px] py-3 sm:py-4 rounded-lg font-semibold transition-all duration-200`,
        disabled
          ? 'bg-is-bg-tertiary text-is-text-muted cursor-not-allowed'
          : 'bg-is-accent text-is-bg-primary hover:bg-is-accent-hover',
      ].join(' ')}
    >
      {label}
    </button>
  );
}

export function TaskFeedback({ children }: { children: ReactNode }) {
  return (
    <p className={`${sans} text-sm sm:text-base text-is-text-primary leading-relaxed border-l-2 border-is-text-muted pl-3`}>
      {children}
    </p>
  );
}

export function TaskSolution({ text }: { text: string }) {
  return (
    <div className="bg-is-bg-secondary border border-is-bg-border rounded-md p-3">
      <p className={`${mono} text-xs sm:text-sm text-is-text-secondary leading-relaxed`}>{rich(text)}</p>
    </div>
  );
}

/**
 * Placed after the feedback: when `trigger` changes (an answer was checked),
 * scrolls so the feedback is visible instead of hiding below the fold.
 */
export function ScrollAnchor({ trigger }: { trigger: string | boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    ref.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [trigger]);
  return <span ref={ref} aria-hidden className="block h-px" />;
}

export function TaskResultLine({ state, firstTry }: { state: TaskState; firstTry: boolean }) {
  if (state === 'idle') return null;
  const text =
    state === 'wrong-1'
      ? 'Zweiter Versuch'
      : state === 'correct'
        ? firstTry
          ? 'Richtig'
          : 'Richtig im zweiten Versuch'
        : 'Nicht getroffen';
  return <span className={`${mono} text-xs text-is-text-muted`}>{text}</span>;
}
