import { describe, expect, it } from 'vitest';
import { resolveEntryStep } from './entry-step';
import type { MicroSlide } from './types';

const hook: MicroSlide = { kind: 'hook', module: 'M', title: 'T', marcus: { body: 'b' } };
const concept: MicroSlide = { kind: 'concept', heading: 'H', paragraphs: ['p'] };
const q = (id: string, skip?: number): MicroSlide => ({
  kind: 'minicheck',
  id,
  prompt: '?',
  options: ['a', 'b'],
  correctIndex: 0,
  solution: 's',
  skipIfCorrectToIndex: skip,
});

describe('resolveEntryStep', () => {
  it('continues after a first-slide question and records it', () => {
    expect(resolveEntryStep([q('q1'), concept, concept], 'q1', false)).toEqual({ step: 1, recordAnswer: true });
  });

  it('honours the speed-run skip only on a correct answer', () => {
    const slides = [hook, q('d', 4), concept, concept, concept, concept];
    expect(resolveEntryStep(slides, 'd', true)).toEqual({ step: 4, recordAnswer: true });
    expect(resolveEntryStep(slides, 'd', false)).toEqual({ step: 2, recordAnswer: true });
  });

  it('treats a later question as a pretest: skip the hook, ask again later', () => {
    const slides = [hook, concept, concept, q('q1')];
    expect(resolveEntryStep(slides, 'q1', true)).toEqual({ step: 1, recordAnswer: false });
  });

  it('ignores unknown question ids', () => {
    expect(resolveEntryStep([q('q1')], 'nope', true)).toBeNull();
  });
});
