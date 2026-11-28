'use client';

import Link from 'next/link';
import { useReadiness } from '@/lib/readiness/use-readiness';
import BeltStrip from '@/components/stats/BeltStrip';

/** One-line readiness summary on /home that leads to the full mirror on /stats. */
export default function ReadinessTeaser() {
  const state = useReadiness();
  if (state.status !== 'ready') return null;
  const { overall, focus } = state.readiness;
  const { belt, promoted } = state.belt;

  return (
    <Link
      href="/stats"
      className="group flex items-center justify-between gap-4 rounded-xl border border-is-bg-border bg-is-bg-secondary px-5 py-4 min-h-[44px] hover:border-is-gold transition-colors"
    >
      <div className="flex flex-col gap-1 min-w-0">
        <span className="font-[family-name:var(--font-is-mono)] text-xs uppercase tracking-wider text-is-gold">
          Interview-Readiness
        </span>
        <span className="flex items-center gap-2 font-[family-name:var(--font-is-sans)] text-xs text-is-text-primary">
          <BeltStrip belt={belt} className="w-8" />
          {promoted ? `Neu: ${belt.name}` : belt.name}
        </span>
        {focus && (
          <span className="font-[family-name:var(--font-is-sans)] text-sm text-is-text-secondary truncate">
            {focus.action === 'review' ? 'Noch nicht sicher: ' : 'Als Nächstes: '}
            {focus.topic.label}
          </span>
        )}
      </div>
      <span className="font-[family-name:var(--font-is-serif)] text-3xl text-is-text-primary shrink-0">
        {overall}
        <span className="font-[family-name:var(--font-is-mono)] text-xs text-is-text-muted"> /100</span>
      </span>
    </Link>
  );
}
