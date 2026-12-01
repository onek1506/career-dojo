/**
 * When to ask for feedback. Rules: right after a lesson that went well
 * (peak-end), at most once every few days, and never again after the learner
 * waved it away three times. State lives in localStorage only.
 */
export const FEEDBACK_KEY = 'career-dojo-feedback';
export const FEEDBACK_GAP_DAYS = 3;
export const FEEDBACK_MAX_DISMISSALS = 3;

export type FeedbackState = { lastAsked: string | null; dismissals: number };

const DAY_MS = 24 * 60 * 60 * 1000;

export function shouldAskFeedback(state: FeedbackState, wentWell: boolean, now: Date = new Date()): boolean {
  if (!wentWell) return false;
  if (state.dismissals >= FEEDBACK_MAX_DISMISSALS) return false;
  if (!state.lastAsked) return true;
  const last = new Date(state.lastAsked).getTime();
  if (Number.isNaN(last)) return true;
  return now.getTime() - last >= FEEDBACK_GAP_DAYS * DAY_MS;
}

export function readFeedbackState(): FeedbackState {
  try {
    const raw = window.localStorage.getItem(FEEDBACK_KEY);
    const parsed = raw ? (JSON.parse(raw) as Partial<FeedbackState>) : {};
    return { lastAsked: parsed.lastAsked ?? null, dismissals: Number(parsed.dismissals) || 0 };
  } catch {
    return { lastAsked: null, dismissals: 0 };
  }
}

export function writeFeedbackState(state: FeedbackState): void {
  try {
    window.localStorage.setItem(FEEDBACK_KEY, JSON.stringify(state));
  } catch {
    // private mode or blocked storage: asking again later is harmless
  }
}
