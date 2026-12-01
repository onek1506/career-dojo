import { describe, expect, it } from 'vitest';
import { MICRO_LESSONS } from '@/components/lesson/micro/registry';
import type { MicroLessonData } from '@/components/lesson/micro/types';
import { checkStyle } from './style';

function lesson(paragraphs: string[]): Record<string, MicroLessonData> {
  return {
    x: { id: 'x', module: 'M', titleDe: 'T', nextPath: '/course', slides: [{ kind: 'concept', heading: 'H', paragraphs }] },
  };
}

describe('checkStyle', () => {
  it('has no style errors in real content', () => {
    expect(checkStyle(MICRO_LESSONS).filter((i) => i.level === 'error')).toEqual([]);
  });

  it('flags emoji as an error', () => {
    expect(checkStyle(lesson(['Gut gemacht 🔥']))[0].level).toBe('error');
  });

  it('warns about dash-heavy paragraphs and banned phrases', () => {
    const issues = checkStyle(lesson(['Eins — zwei — drei.', 'Kein Problem, weiter.']));
    expect(issues.map((i) => i.message).join(' ')).toMatch(/Gedankenstrich/);
    expect(issues.map((i) => i.message).join(' ')).toMatch(/Kein Problem/);
  });

  it('accepts clean text', () => {
    expect(checkStyle(lesson(['Ein Satz. Noch ein Satz, mit Komma.']))).toEqual([]);
  });
});
