'use client';

import { useState } from 'react';
import LessonLayout from '../../LessonLayout';
import { parseGermanNumber } from '@/features/lesson/lib/parse-number';
import type { QuizResult, StatementsSlide as StatementsSlideData } from '../types';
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
  slide: StatementsSlideData;
  currentStep: number;
  totalSteps: number;
  onBack: () => void;
  onNext: () => void;
  onAnswer: (key: string, result: QuizResult) => void;
  quizIndex: number;
  quizTotal: number;
}

function signed(n: number): string {
  const s = Math.abs(n).toLocaleString('de-DE');
  return n > 0 ? `+${s}` : n < 0 ? `−${s}` : '0';
}

/**
 * The classic drill: one event, its effect on several lines. Each row has its
 * own input and a sign switch, because phone number pads often have no minus.
 */
export default function StatementsSlide({ slide, currentStep, totalSteps, onBack, onNext, onAnswer, quizIndex, quizTotal }: Props) {
  const tolerance = slide.tolerance ?? 0;
  const [values, setValues] = useState<string[]>(() => slide.rows.map(() => ''));
  const [negative, setNegative] = useState<boolean[]>(() => slide.rows.map(() => false));
  const { state, firstTry, submit, resolved } = useTaskAttempts(slide.id, slide.baseXp ?? 10, onAnswer);

  const parsed = values.map((v, i) => {
    const n = parseGermanNumber(v);
    if (n === null) return null;
    return negative[i] ? -Math.abs(n) : n;
  });
  const rowRight = parsed.map((n, i) => n !== null && Math.abs(n - slide.rows[i].answer) <= tolerance);
  const complete = parsed.every((n) => n !== null);

  const check = () => {
    submit(rowRight.every(Boolean));
  };

  const footer = resolved ? (
    <TaskCta label="Weiter" onClick={onNext} />
  ) : (
    <TaskCta label="Antwort prüfen" disabled={!complete} onClick={check} />
  );

  return (
    <LessonLayout currentStep={currentStep} totalSteps={totalSteps} onBack={onBack} footer={footer}>
      <div className="flex flex-col gap-5">
        <TaskHeader quizIndex={quizIndex} quizTotal={quizTotal} kind="Mehrere Zeilen" />
        <TaskPrompt>{slide.prompt}</TaskPrompt>

        <div className="flex flex-col border-t border-is-bg-border">
          {slide.unit && (
            <span className={`${mono} text-xs text-is-text-muted py-2 border-b border-is-bg-border`}>
              Angaben in {slide.unit}
            </span>
          )}
          {slide.rows.map((row, i) => {
            const locked = resolved || (state === 'wrong-1' && rowRight[i]);
            const mark =
              state === 'idle' ? null : rowRight[i] ? 'stimmt' : resolved ? signed(row.answer) : 'noch nicht';
            return (
              <div key={row.label} className="grid grid-cols-[1fr_auto_auto] items-center gap-3 py-2 border-b border-is-bg-border">
                <label htmlFor={`${slide.id}-${i}`} className={`${sans} text-sm text-is-text-primary`}>
                  {row.label}
                </label>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={locked}
                    onClick={() => setNegative((prev) => prev.map((v, j) => (j === i ? !v : v)))}
                    aria-label={negative[i] ? 'Vorzeichen: minus, zu plus wechseln' : 'Vorzeichen: plus, zu minus wechseln'}
                    className={`${mono} w-10 min-h-[44px] rounded-md border border-is-bg-border text-lg text-is-text-primary disabled:opacity-50`}
                  >
                    {negative[i] ? '−' : '+'}
                  </button>
                  <input
                    id={`${slide.id}-${i}`}
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    value={values[i]}
                    disabled={locked}
                    onChange={(e) => {
                      const raw = e.target.value;
                      // Typing a minus sets the switch instead of the text.
                      if (/^[−-]/.test(raw)) setNegative((prev) => prev.map((v, j) => (j === i ? true : v)));
                      setValues((prev) => prev.map((v, j) => (j === i ? raw.replace(/^[−-]/, '') : v)));
                    }}
                    placeholder="0"
                    className={`${mono} w-20 min-h-[44px] bg-transparent border-b border-is-text-muted text-right text-lg tabular-nums text-is-text-primary outline-none focus:border-is-text-primary disabled:opacity-80`}
                  />
                </div>
                <span
                  className={`${mono} text-xs w-16 text-right ${rowRight[i] ? 'text-is-success' : 'text-is-text-muted'}`}
                >
                  {mark}
                </span>
              </div>
            );
          })}
        </div>

        <TaskResultLine state={state} firstTry={firstTry} />
        {state === 'wrong-1' && (
          <TaskFeedback>
            {rowRight.filter(Boolean).length} von {slide.rows.length} Zeilen{" "}
            {rowRight.filter(Boolean).length === 1 ? "stimmt" : "stimmen"}. Korrigier die übrigen.
          </TaskFeedback>
        )}
        {resolved && <TaskSolution text={slide.solution} />}
        <ScrollAnchor trigger={state} />
      </div>
    </LessonLayout>
  );
}
