'use client';

// ============================================================
// "What is today's session?" — one source for the /session page and
// the home card. Logged-in learners get due recalls from the cloud
// motor; logged-out learners only get the next lesson (no due history).
// Computed once per user/load, not on every progress change, so an
// in-flight session never reshuffles under the learner.
// ============================================================

import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/supabase/AuthProvider';
import { useStore } from '@/lib/store';
import { getProfile } from '@/features/onboarding/lib/profile';
import { toMasteryCategory } from './config';
import { buildTodaySession, getNextLessonId, type TodaySession } from './session';

export type TodaySessionState =
  | { status: 'loading' }
  | { status: 'unavailable' } // k4: orientation only, no lesson tree
  | { status: 'ready'; session: TodaySession; signedIn: boolean };

export function useTodaySession(): TodaySessionState {
  const { user, loading: authLoading } = useAuth();
  const { progress, loaded: storeLoaded } = useStore();
  const [state, setState] = useState<TodaySessionState>({ status: 'loading' });

  useEffect(() => {
    if (authLoading || !storeLoaded) return;
    let cancelled = false;
    (async () => {
      const profile = getProfile();
      if (profile.entryCategory === 'k4') {
        if (!cancelled) setState({ status: 'unavailable' });
        return;
      }
      const category = toMasteryCategory(profile.entryCategory);
      const session = user
        ? await buildTodaySession(user.id, category, progress.completedLessons)
        : { recallConcepts: [], nextLessonId: getNextLessonId(category, progress.completedLessons) };
      if (!cancelled) setState({ status: 'ready', session, signedIn: Boolean(user) });
    })();
    return () => {
      cancelled = true;
    };
    // Intentionally not re-run on progress changes (see header comment).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authLoading, storeLoaded, user]);

  return state;
}
