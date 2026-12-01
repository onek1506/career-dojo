'use client';

import HookSlide from './slides/HookSlide';
import ConceptSlide from './slides/ConceptSlide';
import MiniCheckSlide from './slides/MiniCheckSlide';
import NumberSlide from './slides/NumberSlide';
import OrderSlide from './slides/OrderSlide';
import SpotErrorSlide from './slides/SpotErrorSlide';
import EstimateSlide from './slides/EstimateSlide';
import StatementsSlide from './slides/StatementsSlide';
import RecallSlideComponent, { type SelfRating } from './slides/RecallSlide';
import SummarySlide from './slides/SummarySlide';
import RetentionSlide from './slides/RetentionSlide';
import type { MicroRetentionResults, MicroSlide, QuizResult } from './types';
import type { RecallHardness } from '@/lib/mastery/config';

export interface MicroSlideViewProps {
  slide: MicroSlide;
  currentStep: number;
  totalSteps: number;
  onBack: () => void;
  onNext: () => void;
  onAnswer: (key: string, result: QuizResult) => void;
  priorStreak: number;
  quizIndex: number;
  quizTotal: number;
  results?: MicroRetentionResults;
  recallHardness?: RecallHardness;
  onRecall?: (slideId: string, conceptTag: string | undefined, rating: SelfRating) => void;
  shareQuestionId?: string | null;
}

export default function MicroSlideView({
  slide,
  currentStep,
  totalSteps,
  onBack,
  onNext,
  onAnswer,
  priorStreak,
  quizIndex,
  quizTotal,
  results,
  recallHardness,
  onRecall,
  shareQuestionId,
}: MicroSlideViewProps) {
  const nav = { currentStep, totalSteps, onBack, onNext };

  switch (slide.kind) {
    case 'hook':
      return <HookSlide slide={slide} {...nav} />;
    case 'concept':
      return <ConceptSlide slide={slide} {...nav} />;
    case 'minicheck':
      return (
        <MiniCheckSlide
          slide={slide}
          {...nav}
          onAnswer={onAnswer}
          priorStreak={priorStreak}
          quizIndex={quizIndex}
          quizTotal={quizTotal}
        />
      );
    case 'number':
      return (
        <NumberSlide slide={slide} {...nav} onAnswer={onAnswer} quizIndex={quizIndex} quizTotal={quizTotal} />
      );
    case 'order':
      return <OrderSlide slide={slide} {...nav} onAnswer={onAnswer} quizIndex={quizIndex} quizTotal={quizTotal} />;
    case 'spot-error':
      return (
        <SpotErrorSlide slide={slide} {...nav} onAnswer={onAnswer} quizIndex={quizIndex} quizTotal={quizTotal} />
      );
    case 'estimate':
      return (
        <EstimateSlide slide={slide} {...nav} onAnswer={onAnswer} quizIndex={quizIndex} quizTotal={quizTotal} />
      );
    case 'statements':
      return (
        <StatementsSlide slide={slide} {...nav} onAnswer={onAnswer} quizIndex={quizIndex} quizTotal={quizTotal} />
      );
    case 'recall':
      return (
        <RecallSlideComponent
          slide={slide}
          {...nav}
          hardness={recallHardness ?? 'free'}
          onRecall={(rating) => onRecall?.(slide.id, slide.conceptTag, rating)}
        />
      );
    case 'summary':
      return <SummarySlide slide={slide} {...nav} />;
    case 'retention':
      return <RetentionSlide slide={slide} {...nav} results={results} shareQuestionId={shareQuestionId} />;
  }
}
