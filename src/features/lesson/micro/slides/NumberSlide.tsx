'use client';

import { useState } from 'react';
import LessonLayout from '../../LessonLayout';
import MarcusNote from '../../MarcusNote';
import { playClickSound, playCorrectSound, playWrongSound } from '@/lib/sounds';
import { calculateQuizXp } from '../xp';
import { rich } from '../rich';
import { ScrollAnchor } from './task-ui';
import { parseGermanNumber } from '@/features/lesson/lib/parse-number';
import type { NumberSlide as NumberSlideData, QuizResult } from '../types';

interface Props {
  slide: NumberSlideData;
  currentStep: number;
  totalSteps: number;
  onBack: () => void;
  onNext: () => void;
  onAnswer: (key: string, result: QuizResult) => void;
  quizIndex: number;
  quizTotal: number;
}

type State = 'idle' | 'wrong-1' | 'wrong-final' | 'correct';

const GENERIC_HINT = 'Noch nicht. Geh die Rechnung Schritt für Schritt durch.';

export default function NumberSlide({
  slide,
  currentStep,
  totalSteps,
  onBack,
  onNext,
  onAnswer,
  quizIndex,
  quizTotal,
}: Props) {
  const baseXp = slide.baseXp ?? 10;
  const tolerance = slide.tolerance ?? 0;
  const [input, setInput] = useState('');
  const [state, setState] = useState<State>('idle');
  const [hint, setHint] = useState<string | null>(null);
  const [firstTry, setFirstTry] = useState(true);

  const parsed = parseGermanNumber(input);
  const isResolved = state === 'correct' || state === 'wrong-final';

  const handleSubmit = () => {
    if (parsed === null) return;
    if (Math.abs(parsed - slide.answer) <= tolerance) {
      const attempts: 1 | 2 = state === 'wrong-1' ? 2 : 1;
      playCorrectSound();
      setState('correct');
      setHint(null);
      onAnswer(slide.id, { correct: true, attempts, ...calculateQuizXp(true, attempts, baseXp) });
      return;
    }
    playWrongSound();
    const known = slide.hints?.find((h) => Math.abs(h.value - parsed) <= tolerance);
    setHint(known?.text ?? GENERIC_HINT);
    setFirstTry(false);
    if (state === 'idle') {
      setState('wrong-1');
      setInput('');
    } else {
      setState('wrong-final');
      onAnswer(slide.id, { correct: false, attempts: 2, ...calculateQuizXp(false, 2, baseXp) });
    }
  };

  const handleNext = () => {
    playClickSound();
    onNext();
  };

  const ctaLabel = isResolved ? 'Weiter' : 'Antwort prüfen';
  const ctaDisabled = !isResolved && parsed === null;

  const footer = (
    <button
      type="button"
      onClick={isResolved ? handleNext : handleSubmit}
      disabled={ctaDisabled}
      className={[
        'w-full min-h-[44px] py-3 sm:py-4 rounded-lg font-semibold font-[family-name:var(--font-is-sans)] transition-all duration-200',
        ctaDisabled
          ? 'bg-is-bg-tertiary text-is-text-muted cursor-not-allowed'
          : 'bg-is-accent text-is-bg-primary hover:bg-is-accent-hover',
      ].join(' ')}
    >
      {ctaLabel}
    </button>
  );

  return (
    <LessonLayout currentStep={currentStep} totalSteps={totalSteps} onBack={onBack} footer={footer}>
      <div className="flex flex-col gap-5">
        <span className="font-[family-name:var(--font-is-mono)] text-xs text-is-text-muted tracking-wider uppercase">
          Frage {quizIndex} / {quizTotal} · Zahl eintippen
        </span>

        <h2 className="font-[family-name:var(--font-is-serif)] text-xl sm:text-3xl font-medium text-is-text-primary leading-tight">
          {rich(slide.prompt)}
        </h2>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!isResolved) handleSubmit();
          }}
          className="flex items-baseline gap-3 border-b border-is-text-muted focus-within:border-is-text-primary transition-colors duration-200"
        >
          <input
            type="text"
            inputMode="decimal"
            autoComplete="off"
            aria-label="Deine Antwort als Zahl"
            value={isResolved ? String(slide.answer.toLocaleString('de-DE')) : input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isResolved}
            placeholder="0"
            className="flex-1 min-w-0 bg-transparent py-3 font-[family-name:var(--font-is-mono)] text-3xl sm:text-4xl tabular-nums text-is-text-primary placeholder:text-is-text-muted outline-none disabled:opacity-80"
          />
          {slide.unit && (
            <span className="font-[family-name:var(--font-is-mono)] text-2xl text-is-text-muted">{slide.unit}</span>
          )}
        </form>

        {hint && (
          <p className="font-[family-name:var(--font-is-sans)] text-sm sm:text-base text-is-text-primary leading-relaxed border-l-2 border-is-text-muted pl-3">
            {rich(hint)}
          </p>
        )}

        {state !== 'idle' && (
          <span className="font-[family-name:var(--font-is-mono)] text-xs text-is-text-muted">
            {state === 'wrong-1' && 'Zweiter Versuch'}
            {state === 'correct' && (firstTry ? 'Richtig' : 'Richtig im zweiten Versuch')}
            {state === 'wrong-final' && `Lösung: ${slide.answer.toLocaleString('de-DE')}${slide.unit ? ` ${slide.unit}` : ''}`}
          </span>
        )}

        {isResolved && (
          <div className="bg-is-bg-secondary border border-is-bg-border rounded-md p-3">
            <p className="font-[family-name:var(--font-is-mono)] text-xs sm:text-sm text-is-text-secondary leading-relaxed">
              {slide.solution}
            </p>
          </div>
        )}

        {state === 'correct' && slide.marcusCorrect && <MarcusNote tone="gentle" body={rich(slide.marcusCorrect)} />}
        <ScrollAnchor trigger={state} />
      </div>
    </LessonLayout>
  );
}
