'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getUserState } from '@/features/home/lib/user-state';
import { getNextLesson } from '@/features/home/lib/lesson-registry';
import { groupLessonsByModule, type ModuleGroup } from '@/features/course/lib/course-utils';
import BottomNav from '@/features/home/BottomNav';
import AppHeader from '@/features/home/AppHeader';
import ModuleSection from '@/features/course/ModuleSection';

/** The course as one line of stations; only the next lesson is highlighted. */
export default function CoursePage() {
  const router = useRouter();
  const [modules, setModules] = useState<ModuleGroup[] | null>(null);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [nextLessonId, setNextLessonId] = useState<string | null>(null);

  useEffect(() => {
    // Progress lives in localStorage, readable only after mount.
    const state = getUserState();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCompletedIds(state.completedLessons);
    setNextLessonId(getNextLesson(state.completedLessons, state.skillProfile)?.id ?? null);
    setModules(groupLessonsByModule(state.completedLessons, state.skillProfile));
  }, []);

  if (!modules) {
    return <div className="h-screen" style={{ background: 'var(--is-bg-primary)' }} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-is-bg-primary text-is-text-primary">
      <main className="flex-1 overflow-y-auto pb-24">
        <div className="max-w-xl mx-auto px-4 sm:px-6 pt-[max(1rem,env(safe-area-inset-top))]">
          <div className="mb-10 flex flex-col gap-8">
            <AppHeader />
            <h1 className="font-[family-name:var(--font-is-serif)] text-4xl text-is-text-primary">Kurs</h1>
          </div>
          <div className="flex flex-col gap-12">
            {modules.map((module) => (
              <ModuleSection
                key={module.moduleId}
                module={module}
                completedIds={completedIds}
                nextLessonId={nextLessonId}
                onLessonClick={(route) => router.push(route)}
              />
            ))}
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
