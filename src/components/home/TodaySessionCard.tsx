'use client';

import { useRouter } from 'next/navigation';

export default function TodaySessionCard() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.push('/session')}
      className="group w-full bg-is-bg-secondary border border-is-accent rounded-xl p-6 text-left transition-all duration-200 hover:shadow-[0_0_18px_rgba(255,107,0,0.18)] cursor-pointer"
    >
      <span className="font-[family-name:var(--font-is-mono)] text-xs text-is-accent uppercase tracking-wider">
        Deine heutige Session
      </span>
      <h2 className="font-[family-name:var(--font-is-serif)] text-2xl sm:text-3xl text-is-text-primary mt-2 leading-tight">
        Wiederholung + neuer Stoff, gemischt für dich.
      </h2>
      <p className="font-[family-name:var(--font-is-sans)] text-sm text-is-text-secondary mt-1">
        Eine klar abgeschlossene Einheit für heute.
      </p>
      <div className="mt-5 flex items-center justify-center bg-is-accent text-is-bg-primary font-semibold py-4 rounded-lg font-[family-name:var(--font-is-sans)] transition-colors group-hover:bg-is-accent-hover">
        Session starten
      </div>
    </button>
  );
}
