import { describe, expect, it } from 'vitest';
import { coveredSoFar, isQuestionOpen, lessonPhases, phaseOf, termVariants, termsOnSlide } from './guide';
import { k1StartJahreskarte } from '@/content/lessons/k1-start-jahreskarte';
import type { MicroSlide } from './types';

const slides = k1StartJahreskarte.slides;

describe('lesson guide', () => {
  it('derives phases in lesson order', () => {
    expect(lessonPhases(slides)).toEqual(['Frage', 'Kern', 'Üben', 'Interview']);
    expect(phaseOf(slides, 0)).toBe('Frage');
    expect(phaseOf(slides, 3)).toBe('Üben');
  });

  it('files a briefing under the phase it introduces', () => {
    const withHook: MicroSlide[] = [
      { kind: 'hook', module: 'M', title: 'T', marcus: { body: 'b' } },
      { kind: 'minicheck', id: 'd', prompt: '?', options: ['a', 'b'], correctIndex: 0, solution: 's' },
      { kind: 'concept', heading: 'H', paragraphs: ['p'] },
    ];
    expect(lessonPhases(withHook)).toEqual(['Frage', 'Kern']);
  });

  it('lists only explanation headings already seen', () => {
    expect(coveredSoFar(slides, 0)).toEqual([]);
    expect(coveredSoFar(slides, 3)).toEqual(['Geld da, Umsatz noch nicht', 'Umsatz da, Geld noch nicht']);
  });

  it('locks while a question is unanswered', () => {
    const q = slides[0];
    expect(isQuestionOpen(q, {})).toBe(true);
    expect(isQuestionOpen(q, { [(q as { id: string }).id]: { correct: true, attempts: 1, xpEarned: 10, countsForStreak: true } })).toBe(false);
    expect(isQuestionOpen(slides[1], {})).toBe(false);
  });

  it('matches glossary terms written with a bracketed alias or in singular', () => {
    expect(termVariants('Abschreibungen (D&A)')).toEqual([
      'Abschreibungen (D&A)',
      'Abschreibungen',
      'Abschreibung',
      'D&A',
    ]);
    const slide: MicroSlide = { kind: 'concept', heading: 'H', paragraphs: ['Die Abschreibung senkt den Gewinn.'] };
    expect(termsOnSlide(slide, [{ term: 'Abschreibungen (D&A)', definition: 'Wertverlust.' }])).toHaveLength(1);
  });

  it('finds whole-word glossary terms only', () => {
    const slide: MicroSlide = { kind: 'concept', heading: 'H', paragraphs: ['Der EBIT steigt, EBITDA auch.'] };
    const glossary = [
      { term: 'EBIT', definition: 'Ergebnis vor Zinsen und Steuern. Mehr Text.' },
      { term: 'EBITDA', definition: 'EBIT plus Abschreibungen.' },
      { term: 'DCF', definition: 'x' },
    ];
    expect(termsOnSlide(slide, glossary)).toEqual([
      { term: 'EBIT', definition: 'Ergebnis vor Zinsen und Steuern.' },
      { term: 'EBITDA', definition: 'EBIT plus Abschreibungen.' },
    ]);
  });
});
