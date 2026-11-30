'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { recordWeakAreaAnswer } from '@/lib/weak-areas';
import { useAuth } from '@/lib/supabase/AuthProvider';
import { shouldShowSignupGate, markSignupGateSeen } from '@/lib/auth-gate';
import { getProfile } from '@/lib/onboarding/profile';
import { toMasteryCategory, RECALL_HARDNESS } from '@/lib/mastery/config';
import { recordConceptAttempt } from '@/lib/mastery/engine';
import type { SelfRating } from './slides/RecallSlide';
import LessonSidePanel from '../LessonSidePanel';
import { LessonSidePanelProvider } from '../LessonSidePanelContext';
import MicroSlideView from './MicroSlideView';
import { microTotalXp, microAccuracy, calculateQuizXp } from './xp';
import { takeHandoff } from '@/lib/lesson/handoff';
import type {
  MicroLessonData,
  MicroRetentionResults,
  MicroSlide,
  MiniCheckSlide,
  NumberSlide,
  QuizResult,
} from './types';

/** Slides with a right/wrong answer that count towards the lesson score. */
function isGraded(slide: MicroSlide): slide is MiniCheckSlide | NumberSlide {
  return slide.kind === 'minicheck' || slide.kind === 'number';
}

function slideLabel(slide: MicroSlide, index: number): string {
  const n = String(index + 1).padStart(2, '0');
  switch (slide.kind) {
    case 'hook':
      return `${n} Briefing`;
    case 'minicheck':
    case 'number':
      return `${n} Mini-Check`;
    case 'recall':
      return `${n} Wiederholung`;
    case 'summary':
      return `${n} Zusammenfassung`;
    case 'retention':
      return `${n} Abschluss`;
    default:
      return `${n} Konzept`;
  }
}

