'use client';

import { useEffect, useState } from 'react';
import { getUserState, getDaysUntilInterview, getStreakStatus, type UserState } from '@/lib/home/user-state';
import { getNextLesson, getLessonById } from '@/lib/home/lesson-registry';
import { getMarcusDailyMessage } from '@/lib/home/marcus-messages';
import { getProfile } from '@/lib/onboarding/profile';
import { readResume, type LessonResume } from '@/lib/lesson/resume';
import { useAuth } from '@/lib/supabase/AuthProvider';
import BottomNav from '@/components/home/BottomNav';
import TodayTask from '@/components/home/TodayTask';
import HomeStatus from '@/components/home/HomeStatus';
import MarcusNote from '@/components/lesson/MarcusNote';

/**
 * Home = one task. Big: today's task and its button. Below, quiet: belt,
 * streak, interview date. Marcus only speaks when he has something specific.
 */
export default function HomePage() {
  const { user } = useAuth();
  const [state, setState] = useState<UserState | null>(null);
  const [resume, setResume] = useState<LessonResume | null>(null);

  useEffect(() => {
    // localStorage-backed state is only readable after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState(getUserState());
    setResume(readResume());
  }, []);

  if (!state) {
    return <div className="h-screen" style={{ background: 'var(--is-bg-primary)' }} />;
  }

  const entryCategory = getProfile().entryCategory;
  const useSession = entryCategory === 'k1' || entryCategory === 'k2' || entryCategory === 'k3';
  const nextLesson = getNextLesson(state.completedLessons, state.skillProfile) ?? null;
  const daysUntilInterview = getDaysUntilInterview(state.interviewDate);
  const streakStatus = getStreakStatus(state.lastActiveDate);
  const lastCompletedId = state.completedLessons[state.completedLessons.length - 1];

  const marcusMessage = getMarcusDailyMessage({
    streakStatus,
    streakDays: state.streakDays,
    daysUntilInterview,
    completedCount: state.completedLessons.length,
    lastLessonTitle: lastCompletedId ? getLessonById(lastCompletedId)?.title : undefined,
  });

  return (
    <div className="min-h-screen flex flex-col bg-is-bg-primary text-is-text-primary">
      <main className="flex-1 overflow-y-auto pb-24">
        <div className="max-w-xl mx-auto px-4 sm:px-6 pt-[max(3rem,env(safe-area-inset-top))] flex flex-col gap-10">
          <TodayTask resume={resume} useSession={useSession} nextLesson={nextLesson} />
          {marcusMessage && <MarcusNote body={marcusMessage} />}
          <HomeStatus
            streakDays={state.streakDays}
            streakStatus={streakStatus}
            daysUntilInterview={daysUntilInterview}
            signedIn={Boolean(user)}
          />
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
