'use client';

import { useState } from 'react';
import LessonLayout from '../../LessonLayout';
import { playClickSound } from '@/lib/sounds';
import { shuffle } from '@/lib/utils/shuffle';
import type { OrderSlide as OrderSlideData, QuizResult } from '../types';
import {
  TaskCta,
  TaskFeedback,
  TaskHeader,
  TaskPrompt,
  TaskResultLine,
  TaskSolution,
  ScrollAnchor,
  mono,
  sans,
  useTaskAttempts,
} from './task-ui';

interface Props {
  slide: OrderSlideData;
  currentStep: number;
  totalSteps: number;
  onBack: () => void;
  onNext: () => void;
  onAnswer: (key: string, result: QuizResult) => void;
  quizIndex: number;
  quizTotal: number;
}

/**
 * Tap the steps in the right order. Tapping a placed step takes it back out.
 * With distractors, only the right steps belong in the answer.
 */
export default function OrderSlide({ slide, currentStep, totalSteps, onBack, onNext, onAnswer, quizIndex, quizTotal }: Props) {
  // Lessons render client-only (see MicroLesson), so shuffling here is stable.
  const [pool] = useState(() => shuffle([...slide.items, ...(slide.distractors ?? [])]));
  const target = slide.items.length;
  // Fixed slots: taking a step back out leaves a gap, so correctly placed
  // steps never shift position. A new step fills the first gap.
  const [slots, setSlots] = useState<(string | null)[]>(() => Array(target).fill(null));
  const { state, firstTry, submit, resolved } = useTaskAttempts(slide.id, slide.baseXp ?? 10, onAnswer);

  const picked = slots.filter((s): s is string => s !== null);
  const full = picked.length === target;
  const rightPositions = slots.filter((s, i) => s !== null && slide.items[i] === s).length;

  const place = (item: string) => {
    if (resolved) return;
    playClickSound();
    setSlots((prev) => {
      const gap = prev.indexOf(null);
      if (gap < 0) return prev;
      const next = [...prev];
      next[gap] = item;
      return next;
    });
  };

  const clearSlot = (index: number) => {
    if (resolved) return;
    playClickSound();
    setSlots((prev) => prev.map((s, i) => (i === index ? null : s)));
  };

  const check = () => submit(slots.every((s, i) => slide.items[i] === s));

  const footer = resolved ? (
    <TaskCta label="Weiter" onClick={onNext} />
  ) : (
    <TaskCta label="Antwort prüfen" disabled={!full} onClick={check} />
  );

  const shown: (string | null)[] = resolved && state === 'wrong-final' ? slide.items : slots;

  return (
    <LessonLayout currentStep={currentStep} totalSteps={totalSteps} onBack={onBack} footer={footer}>
      <div className="flex flex-col gap-5">
        <TaskHeader quizIndex={quizIndex} quizTotal={quizTotal} kind={slide.distractors ? 'Auswählen und ordnen' : 'Reihenfolge'} />
        <TaskPrompt>{slide.prompt}</TaskPrompt>

        <ol className="flex flex-col border-t border-is-bg-border" aria-label="Deine Reihenfolge">
          {Array.from({ length: target }, (_, i) => {
            const item = shown[i];
            const wrongHere = state === 'wrong-1' && item && slide.items[i] !== item;
            return (
              <li key={i} className="border-b border-is-bg-border">
                <button
                  type="button"
                  disabled={!item || resolved}
                  onClick={() => clearSlot(i)}
                  className={`w-full min-h-[48px] flex items-center gap-3 text-left py-2 ${wrongHere ? 'text-is-error' : 'text-is-text-primary'}`}
                >
                  <span className={`${mono} text-xs text-is-text-muted w-5 shrink-0 tabular-nums`}>{i + 1}</span>
                  <span className={`${sans} text-base`}>{item ?? <span className="text-is-text-muted">…</span>}</span>
                </button>
              </li>
            );
          })}
        </ol>

        {!resolved && (
          <div className="flex flex-wrap gap-2" aria-label="Bausteine">
            {pool
              .filter((item) => !picked.includes(item))
              .map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => place(item)}
                  disabled={full}
                  className={`${sans} min-h-[44px] px-3 py-2 rounded-lg border border-is-bg-border bg-is-bg-secondary text-sm text-is-text-primary text-left hover:border-is-text-muted disabled:opacity-40`}
                >
                  {item}
                </button>
              ))}
          </div>
        )}

        <TaskResultLine state={state} firstTry={firstTry} />
        {state === 'wrong-1' && (
          <TaskFeedback>
            {rightPositions} von {target} stehen an der richtigen Stelle. Die rot markierten antippen, um sie
            zurückzulegen.
          </TaskFeedback>
        )}
        {resolved && <TaskSolution text={slide.solution} />}
        <ScrollAnchor trigger={state} />
      </div>
    </LessonLayout>
  );
}