export default function MicroLesson({ data }: { data: MicroLessonData }) {
  const router = useRouter();
  const { progress, completeLesson } = useStore();
  const { user, loading: authLoading } = useAuth();
  const [category] = useState(() => toMasteryCategory(getProfile().entryCategory));
  const recallHardness = RECALL_HARDNESS[category];

  const [currentStep, setCurrentStep] = useState(0);
  const [quizResults, setQuizResults] = useState<Record<string, QuizResult | null>>(() => {
    const init: Record<string, QuizResult | null> = {};
    data.slides.forEach((s) => {
      if (isGraded(s)) init[s.id] = null;
    });
    return init;
  });
  const [startTime] = useState<number>(() => Date.now());
  const [finalElapsed, setFinalElapsed] = useState<number | null>(null);
  const [completionFinalized, setCompletionFinalized] = useState(false);

  const quizOrder = useMemo(
    () => data.slides.flatMap((s) => (isGraded(s) ? [s.id] : [])),
    [data],
  );
  const slideLabels = useMemo(() => data.slides.map((s, i) => slideLabel(s, i)), [data]);

  const totalSteps = data.slides.length;
  const slide = data.slides[currentStep];
  const isLast = currentStep === totalSteps - 1;

  const totalXp = useMemo(() => microTotalXp(quizResults), [quizResults]);
  const accuracy = useMemo(() => microAccuracy(quizResults), [quizResults]);
  const correctCount = Object.values(quizResults).filter((r) => r?.correct).length;

  const results: MicroRetentionResults | undefined =
    isLast && finalElapsed !== null
      ? {
          totalXp,
          accuracy,
          elapsedSeconds: finalElapsed,
          correctCount,
          totalCount: quizOrder.length,
        }
      : undefined;

  // Consecutive first-try-correct streak leading into the current mini-check.
  const priorStreak = useMemo(() => {
    if (!isGraded(slide)) return 0;
    const idx = quizOrder.indexOf(slide.id);
    let run = 0;
    for (let i = 0; i < idx; i++) {
      const r = quizResults[quizOrder[i]];
      if (r?.correct && r.attempts === 1) run += 1;
      else run = 0;
    }
    return run;
  }, [slide, quizOrder, quizResults]);

  const quizIndex = isGraded(slide) ? quizOrder.indexOf(slide.id) + 1 : 0;

  const handleAnswer = (key: string, result: QuizResult) => {
    if (data.topicTag) recordWeakAreaAnswer(data.topicTag, result.correct);
    if (user) {
      const answeredSlide = data.slides.find((s) => isGraded(s) && s.id === key);
      const conceptTag =
        (answeredSlide && isGraded(answeredSlide) ? answeredSlide.conceptTag : undefined) ?? data.topicTag;
      if (conceptTag) {
        void recordConceptAttempt({
          userId: user.id,
          conceptTag,
          questionId: key,
          lessonId: data.id,
          outcome: result.correct ? 'correct' : 'wrong',
          category,
        });
      }
    }
    setQuizResults((prev) => ({ ...prev, [key]: result }));
  };

  // Landing-page handoff: the first question was already answered on "/",
  // so record that answer and continue on slide 2. Rendering waits one
  // frame for this check to avoid flashing the already-answered question.
  const [handoffChecked, setHandoffChecked] = useState(false);
  useEffect(() => {
    const handoff = takeHandoff(data.id);
    const first = data.slides[0];
    if (handoff && isGraded(first) && first.id === handoff.slideId) {
      const attempts: 1 | 2 = handoff.correct ? 1 : 2;
      handleAnswer(first.id, {
        correct: handoff.correct,
        attempts,
        ...calculateQuizXp(handoff.correct, attempts, first.baseXp ?? 10),
      });
      setCurrentStep(1);
    }
    setHandoffChecked(true);
    // Runs once per lesson; handleAnswer only reads stable lesson data here.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.id]);

  const handleRecall =(slideId: string, conceptTag: string | undefined, rating: SelfRating) => {
    if (!user) return;
    const resolvedTag = conceptTag ?? data.topicTag;
    if (!resolvedTag) return;
    void recordConceptAttempt({
      userId: user.id,
      conceptTag: resolvedTag,
      questionId: slideId,
      lessonId: data.id,
      outcome: rating === 'knew' ? 'correct' : rating === 'partial' ? 'partial' : 'wrong',
      category,
      selfRating: rating,
    });
  };

  const goNext = () => {
    if (currentStep >= totalSteps - 1) {
      if (!authLoading && shouldShowSignupGate(data.id, progress.completedLessons, !!user)) {
        markSignupGateSeen();
        router.push(`/auth/gate?reason=gate&next=${encodeURIComponent(data.nextPath)}`);
      } else {
        router.push(data.nextPath);
      }
      return;
    }
    // Speed-run diagnosis (K3+): a first-try-correct answer on a diagnostic
    // minicheck jumps past the refresher straight to its skip target.
    let nextStep = currentStep + 1;
    if (slide.kind === 'minicheck' && slide.skipIfCorrectToIndex !== undefined) {
      const result = quizResults[slide.id];
      if (result?.correct && result.attempts === 1) {
        nextStep = Math.min(slide.skipIfCorrectToIndex, totalSteps - 1);
      }
    }
    const enteringRetention = nextStep === totalSteps - 1;
    if (enteringRetention && !completionFinalized) {
      setFinalElapsed(Math.floor((Date.now() - startTime) / 1000));
      completeLesson(data.id, microTotalXp(quizResults));
      setCompletionFinalized(true);
    }
    setCurrentStep(nextStep);
  };

  const goBack = () => {
    if (isLast) {
      router.push('/course');
      return;
    }
    if (currentStep === 0) {
      router.back();
      return;
    }
    setCurrentStep((s) => s - 1);
  };

  const sidePanel = (
    <LessonSidePanel
      moduleLabel={data.module}
      lessonTitle={data.titleDe}
      slideLabels={slideLabels}
      currentStep={currentStep + 1}
      totalSteps={totalSteps}
    />
  );

  if (!handoffChecked) return null;

  return (
    <LessonSidePanelProvider value={sidePanel}>
      <MicroSlideView
        key={currentStep}
        slide={slide}
        currentStep={currentStep + 1}
        totalSteps={totalSteps}
        onBack={goBack}
        onNext={goNext}
        onAnswer={handleAnswer}
        priorStreak={priorStreak}
        quizIndex={quizIndex}
        quizTotal={quizOrder.length}
        results={results}
        recallHardness={recallHardness}
        onRecall={handleRecall}
      />
    </LessonSidePanelProvider>
  );
}
