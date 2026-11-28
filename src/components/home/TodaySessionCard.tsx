'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTodaySession } from '@/lib/mastery/today-session';
import { describeTodaySession } from '@/lib/mastery/session-copy';

function subline(due: number, hasNew: boolean, signedIn: boolean): string {
  if (!signedIn) return 'Mit Konto holt die Session auch fällige Wiederholungen zurück.';
  if (due > 0) return 'Erst wiederholen, dann weiter im Stoff.';
  if (hasNew) return 'Nichts zu wiederholen. Weiter mit dem nächsten Schritt.';
  return 'Du bist auf dem aktuellen Stand.';
}

export default function TodaySessionCard() {
  const router = useRouter();
  const today = useTodaySession();
  if (today.status === 'unavailable') return null;

  const ready = today.status === 'ready';
  const due = ready ? today.session.recallConcepts.length : 0;
  const hasNew = ready ? Boolean(today.session.nextLessonId) : false;
  const nothingToDo = ready && due === 0 && !hasNew;

  return (
    <section className="w-full bg-is-bg-secondary border border-is-accent rounded-xl p-6 text-left">
      <span className="font-[family-name:var(--font-is-mono)] text-xs text-is-accent uppercase tracking-wider">
        Deine heutige Session
      </span>
      <h2 className="font-[family-name:var(--font-is-serif)] text-2xl sm:text-3xl text-is-text-primary mt-2 leading-tight min-h-[1.25em]">
        {ready ? describeTodaySession(due, hasNew) : 'Wird zusammengestellt …'}
      </h2>
      <p className="font-[family-name:var(--font-is-sans)] text-sm text-is-text-secondary mt-1 min-h-[1.25rem]">
        {ready ? subline(due, hasNew, today.signedIn) : ''}
      </p>
      <button
        type="button"
        disabled={!ready}
        onClick={() => router.push(nothingToDo ? '/course' : '/session')}
        className="mt-5 w-full flex items-center justify-center bg-is-accent text-is-bg-primary font-semibold py-4 rounded-lg font-[family-name:var(--font-is-sans)] transition-colors hover:bg-is-accent-hover disabled:opacity-60"
      >
        {nothingToDo ? 'Zum Kursbaum' : 'Session starten'}
      </button>
      {ready && !today.signedIn && (
        <Link
          href="/auth/gate?next=%2Fhome"
          className="mt-3 block text-center font-[family-name:var(--font-is-mono)] text-xs text-is-text-muted hover:text-is-text-primary min-h-[44px] leading-[44px]"
        >
          Konto anlegen, ohne Passwort
        </Link>
      )}
    </section>
  );
}
