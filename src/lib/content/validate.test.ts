import { describe, expect, it } from 'vitest';
import { MICRO_LESSONS } from '@/components/lesson/micro/registry';
import { RECALL_BANK } from '@/lib/mastery/recall-bank';
import type { MicroLessonData } from '@/components/lesson/micro/types';
import { validateLessons } from './validate';
import { readStaticLessonIds } from './static-lessons';

const recallTags = Object.keys(RECALL_BANK);

function lesson(overrides: Partial<MicroLessonData>): MicroLessonData {
  return {
    id: 'x-1',
    module: 'M',
    titleDe: 'T',
    nextPath: '/course',
    topicTag: 'dcf',
    slides: [{ kind: 'minicheck', id: 'q1', prompt: '?', options: ['a', 'b'], correctIndex: 0, solution: 's' }],
    ...overrides,
  };
}

describe('real lesson content', () => {
  it('has no content errors', () => {
    const errors = validateLessons(MICRO_LESSONS, recallTags, [], readStaticLessonIds()).filter((i) => i.level === 'error');
    expect(errors).toEqual([]);
  });
});

describe('validateLessons', () => {
  it('accepts a well-formed lesson', () => {
    expect(validateLessons({ 'x-1': lesson({}) }, ['dcf'])).toEqual([]);
  });

  it('flags quiz slides without any tag', () => {
    const issues = validateLessons({ 'x-1': lesson({ topicTag: undefined }) }, ['dcf']);
    expect(issues.map((i) => i.message).join()).toMatch(/ohne topicTag/);
  });

  it('flags tags without recall content, but not meta tags', () => {
    expect(validateLessons({ 'x-1': lesson({ topicTag: 'lbo' }) }, ['dcf'])).toHaveLength(1);
    expect(validateLessons({ 'x-1': lesson({ topicTag: 'mixed' }) }, [])).toEqual([]);
  });

  it('flags a correctIndex outside the options', () => {
    const bad = lesson({
      slides: [{ kind: 'minicheck', id: 'q1', prompt: '?', options: ['a', 'b'], correctIndex: 2, solution: 's' }],
    });
    expect(validateLessons({ 'x-1': bad }, ['dcf'])[0].message).toMatch(/correctIndex/);
  });

  it('flags optionFeedback that does not match the options', () => {
    const bad = lesson({
      slides: [
        { kind: 'minicheck', id: 'q1', prompt: '?', options: ['a', 'b'], correctIndex: 0, solution: 's', optionFeedback: ['x'] },
      ],
    });
    expect(validateLessons({ 'x-1': bad }, ['dcf'])[0].message).toMatch(/optionFeedback/);
  });

  it('flags a number hint that equals the answer', () => {
    const bad = lesson({
      slides: [{ kind: 'number', id: 'n1', prompt: '?', answer: 10, solution: 's', hints: [{ value: 10, text: 'h' }] }],
    });
    expect(validateLessons({ 'x-1': bad }, ['dcf'])[0].message).toMatch(/Hinweis/);
  });

  it('flags broken task formats', () => {
    const bad = lesson({
      slides: [
        { kind: 'spot-error', id: 's1', prompt: '?', sentences: ['a', 'b'], errorIndex: 5, solution: 's' },
        { kind: 'estimate', id: 'e1', prompt: '?', min: 0, max: 10, step: 1, answer: 12, accept: [8, 12], solution: 's' },
        { kind: 'order', id: 'o1', prompt: '?', items: ['a', 'b'], distractors: ['a'], solution: 's' },
        { kind: 'statements', id: 't1', prompt: '?', rows: [{ label: 'x', answer: 1 }], solution: 's' },
      ],
    });
    const messages = validateLessons({ 'x-1': bad }, ['dcf']).map((i) => i.message).join(' | ');
    expect(messages).toMatch(/errorIndex/);
    expect(messages).toMatch(/Schätzfrage/);
    expect(messages).toMatch(/doppelte Bausteine/);
    expect(messages).toMatch(/mindestens zwei Zeilen/);
  });

  it('flags a nextPath to a missing lesson and a key/id mismatch', () => {
    const issues = validateLessons({ 'other-key': lesson({ nextPath: '/lesson/ghost' }) }, ['dcf']);
    expect(issues).toHaveLength(2);
  });

  it('warns about navigation drift', () => {
    const issues = validateLessons({ 'x-1': lesson({}) }, ['dcf'], ['/lesson/legacy-1']);
    expect(issues.every((i) => i.level === 'warning')).toBe(true);
    expect(issues).toHaveLength(2);
  });
});
