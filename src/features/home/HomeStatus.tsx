'use client';

import Link from 'next/link';
import { useReadiness } from '@/features/progress/lib/use-readiness';
import BeltStrip from '@/features/progress/BeltStrip';
import type { StreakStatus } from '@/features/home/lib/user-state';

const mono = 'font-[family-name:var(--font-is-mono)]';
const sans = 'font-[family-name:var(--font-is-sans)]';

interface Props {
  streakDays: number;
  streakStatus: StreakStatus;
  daysUntilInterview: number | null;
  signedIn: boolean;
}

function streakText(days: number, status: StreakStatus): string {
  if (status === 'none' || status === 'broken' || days === 0) return 'Startet mit deiner nächsten Lektion';
  const unit = days === 1 ? 'Tag' : 'Tage';
  return status === 'at_risk' ? `${days} ${unit} · heute noch offen` : `${days} ${unit}`;
}

function Row({ label, value, href }: { label: string; value: React.ReactNode; href?: string }) {
  const content = (
    <>
      <dt className={`${sans} text-sm text-is-text-muted`}>{label}</dt>
      <dd className={`${sans} text-sm text-is-text-primary text-right flex items-center justify-end gap-2`}>{value}</dd>
    </>
  );
  const cls = 'grid grid-cols-[auto_1fr] gap-4 items-center py-3 min-h-[44px] border-b border-is-bg-border';
  return href ? (
    <Link href={href} className={`${cls} hover:bg-is-bg-secondary transition-colors`}>
      {content}
    </Link>
  ) : (
    <div className={cls}>{content}</div>
  );
}

/** Quiet status lines under the task: belt, streak, interview. No boxes. */
export default function HomeStatus({ streakDays, streakStatus, daysUntilInterview, signedIn }: Props) {
  const readiness = useReadiness();

  return (
    <dl className="flex flex-col border-t border-is-bg-border">
      {readiness.status === 'ready' && (
        <Row
          label="Gürtel"
          href="/stats"
          value={
            <>
              <BeltStrip belt={readiness.belt.belt} className="w-8" />
              {readiness.belt.promoted ? `Neu: ${readiness.belt.belt.name}` : readiness.belt.belt.name}
              <span className={`${mono} text-xs text-is-text-muted tabular-nums`}>
                {readiness.readiness.overall} / 100
              </span>
            </>
          }
        />
      )}
      <Row label="Serie" value={streakText(streakDays, streakStatus)} />
      <Row
        label="Interview"
        href="/profile"
        value={
          daysUntilInterview === null
            ? 'Datum eintragen'
            : daysUntilInterview > 0
              ? `in ${daysUntilInterview} ${daysUntilInterview === 1 ? 'Tag' : 'Tagen'}`
              : 'heute oder vorbei'
        }
      />
      {!signedIn && (
        <Row label="Fortschritt" href="/auth/gate?next=%2Fhome" value="Sichern, ohne Passwort" />
      )}
    </dl>
  );
}
