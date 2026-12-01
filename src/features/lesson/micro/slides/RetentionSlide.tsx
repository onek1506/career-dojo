'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import LessonLayout from '../../LessonLayout';
import MarcusNote from '../../MarcusNote';
import { playClickSound, playCompleteSound } from '@/lib/sounds';
import { useAuth } from '@/lib/supabase/AuthProvider';
import { getProfile, saveProfile } from '@/features/onboarding/lib/profile';
import { INTERVAL_STAGE_DAYS, toMasteryCategory } from '@/lib/mastery/config';
import { rich } from '../rich';
import ShareQuestion from './ShareQuestion';
import FeedbackPrompt from '@/features/feedback/FeedbackPrompt';
import type { MicroRetentionResults, RetentionSlide as RetentionSlideData } from '../types';

interface Props {
  slide: RetentionSlideData;
  currentStep: number;
  totalSteps: number;
  onBack: () => void;
  onNext: () => void;
  results?: MicroRetentionResults;
  /** A question of this lesson that can be shared as a challenge link. */
  shareQuestionId?: string | null;
}

const mono = 'font-[family-name:var(--font-is-mono)]';
const serif = 'font-[family-name:var(--font-is-serif)]';
const sans = 'font-[family-name:var(--font-is-sans)]';

function daysUntil(isoDate: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(`${isoDate}T00:00:00`);
  return Math.round((target.getTime() - today.getTime()) / 86_400_000);
}

/**
 * Lesson end. Peak-end: what you can now, when it comes back, one clear next
 * step. No XP, no score circle; the interview date is asked here once, after
 * the first success, because it turns practice into a plan.
 */
export default function RetentionSlide({
  slide,
  currentStep,
  totalSteps,
  onBack,
  onNext,
  results,
  shareQuestionId,
}: Props) {
  const router = useRouter();
  const { user } = useAuth();

  const [profile] = useState(() => getProfile());
  const returnDays = INTERVAL_STAGE_DAYS[toMasteryCategory(profile.entryCategory)][1];
  const [interviewDate, setInterviewDate] = useState<string | null>(profile.interviewDate);
  const [draftDate, setDraftDate] = useState('');
  const [dateDismissed, setDateDismissed] = useState(false);

  const correctCount = results?.correctCount ?? 0;
  const firstTryCount = results?.firstTryCount ?? correctCount;
  const totalCount = results?.totalCount ?? 0;
  const minutes = Math.round((results?.elapsedSeconds ?? 0) / 60);
  const elapsed = minutes < 1 ? 'unter einer Minute' : minutes === 1 ? '1 Minute' : `${minutes} Minuten`;

  useEffect(() => {
    playCompleteSound();
  }, []);

  const handleStartNext = () => {
    playClickSound();
    onNext();
  };

  const handleStop = () => {
    playClickSound();
    router.push('/home');
  };

  const saveDate = () => {
    if (!draftDate) return;
    saveProfile({ interviewDate: draftDate });
    setInterviewDate(draftDate);
  };

  const showDateAsk = !profile.interviewDate && !dateDismissed;
  const remaining = interviewDate ? daysUntil(interviewDate) : null;

  const footer = (
    <button
      type="button"
      onClick={handleStartNext}
      className={`${sans} w-full min-h-[44px] py-3 sm:py-4 rounded-lg font-semibold bg-is-accent text-is-bg-primary hover:bg-is-accent-hover transition-colors`}
    >
      {slide.next ? `Weiter: ${slide.next.title}` : 'Zurück zum Kurs'}
    </button>
  );

  return (
    <LessonLayout currentStep={currentStep} totalSteps={totalSteps} onBack={onBack} footer={footer}>
      <div className="flex flex-col gap-8">
        <section className="flex flex-col gap-3">
          <h2 className={`${serif} text-3xl sm:text-4xl text-is-text-primary leading-tight`}>{slide.doneLabel}</h2>
          {totalCount > 0 && (
            <p className={`${mono} text-sm text-is-text-secondary tabular-nums`}>
              {correctCount} von {totalCount} gelöst{firstTryCount < correctCount ? `, ${firstTryCount} davon im ersten Versuch` : ""}, {elapsed}
            </p>
          )}
          <p className={`${sans} text-sm text-is-text-secondary`}>
            {user
              ? `Das Thema kommt in ${returnDays} Tagen wieder, kurz bevor du es vergessen würdest.`
              : `Mit Konto kommt das Thema in ${returnDays} Tagen wieder, kurz bevor du es vergessen würdest.`}
          </p>
        </section>

        <MarcusNote body={rich(slide.marcus.body)} />

        {showDateAsk && (
          <section className="flex flex-col gap-3 border-t border-is-bg-border pt-6">
            {interviewDate && remaining !== null ? (
              <p className={`${sans} text-base text-is-text-primary`}>
                {remaining > 0
                  ? `Notiert. Noch ${remaining} Tage bis zum Interview.`
                  : 'Notiert. Viel Erfolg im Interview.'}
              </p>
            ) : (
              <>
                <label htmlFor="interview-date" className={`${sans} text-base text-is-text-primary`}>
                  Wann ist dein Interview?
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    id="interview-date"
                    type="date"
                    value={draftDate}
                    onChange={(e) => setDraftDate(e.target.value)}
                    className={`${mono} min-h-[44px] rounded-lg border border-is-bg-border bg-is-bg-secondary px-3 text-is-text-primary [color-scheme:dark]`}
                  />
                  <button
                    type="button"
                    onClick={saveDate}
                    disabled={!draftDate}
                    className={`${sans} min-h-[44px] px-4 rounded-lg border border-is-text-muted text-sm text-is-text-primary disabled:opacity-40`}
                  >
                    Speichern
                  </button>
                  <button
                    type="button"
                    onClick={() => setDateDismissed(true)}
                    className={`${sans} min-h-[44px] text-sm text-is-text-muted underline underline-offset-4`}
                  >
                    Noch offen
                  </button>
                </div>
              </>
            )}
          </section>
        )}

        {shareQuestionId && <ShareQuestion questionId={shareQuestionId} />}

        <FeedbackPrompt wentWell={!!results && results.correctCount * 2 >= results.totalCount} />

        <button
          type="button"
          onClick={handleStop}
          className={`${sans} self-start min-h-[44px] text-sm text-is-text-muted underline underline-offset-4 hover:text-is-text-primary`}
        >
          Für heute aufhören
        </button>
      </div>
    </LessonLayout>
  );
}
