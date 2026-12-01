'use client';

import Link from 'next/link';
import { useReadiness } from '@/features/progress/lib/use-readiness';
import { READINESS_FORMULA, type ReadinessState as TopicState } from '@/features/progress/lib/readiness';
import BeltStrip from './BeltStrip';
import ShareProgressButton from './ShareProgressButton';

const mono = 'font-[family-name:var(--font-is-mono)]';
const serif = 'font-[family-name:var(--font-is-serif)]';
const sans = 'font-[family-name:var(--font-is-sans)]';

const STATE_STYLE: Record<TopicState, { text: string; bar: string }> = {
  offen: { text: 'text-is-text-muted', bar: 'bg-is-text-muted' },
  'im Aufbau': { text: 'text-is-accent', bar: 'bg-is-accent' },
  sicher: { text: 'text-is-success', bar: 'bg-is-success' },
};

function verdict(overall: number): string {
  if (overall >= 75) return 'Du bist gut vorbereitet. Jetzt geht es ums Halten.';
  if (overall >= 34) return 'Das Fundament steht. Ein paar Themen brauchen noch Arbeit.';
  if (overall > 0) return 'Der Anfang ist gemacht. Jede Lektion zählt hier sichtbar mit.';
  return 'Noch nichts gemessen. Nach deiner ersten Lektion siehst du hier deinen Stand.';
}

export default function ReadinessMirror() {
  const state = useReadiness();
  if (state.status !== 'ready') return null;
  const { readiness, belt, signedIn, daysUntilInterview } = state;
  const focus = readiness.focus;
  const shareText = `Ich trainiere bei Career Dojo für Finance-Interviews: ${belt.belt.name}, Interview-Readiness ${readiness.overall} von 100.`;

  return (
    <section className="bg-is-bg-secondary border border-is-bg-border rounded-xl p-6 flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className={`${mono} text-xs uppercase tracking-wider text-is-gold`}>Interview-Readiness</span>
        <div className="flex items-baseline gap-3">
          <span className={`${serif} text-5xl leading-none`}>{readiness.overall}</span>
          <span className={`${mono} text-sm text-is-text-muted`}>von 100</span>
        </div>
        <p className={`${sans} text-sm text-is-text-secondary`}>{verdict(readiness.overall)}</p>
        <div className="flex items-center gap-3 pt-2">
          <BeltStrip belt={belt.belt} />
          <span className={`${sans} text-sm font-semibold`}>{belt.belt.name}</span>
          {belt.promoted && (
            <span className={`${mono} text-[11px] uppercase tracking-wider text-is-gold`}>Neu erreicht</span>
          )}
        </div>
        {belt.next && (
          <p className={`${mono} text-xs text-is-text-muted`}>
            {belt.next.name} ab {belt.next.minScore} Punkten. Einmal erreicht, bleibt ein Gürtel deiner.
          </p>
        )}
        {daysUntilInterview !== null && (
          <p className={`${mono} text-xs text-is-text-muted`}>
            Noch {daysUntilInterview} {daysUntilInterview === 1 ? 'Tag' : 'Tage'} bis zu deinem Interview.
          </p>
        )}
      </div>

      {focus && (
        <div className="rounded-lg border border-is-bg-border bg-is-bg-primary p-4 flex flex-col gap-3">
          <span className={`${mono} text-xs uppercase tracking-wider text-is-text-muted`}>
            {focus.action === 'review' ? 'Noch nicht sicher' : 'Als Nächstes'}
          </span>
          <p className={`${sans} text-base font-semibold`}>{focus.topic.label}</p>
          <Link
            href={focus.action === 'review' ? '/session' : `/lesson/${focus.topic.nextLessonId}`}
            className={`${sans} self-start rounded-lg px-4 min-h-[44px] flex items-center text-sm font-semibold bg-is-accent text-is-bg-primary hover:bg-is-accent-hover transition-colors`}
          >
            {focus.action === 'review' ? 'Jetzt wiederholen' : 'Weiter im Kurs'}
          </Link>
        </div>
      )}

      <ul className="flex flex-col gap-4">
        {readiness.topics.map((t) => (
          <li key={t.tag} className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-3">
              <span className={`${sans} text-sm text-is-text-primary`}>{t.label}</span>
              <span className={`${mono} text-xs ${STATE_STYLE[t.state].text} shrink-0`}>{t.state}</span>
            </div>
            <div className="h-1.5 rounded-full bg-is-bg-tertiary overflow-hidden" aria-hidden>
              <div className={`h-full ${STATE_STYLE[t.state].bar}`} style={{ width: `${t.score}%` }} />
            </div>
            <span className={`${mono} text-[11px] text-is-text-muted`}>
              {t.lessonsDone} von {t.lessonsTotal} Lektionen · {t.score} von 100
            </span>
          </li>
        ))}
      </ul>

      {readiness.overall > 0 && <ShareProgressButton text={shareText} />}

      <p className={`${sans} text-xs text-is-text-muted leading-relaxed`}>
        {READINESS_FORMULA}
        {!signedIn && ' Mit Konto wird der Wert genauer, weil auch deine Wiederholungen zählen.'}
      </p>
    </section>
  );
}
