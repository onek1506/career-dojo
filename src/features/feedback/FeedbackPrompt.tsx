'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { getSupabaseClient } from '@/lib/supabase/client';
import { readFeedbackState, shouldAskFeedback, writeFeedbackState } from './lib/schedule';

type Mood = 'clear' | 'okay' | 'stuck';

const MOODS: { value: Mood; label: string }[] = [
  { value: 'clear', label: 'Lief' },
  { value: 'okay', label: 'Ging so' },
  { value: 'stuck', label: 'Hat gehakt' },
];

// One concrete follow-up per answer instead of "How do you like the app?".
const FOLLOW_UP: Record<Mood, string> = {
  clear: 'Was hat dir am meisten gebracht?',
  okay: 'Was hat dich kurz stocken lassen?',
  stuck: 'Wo genau hat es gehakt? Ein Satz reicht.',
};

const sans = 'font-[family-name:var(--font-is-sans)]';
const mono = 'font-[family-name:var(--font-is-mono)]';

/**
 * Lesson-end feedback: one tap, then an optional sentence. Shown only after a
 * lesson that went well and at most every few days (see lib/schedule.ts).
 */
export default function FeedbackPrompt({ wentWell }: { wentWell: boolean }) {
  const pathname = usePathname();
  // Decided once on mount. Only rendered on the client-side lesson end, never
  // in server HTML, so reading localStorage here cannot cause a hydration gap.
  const [visible, setVisible] = useState(() => shouldAskFeedback(readFeedbackState(), wentWell));
  const [mood, setMood] = useState<Mood | null>(null);
  const [note, setNote] = useState('');
  const [phase, setPhase] = useState<'ask' | 'sending' | 'done' | 'error'>('ask');

  // Remember that we asked, so the next lessons stay quiet for a few days.
  useEffect(() => {
    if (visible) writeFeedbackState({ ...readFeedbackState(), lastAsked: new Date().toISOString() });
    // Only on mount: dismissing must not rewrite the timestamp.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    const state = readFeedbackState();
    writeFeedbackState({ ...state, dismissals: state.dismissals + 1 });
    setVisible(false);
  };

  const send = async (withNote: boolean) => {
    if (!mood) return;
    const supabase = getSupabaseClient();
    if (!supabase) {
      setPhase('error');
      return;
    }
    setPhase('sending');
    const text = withNote ? note.trim().slice(0, 500) : '';
    const { error } = await supabase
      .from('feedback')
      .insert({ page: (pathname ?? '').slice(0, 120), mood, note: text || null });
    setPhase(error ? 'error' : 'done');
  };

  if (phase === 'done') {
    return <p className={`${sans} text-sm text-is-text-secondary`}>Danke, das lesen wir.</p>;
  }

  return (
    <section className="flex flex-col gap-3 border-t border-is-bg-border pt-4" aria-label="Kurze Rückmeldung">
      <div className="flex items-baseline justify-between gap-4">
        <p className={`${sans} text-base text-is-text-primary`}>Kurz gefragt: Wie lief die Lektion?</p>
        {!mood && (
          <button
            type="button"
            onClick={dismiss}
            className={`${sans} min-h-[44px] text-sm text-is-text-muted underline underline-offset-4 shrink-0`}
          >
            Nicht jetzt
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Wie lief die Lektion?">
        {MOODS.map((m) => (
          <button
            key={m.value}
            type="button"
            aria-pressed={mood === m.value}
            onClick={() => setMood(m.value)}
            className={[
              `${sans} min-h-[44px] px-4 rounded-lg border text-sm transition-colors`,
              mood === m.value
                ? 'border-is-text-primary text-is-text-primary bg-is-bg-tertiary'
                : 'border-is-bg-border text-is-text-secondary hover:text-is-text-primary',
            ].join(' ')}
          >
            {m.label}
          </button>
        ))}
      </div>

      {mood && (
        <div className="flex flex-col gap-2">
          <label htmlFor="feedback-note" className={`${sans} text-sm text-is-text-secondary`}>
            {FOLLOW_UP[mood]} <span className={`${mono} text-xs text-is-text-muted`}>(freiwillig)</span>
          </label>
          <textarea
            id="feedback-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={500}
            rows={2}
            className={`${sans} w-full rounded-lg border border-is-bg-border bg-is-bg-secondary p-3 text-base text-is-text-primary focus:outline-none focus:border-is-text-secondary`}
          />
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              disabled={phase === 'sending'}
              onClick={() => send(true)}
              className={`${sans} min-h-[44px] px-5 rounded-lg bg-is-text-primary text-is-bg-primary text-sm font-semibold disabled:opacity-60`}
            >
              {phase === 'sending' ? 'Wird gesendet …' : 'Senden'}
            </button>
            {!note.trim() && phase !== 'sending' && (
              <span className={`${sans} text-xs text-is-text-muted`}>Geht auch ohne Text.</span>
            )}
          </div>
          {phase === 'error' && (
            <p className={`${sans} text-sm text-is-error`}>Hat nicht geklappt. Später noch mal versuchen?</p>
          )}
        </div>
      )}
    </section>
  );
}
