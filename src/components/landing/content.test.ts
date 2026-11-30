import { describe, expect, it } from 'vitest';
import { LANDING } from './content';
import { MICRO_LESSONS } from '@/components/lesson/micro/registry';

describe('landing entry questions', () => {
  it('each points at a static mini-check with feedback for every option', () => {
    for (const e of LANDING.hero.entries) {
      const slide = MICRO_LESSONS[e.lessonId]?.slides.find((s) => s.kind === 'minicheck' && s.id === e.slideId);
      expect(slide, e.slideId).toBeDefined();
      if (slide?.kind !== 'minicheck') continue;
      expect(slide.generate, e.slideId).toBeUndefined();
      expect(slide.optionFeedback?.length, e.slideId).toBe(slide.options?.length);
    }
  });
});
