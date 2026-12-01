// Hands the answer to a lesson's first question from the landing page into
// the lesson itself, so the lesson continues on slide 2 instead of asking
// again. Session-scoped: a stale answer never outlives the browser tab.

const KEY = 'career-dojo-handoff';

export interface LessonHandoff {
  lessonId: string;
  slideId: string;
  correct: boolean;
}

export function writeHandoff(handoff: LessonHandoff): void {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(handoff));
  } catch {
    // Storage blocked (private mode): the lesson simply starts on slide 1.
  }
}

/** Returns and clears the handoff if it belongs to `lessonId`. */
export function takeHandoff(lessonId: string): LessonHandoff | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<LessonHandoff>;
    if (parsed.lessonId !== lessonId || typeof parsed.slideId !== 'string' || typeof parsed.correct !== 'boolean') {
      return null;
    }
    sessionStorage.removeItem(KEY);
    return { lessonId: parsed.lessonId, slideId: parsed.slideId, correct: parsed.correct };
  } catch {
    return null;
  }
}
