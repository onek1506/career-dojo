'use client';

import { useEffect, useState } from 'react';
import { getUserState, type UserState } from '@/features/home/lib/user-state';
import BottomNav from '@/features/home/BottomNav';
import AppHeader from '@/features/home/AppHeader';
import ReadinessMirror from '@/features/progress/ReadinessMirror';

/**
 * Progress: the readiness mirror (belt, topics, next focus) is the one measure.
 * XP levels are gone; two quiet facts remain underneath.
 */
export default function StatsPage() {
  const [state, setState] = useState<UserState | null>(null);

  useEffect(() => {
    // localStorage-backed state is only readable after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState(getUserState());
  }, []);

  if (!state) {
    return <div className="h-screen" style={{ background: 'var(--is-bg-primary)' }} />;
  }

  const lessons = state.completedLessons.length;

  return (
    <div className="min-h-screen flex flex-col bg-is-bg-primary text-is-text-primary">
      <main className="flex-1 overflow-y-auto pb-24">
        <div className="max-w-xl mx-auto px-4 sm:px-6 pt-[max(1rem,env(safe-area-inset-top))] flex flex-col gap-10">
          <AppHeader />
          <h1 className="font-[family-name:var(--font-is-serif)] text-4xl text-is-text-primary">Fortschritt</h1>

          <ReadinessMirror />

          <dl className="flex flex-col border-t border-is-bg-border">
            <div className="grid grid-cols-[auto_1fr] gap-4 py-3 border-b border-is-bg-border">
              <dt className="font-[family-name:var(--font-is-sans)] text-sm text-is-text-muted">Lektionen</dt>
              <dd className="font-[family-name:var(--font-is-mono)] text-sm text-is-text-primary text-right tabular-nums">
                {lessons} abgeschlossen
              </dd>
            </div>
            <div className="grid grid-cols-[auto_1fr] gap-4 py-3 border-b border-is-bg-border">
              <dt className="font-[family-name:var(--font-is-sans)] text-sm text-is-text-muted">Serie</dt>
              <dd className="font-[family-name:var(--font-is-mono)] text-sm text-is-text-primary text-right tabular-nums">
                {state.streakDays} {state.streakDays === 1 ? 'Tag' : 'Tage'}
              </dd>
            </div>
          </dl>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
