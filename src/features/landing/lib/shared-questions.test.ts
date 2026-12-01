import { describe, expect, it } from 'vitest';
import { MICRO_LESSONS } from '@/features/lesson/micro/registry';
import { allSharedQuestionIds, findSharedQuestion, shareableQuestionId } from './shared-questions';

describe('shared questions (/q/[id])', () => {
  it('have ids that are unique across all lessons', () => {
    const ids = allSharedQuestionIds();
    expect(ids.length).toBeGreaterThan(0);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('resolve back to their lesson with feedback for every option', () => {
    for (const id of allSharedQuestionIds()) {
      const q = findSharedQuestion(id);
      expect(q, id).not.toBeNull();
      expect(MICRO_LESSONS[q!.lessonId], id).toBeDefined();
      expect(q!.optionFeedback.length, id).toBe(q!.options.length);
    }
  });

  it('offers the entry lesson question for sharing', () => {
    expect(shareableQuestionId(MICRO_LESSONS['k1-start-jahreskarte'])).toBe('k1-start-jahreskarte-umsatz');
  });
});
