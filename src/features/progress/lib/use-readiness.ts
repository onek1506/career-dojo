'use client';

import { useEffect, useState } from 'react';
import { MICRO_LESSONS } from '@/features/lesson/micro/registry';
import { useAuth } from '@/lib/supabase/AuthProvider';
import { useStore } from '@/lib/store';
import { getProfile } from '@/features/onboarding/lib/profile';
import { getWeakAreas } from '@/lib/weak-areas';
import { getDaysUntilInterview } from '@/features/home/lib/user-state';
import { getMasteryStages } from '@/lib/mastery/engine';
import { computeReadiness, type Readiness } from './readiness';
import { BELTS, readHighestBelt, resolveBelt, writeHighestBelt, type BeltProgress } from './belts';

export type ReadinessState =
  | { status: 'loading' }
  | { status: 'unavailable' } // k4 or no category yet
  | {
      status: 'ready';
      readiness: Readiness;
      belt: BeltProgress;
      signedIn: boolean;
      daysUntilInterview: number | null;
    };

/** Readiness for the learner's own category tree, from local stats plus cloud mastery when signed in. */
export function useReadiness(): ReadinessState {
  const { user, loading: authLoading } = useAuth();
  const { progress, loaded } = useStore();
  const [state, setState] = useState<ReadinessState>({ status: 'loading' });

  useEffect(() => {
    if (authLoading || !loaded) return;
    let cancelled = false;
    (async () => {
      const profile = getProfile();
      const category = profile.entryCategory;
      if (category !== 'k1' && category !== 'k2' && category !== 'k3') {
        if (!cancelled) setState({ status: 'unavailable' });
        return;
      }
      const lessons = Object.values(MICRO_LESSONS)
        .filter((l) => l.id.startsWith(`${category}-`))
        .map((l) => ({ id: l.id, topicTag: l.topicTag }));
      const masteryStage = user ? await getMasteryStages(user.id) : undefined;
      const readiness = computeReadiness({
        lessons,
        completedLessons: progress.completedLessons,
        accuracy: getWeakAreas(),
        masteryStage,
      });
      const highest = readHighestBelt();
      const belt = resolveBelt(readiness.overall, highest);
      const reached = BELTS.indexOf(belt.belt);
      if (reached > highest) writeHighestBelt(reached);
      if (!cancelled) {
        setState({
          status: 'ready',
          readiness,
          belt,
          signedIn: Boolean(user),
          daysUntilInterview: getDaysUntilInterview(profile.interviewDate),
        });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [authLoading, loaded, user, progress.completedLessons]);

  return state;
}
