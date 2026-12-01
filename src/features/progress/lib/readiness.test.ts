import { describe, expect, it } from 'vitest';
import { computeReadiness } from './readiness';

const lessons = [
  { id: 'k1-orient', topicTag: undefined },
  { id: 'k1-a1', topicTag: 'three-statements' },
  { id: 'k1-a2', topicTag: 'three-statements' },
  { id: 'k1-v1', topicTag: 'ev-equity' },
  { id: 'k1-f1', topicTag: 'fit' },
];

describe('computeReadiness', () => {
  it('starts at zero for a new learner and points at the first lesson of each topic', () => {
    const r = computeReadiness({ lessons, completedLessons: [], accuracy: {} });
    expect(r.overall).toBe(0);
    expect(r.topics.map((t) => t.tag)).toEqual(['three-statements', 'ev-equity', 'fit']);
    expect(r.topics[0].nextLessonId).toBe('k1-a1');
    expect(r.topics.every((t) => t.state === 'offen')).toBe(true);
  });

  it('uses answer accuracy as certainty without an account', () => {
    const r = computeReadiness({
      lessons,
      completedLessons: ['k1-a1', 'k1-a2'],
      accuracy: { 'three-statements': { correct: 3, wrong: 1 } },
    });
    const t = r.topics[0];
    expect(t.coverage).toBe(1);
    expect(t.certainty).toBe(0.75);
    expect(t.score).toBe(88);
    expect(t.state).toBe('sicher');
    expect(t.nextLessonId).toBeNull();
  });

  it('prefers the spaced-repetition stage when signed in, capped at stage 3', () => {
    const base = { lessons, completedLessons: ['k1-a1', 'k1-a2'], accuracy: { 'three-statements': { correct: 4, wrong: 0 } } };
    expect(computeReadiness({ ...base, masteryStage: { 'three-statements': 1 } }).topics[0].score).toBe(67);
    expect(computeReadiness({ ...base, masteryStage: { 'three-statements': 5 } }).topics[0].score).toBe(100);
  });

  it('weights the overall score by lessons per topic and finds the weakest topic', () => {
    const r = computeReadiness({
      lessons,
      completedLessons: ['k1-a1', 'k1-a2', 'k1-v1'],
      accuracy: { 'three-statements': { correct: 2, wrong: 0 }, 'ev-equity': { correct: 1, wrong: 1 } },
    });
    // three-statements 100 (2 lessons), ev-equity 75 (1), fit 0 (1) → (200 + 75 + 0) / 4
    expect(r.overall).toBe(69);
  });

  it('continues with the next open topic in curriculum order, never jumping ahead', () => {
    const r = computeReadiness({ lessons, completedLessons: ['k1-a1'], accuracy: {} });
    expect(r.focus).toMatchObject({ action: 'continue', topic: { tag: 'three-statements' } });
  });

  it('asks to review a fully covered topic that is not yet certain', () => {
    const r = computeReadiness({
      lessons,
      completedLessons: ['k1-a1', 'k1-a2'],
      accuracy: { 'three-statements': { correct: 1, wrong: 3 } },
    });
    expect(r.focus).toMatchObject({ action: 'review', topic: { tag: 'three-statements' } });
  });
});
