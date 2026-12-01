'use client';

import { useState } from 'react';
import LessonLayout from '../../LessonLayout';
import type { EstimateSlide as EstimateSlideData, QuizResult } from '../types';
import {
  TaskCta,
  TaskFeedback,
  TaskHeader,
  TaskPrompt,
  TaskResultLine,
  TaskSolution,
  ScrollAnchor,
  mono,
  useTaskAttempts,
} from './task-ui';

interface Props {
  slide: EstimateSlideData;
  currentStep: number;
  totalSteps: number;
  onBack: () => void;
  onNext: () => void;
  onAnswer: (key: string, result: QuizResult) => void;
  quizIndex: number;
  quizTotal: number;
}

function format(value: number, unit?: string): string {
  const n = value.toLocaleString('de-DE', { maximumFractionDigits: 2 });
  return unit ? (unit === 'x' ? `${n}x` : `${n} ${unit}`) : n;
}

/** Order-of-magnitude estimate with a slider; one attempt, scored by range. */
export default function EstimateSlide({ slide, currentStep, totalSteps, onBack, onNext, onAnswer, quizIndex, quizTotal }: Props) {
  const [value, setValue] = useState(() => {
    // Start in the middle, snapped to the step, so nobody anchors on an end.
    const mid = slide.min + (slide.max - slide.min) / 2;
    return Math.round(mid / slide.step) * slide.step;
  });
  const [touched, setTouched] = useState(false);
  const { state, firstTry, submit, resolved } = useTaskAttempts(slide.id, slide.baseXp ?? 10, onAnswer, true);
  const [lo, hi] = slide.accept;

  const pct = (v: number) => ((v - slide.min) / (slide.max - slide.min)) * 100;

  const footer = resolved ? (
    <TaskCta label="Weiter" onClick={onNext} />
  ) : (
    <TaskCta label="Schätzung abgeben" disabled={!touched} onClick={() => submit(value >= lo && value <= hi)} />
  );

  return (
    <LessonLayout currentStep={currentStep} totalSteps={totalSteps} onBack={onBack} footer={footer}>
      <div className="flex flex-col gap-6">
        <TaskHeader quizIndex={quizIndex} quizTotal={quizTotal} kind="Schätzen" />
        <TaskPrompt>{slide.prompt}</TaskPrompt>

        <output className={`${mono} text-4xl sm:text-5xl tabular-nums text-is-text-primary`} aria-live="polite">
          {format(value, slide.unit)}
        </output>

        <div className="flex flex-col gap-2">
          <div className="relative">
            {resolved && (
              <div
                aria-hidden
                className="absolute top-1/2 -translate-y-1/2 h-2 bg-is-success-muted border-y border-is-success"
                style={{ left: `${pct(lo)}%`, width: `${pct(hi) - pct(lo)}%` }}
              />
            )}
            <input
              type="range"
              min={slide.min}
              max={slide.max}
              step={slide.step}
              value={value}
              disabled={resolved}
              onChange={(e) => {
                setValue(Number(e.target.value));
                setTouched(true);
              }}
              aria-label="Deine Schätzung"
              className="relative w-full accent-[var(--is-text-primary)] min-h-[44px]"
            />
          </div>
          <div className={`${mono} flex justify-between text-xs text-is-text-muted tabular-nums`}>
            <span>{format(slide.min, slide.unit)}</span>
            <span>{format(slide.max, slide.unit)}</span>
          </div>
        </div>

        <TaskResultLine state={state} firstTry={firstTry} />
        {resolved && (
          <TaskFeedback>
            Plausibel ist {format(lo, slide.unit)} bis {format(hi, slide.unit)}, Richtwert {format(slide.answer, slide.unit)}.
            {state === 'correct' ? ' Deine Schätzung liegt in diesem Bereich.' : ` Du lagst bei ${format(value, slide.unit)}.`}
          </TaskFeedback>
        )}
        {resolved && <TaskSolution text={slide.solution} />}
        <ScrollAnchor trigger={state} />
      </div>
    </LessonLayout>
  );
}
