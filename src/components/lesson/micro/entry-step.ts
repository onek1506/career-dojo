import type { MicroSlide } from './types';

export interface EntryStep {
  /** Slide index the lesson should open on. */
  step: number;
  /** Whether the handed-over answer counts as this slide's result. */
  recordAnswer: boolean;
}

/**
 * Where a lesson continues after its question was answered on the landing page.
 * - Question is the first real slide (only a hook before it): count the answer
 *   and move past it, honouring the speed-run skip on a correct answer.
 * - Question comes later, after explanations: the landing answer acted as a
 *   pretest. Skip the hook (the landing already set the scene) and let the
 *   learner meet the question again after the explanation.
 */
export function resolveEntryStep(
  slides: MicroSlide[],
  answeredSlideId: string,
  correct: boolean,
): EntryStep | null {
  const index = slides.findIndex(
    (s) => (s.kind === 'minicheck' || s.kind === 'number') && s.id === answeredSlideId,
  );
  if (index < 0) return null;
  const onlyHookBefore = slides.slice(0, index).every((s) => s.kind === 'hook');
  if (onlyHookBefore) {
    const slide = slides[index];
    const skip = slide.kind === 'minicheck' ? slide.skipIfCorrectToIndex : undefined;
    const next = correct && skip !== undefined ? skip : index + 1;
    return { step: Math.min(next, slides.length - 1), recordAnswer: true };
  }
  const firstContent = slides.findIndex((s) => s.kind !== 'hook');
  return { step: Math.max(firstContent, 0), recordAnswer: false };
}
