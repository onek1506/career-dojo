'use client';

import { useState } from 'react';
import LessonLayout from '../../LessonLayout';
import { playClickSound } from '@/lib/sounds';
import { rich } from '../rich';
import type { QuizResult, SpotErrorSlide as SpotErrorSlideData } from '../types';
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
  slide: SpotErrorSlideData;
  currentStep: number;
  totalSteps: number;
  onBack: () => void;
  onNext: () => void;
  onAnswer: (key: string, result: QuizResult) => void;
  quizIndex: number;
  quizTotal: number;
}

const GENERIC = 'Dieser Satz stimmt. Lies die anderen noch einmal genau.';

/** A candidate's answer, sentence by sentence. One is wrong: find it. */
export default function SpotErrorSlide({ slide, currentStep, totalSteps, onBack, onNext, onAnswer, quizIndex, quizTotal }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState<number | null>(null);
  const { state, firstTry, submit, resolved } = useTaskAttempts(slide.id, slide.baseXp ?? 10, onAnswer);

  const check = () => {
    if (selected === null) return;
    setSubmitted(selected);
    submit(selected === slide.errorIndex);
  };

  const footer = resolved ? (
    <TaskCta label="Weiter" onClick={onNext} />
  ) : (
    <TaskCta label="Antwort prüfen" disabled={selected === null || selected === submitted} onClick={check} />
  );

  return (
    <LessonLayout currentStep={currentStep} totalSteps={totalSteps} onBack={onBack} footer={footer}>
      <div className="flex flex-col gap-5">
        <TaskHeader quizIndex={quizIndex} quizTotal={quizTotal} kind="Fehler finden" />
        <TaskPrompt>{slide.prompt}</TaskPrompt>

        <div className="flex flex-col gap-1 border-l border-is-bg-border pl-3" role="group" aria-label="Antwort des Kandidaten">
          {slide.sentences.map((sentence, i) => {
            const isError = i === slide.errorIndex;
            let tone = 'text-is-text-primary';
            if (resolved && isError) tone = 'text-is-error';
            else if (state === 'wrong-1' && i === submitted) tone = 'text-is-text-muted line-through decoration-is-text-muted';
            else if (resolved) tone = 'text-is-text-secondary';
            const isSelected = selected === i && !resolved;
            return (
              <button
                key={i}
                type="button"
                disabled={resolved}
                onClick={() => {
                  playClickSound();
                  setSelected(i);
                }}
                className={`${sans} text-left text-base leading-relaxed rounded-md px-2 py-2 min-h-[44px] transition-colors ${tone} ${
                  isSelected ? 'bg-is-bg-tertiary outline outline-1 outline-is-text-primary' : 'hover:bg-is-bg-secondary'
                }`}
              >
                <span className={`${mono} text-xs text-is-text-muted mr-2`}>{i + 1}</span>
                {rich(sentence)}
              </button>
            );
          })}
        </div>

        <TaskResultLine state={state} firstTry={firstTry} />
        {state === 'wrong-1' && submitted !== null && (
          <TaskFeedback>{rich(slide.feedback?.[submitted] ?? GENERIC)}</TaskFeedback>
        )}
        {resolved && slide.feedback?.[slide.errorIndex] && (
          <TaskFeedback>{rich(slide.feedback[slide.errorIndex])}</TaskFeedback>
        )}
        {resolved && <TaskSolution text={slide.solution} />}
        <ScrollAnchor trigger={state} />
      </div>
    </LessonLayout>
  );
}
