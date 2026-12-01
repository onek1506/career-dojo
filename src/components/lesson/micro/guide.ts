import { isGradedSlide, type MicroSlide, type QuizResult } from './types';

// Builds the in-lesson guide content (see components/lesson/LessonGuide.tsx)
// from the lesson data alone, so existing lessons get a guide without edits.

export type Phase = 'Frage' | 'Kern' | 'Üben' | 'Interview' | 'Abschluss';

export function phaseOf(slides: MicroSlide[], index: number): Phase {
  const slide = slides[index];
  if (isGradedSlide(slide)) {
    // An opening question (nothing but a hook before it) is the pretest.
    return slides.slice(0, index).every((s) => s.kind === 'hook') ? 'Frage' : 'Üben';
  }
  switch (slide.kind) {
    case 'recall':
      return 'Interview';
    case 'retention':
      return 'Abschluss';
    case 'hook':
      // The briefing belongs to whatever it introduces.
      return index + 1 < slides.length ? phaseOf(slides, index + 1) : 'Kern';
    default:
      return 'Kern';
  }
}

/** Phases in order of first appearance, so the line reads like the lesson. The end screen needs no word of its own. */
export function lessonPhases(slides: MicroSlide[]): Phase[] {
  const seen: Phase[] = [];
  slides.forEach((_, i) => {
    const p = phaseOf(slides, i);
    if (p !== 'Abschluss' && !seen.includes(p)) seen.push(p);
  });
  return seen;
}

export function currentGoal(slide: MicroSlide, quizIndex: number, quizTotal: number): string {
  if (isGradedSlide(slide)) return `Frage ${quizIndex} von ${quizTotal} beantworten`;
  switch (slide.kind) {
    case 'hook':
      return slide.title;
    case 'concept':
    case 'summary':
      return slide.heading;
    case 'recall':
      return 'Die Antwort laut formulieren, dann vergleichen';
    case 'retention':
      return slide.doneLabel;
  }
}

/** Headings of the explanation slides already seen, newest last, at most four. */
export function coveredSoFar(slides: MicroSlide[], index: number): string[] {
  return slides
    .slice(0, index)
    .flatMap((s) => (s.kind === 'concept' || s.kind === 'summary' ? [s.heading] : []))
    .slice(-4);
}

/** True while a question on this slide is still open (guide must not help). */
export function isQuestionOpen(slide: MicroSlide, results: Record<string, QuizResult | null>): boolean {
  if (isGradedSlide(slide)) return !results[slide.id];
  return slide.kind === 'recall';
}

function slideText(slide: MicroSlide): string {
  switch (slide.kind) {
    case 'hook':
      return `${slide.title} ${slide.subtitle ?? ''} ${slide.marcus.body}`;
    case 'concept':
      return `${slide.heading} ${slide.paragraphs.join(' ')} ${slide.mono ?? ''}`;
    case 'summary':
      return `${slide.heading} ${slide.points.join(' ')} ${slide.formula ?? ''}`;
    case 'minicheck':
      return `${slide.prompt ?? ''} ${(slide.options ?? []).join(' ')}`;
    case 'order':
      return `${slide.prompt} ${[...slide.items, ...(slide.distractors ?? [])].join(' ')}`;
    case 'spot-error':
      return `${slide.prompt} ${slide.sentences.join(' ')}`;
    case 'statements':
      return `${slide.prompt} ${slide.rows.map((r) => r.label).join(' ')}`;
    case 'number':
    case 'estimate':
    case 'recall':
      return slide.prompt;
    case 'retention':
      return '';
  }
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function firstSentence(text: string): string {
  const m = /^(.+?[.!?])(\s|$)/.exec(text.trim());
  return m ? m[1] : text.trim();
}

/**
 * Spellings a glossary term can appear under in running text:
 * "Abschreibungen (D&A)" → "Abschreibungen (D&A)", "Abschreibungen", "Abschreibung", "D&A".
 */
export function termVariants(term: string): string[] {
  const variants = new Set<string>([term]);
  const m = /^(.+?)\s*\((.+)\)$/.exec(term);
  const bases = m ? [m[1].trim(), m[2].trim()] : [term];
  for (const base of bases) {
    variants.add(base);
    if (base.length > 6 && base.endsWith('en')) variants.add(base.slice(0, -2));
  }
  return [...variants].filter((v) => v.length >= 2);
}

/** Glossary terms that literally occur on the slide (case-sensitive, whole word). */
export function termsOnSlide(
  slide: MicroSlide,
  glossary: { term: string; definition: string }[],
  max = 4,
): { term: string; definition: string }[] {
  const text = slideText(slide);
  if (!text) return [];
  const hits: { term: string; definition: string; at: number }[] = [];
  for (const entry of glossary) {
    let at = -1;
    for (const variant of termVariants(entry.term)) {
      const re = new RegExp(`(^|[^\\p{L}\\p{N}])${escapeRegExp(variant)}(?=$|[^\\p{L}\\p{N}])`, 'u');
      const m = re.exec(text);
      if (m && (at < 0 || m.index < at)) at = m.index;
    }
    if (at >= 0) hits.push({ term: entry.term, definition: firstSentence(entry.definition), at });
  }
  return hits
    .sort((a, b) => a.at - b.at)
    .slice(0, max)
    .map(({ term, definition }) => ({ term, definition }));
}
