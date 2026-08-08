'use client';

// ============================================================
// "Deine heutige Session" (Langzeit-Layer Etappe 2) — a bounded daily
// unit: due-concept recalls first, then the next new lesson in the
// user's category tree. Replaces the Etappe-1 /dev/mastery-test
// harness as the real, designed surface for the spaced-repetition
// motor. The linear course tree (/course) stays fully reachable —
// this is an offer, not a gate.
// ============================================================

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/supabase/AuthProvider';
import { useStore } from '@/lib/store';
import { getProfile } from '@/lib/onboarding/profile';
import { toMasteryCategory, RECALL_HARDNESS } from '@/lib/mastery/config';
import { recordConceptAttempt } from '@/lib/mastery/engine';
import { getRecallContent } from '@/lib/mastery/recall-bank';
import { buildTodaySession, getNextLessonId, type TodaySession } from '@/lib/mastery/session';
import RecallSlideComponent, { type SelfRating } from '@/components/lesson/micro/slides/RecallSlide';

const XP_PER_RECALL = 8;

type Phase = 'loading' | 'k4-blocked' | 'intro' | 'recall' | 'done-empty';

export default function TodaySessionPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { progress, loaded: storeLoaded, completeSession } = useStore();

  const [phase, setPhase] = useState<Phase>('loading');
  const [session, setSession] = useState<TodaySession | null>(null);
  const [recallIndex, setRecallIndex] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);

  const category = toMasteryCategory(getProfile().entryCategory);
  const hardness = RECALL_HARDNESS[category];

  useEffect(() => {
    if (authLoading || !storeLoaded) return;
    if (getProfile().entryCategory === 'k4') {
      setPhase('k4-blocked');
      return;
    }
    let cancelled = false;
    (async () => {
      // Recalls need cloud due-history (logged-out users have none yet),
      // but the next lesson is a pure local computation either way.
      const result = user
        ? await buildTodaySession(user.id, category, progress.completedLessons)
        : { recallConcepts: [], nextLessonId: getNextLessonId(category, progress.completedLessons) };
      if (!cancelled) {
        setSession(result);
        setPhase('intro');
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authLoading, storeLoaded, user]);

  const finishAndRoute = (finalXp: number) => {
    if (finalXp > 0) completeSession(finalXp);
    if (session?.nextLessonId) {
      router.push(`/lesson/${session.nextLessonId}`);
    } else {
      setPhase('done-empty');
    }
  };

  const handleRecall = (rating: SelfRating, conceptTag: string) => {
    if (user) {
      void recordConceptAttempt({
        userId: user.id,
        conceptTag,
        questionId: `session-recall-${conceptTag}-${Date.now()}`,
        lessonId: 'daily-session',
        outcome: rating === 'knew' ? 'correct' : rating === 'partial' ? 'partial' : 'wrong',
        category,
        selfRating: rating,
      });
    }
  };

  const advanceRecall = () => {
    const newXp = xpEarned + XP_PER_RECALL;
    setXpEarned(newXp);
    const nextIndex = recallIndex + 1;
    if (session && nextIndex < session.recallConcepts.length) {
      setRecallIndex(nextIndex);
    } else {
      finishAndRoute(newXp);
    }
  };

  if (phase === 'loading') return null;

  if (phase === 'k4-blocked') {
    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{ background: 'var(--is-bg-primary)', color: 'var(--is-text-primary)' }}>
        <div className="text-center flex flex-col gap-3 max-w-sm">
          <p className="font-[family-name:var(--font-is-serif)] text-xl">Noch nicht dein Moment.</p>
          <p className="font-[family-name:var(--font-is-sans)] text-sm text-is-text-secondary">
            Sessions gibt es, sobald du dich für eine Kategorie entschieden hast.
          </p>
          <Link href="/home" className="font-[family-name:var(--font-is-mono)] text-xs text-is-accent">
            Zurück
          </Link>
        </div>
      </div>
    );
  }

  if (phase === 'done-empty') {
    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{ background: 'var(--is-bg-primary)', color: 'var(--is-text-primary)' }}>
        <div className="text-center flex flex-col gap-4 max-w-sm">
          <p className="font-[family-name:var(--font-is-serif)] text-2xl">Session geschafft.</p>
          <p className="font-[family-name:var(--font-is-sans)] text-sm text-is-text-secondary">
            Kein neuer Stoff heute — du bist mit deinem Baum auf dem aktuellen Stand oder dran, ihn
            zu Ende zu bringen.
          </p>
          <div className="flex gap-3 justify-center">
            <Link href="/home" className="font-[family-name:var(--font-is-mono)] text-xs text-is-accent">
              Zu Home
            </Link>
            <Link href="/course" className="font-[family-name:var(--font-is-mono)] text-xs text-is-text-muted">
              Zum Kursbaum
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'intro' && session) {
    const dueCount = session.recallConcepts.length;
    return (
      <div className="min-h-screen flex items-center justify-center px-4 sm:px-6" style={{ background: 'var(--is-bg-primary)', color: 'var(--is-text-primary)' }}>
        <div className="w-full max-w-md flex flex-col gap-6 text-center">
          <span className="font-[family-name:var(--font-is-mono)] text-xs text-is-text-muted tracking-wider uppercase">
            Deine heutige Session
          </span>
          <h1 className="font-[family-name:var(--font-is-serif)] text-2xl sm:text-3xl leading-tight">
            {dueCount > 0 && session.nextLessonId
              ? `${dueCount} Wiederholung${dueCount === 1 ? '' : 'en'} + eine neue Lektion`
              : dueCount > 0
                ? `${dueCount} Wiederholung${dueCount === 1 ? '' : 'en'}`
                : session.nextLessonId
                  ? 'Eine neue Lektion'
                  : 'Nichts fällig — direkt zum Kursbaum'}
          </h1>
          <button
            type="button"
            onClick={() => {
              if (dueCount === 0) finishAndRoute(0);
              else setPhase('recall');
            }}
            className="w-full min-h-[44px] py-3 sm:py-4 rounded-lg font-semibold font-[family-name:var(--font-is-sans)] bg-is-accent text-is-bg-primary hover:bg-is-accent-hover transition-all duration-200"
          >
            Los geht's
          </button>
          <Link href="/course" className="font-[family-name:var(--font-is-mono)] text-xs text-is-text-muted hover:text-is-text-primary">
            Lieber direkt zum Kursbaum
          </Link>
        </div>
      </div>
    );
  }

  if (phase === 'recall' && session) {
    const current = session.recallConcepts[recallIndex];
    const content = getRecallContent(current.conceptTag);
    if (!content) {
      // Shouldn't happen — buildTodaySession already filters to tags with content.
      advanceRecall();
      return null;
    }
    return (
      <RecallSlideComponent
        slide={{ kind: 'recall', id: `session-${current.conceptTag}`, conceptTag: current.conceptTag, ...content }}
        currentStep={recallIndex + 1}
        totalSteps={session.recallConcepts.length}
        onBack={() => router.push('/home')}
        onNext={advanceRecall}
        hardness={hardness}
        onRecall={(rating) => handleRecall(rating, current.conceptTag)}
      />
    );
  }

  return null;
}
