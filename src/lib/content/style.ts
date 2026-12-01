// ============================================================
// Style guardrails (docs/style-guide-de.md) for lesson texts.
// Structure is checked in validate.ts; this checks how texts read.
// Emoji are errors (never in lesson texts); the rest are warnings,
// aggregated per lesson so the report stays readable.
// ============================================================

import type { MicroLessonData, MicroSlide } from '@/features/lesson/micro/types';
import type { ContentIssue } from './validate';

/** Phrases the style guide bans outright (rule 9) plus template openers. */
export const BANNED_PHRASES = [
  'Tauche ein',
  'Lass uns gemeinsam',
  'Spannend, oder?',
  'Kein Problem',
  'Easy',
  'Game-Changer',
  'In der heutigen',
  'auf das nächste Level',
];

const EMOJI = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;

/** Every learner-facing string of a slide, one entry per paragraph-like unit. */
export function slideTexts(slide: MicroSlide): string[] {
  switch (slide.kind) {
    case 'hook':
      return [slide.title, slide.subtitle ?? '', slide.marcus.body];
    case 'concept':
      return [slide.heading, ...slide.paragraphs, slide.marcus?.body ?? ''];
    case 'summary':
      return [slide.heading, ...slide.points, slide.marcus?.body ?? ''];
    case 'minicheck':
      return [
        slide.prompt ?? '',
        ...(slide.options ?? []),
        slide.solution ?? '',
        slide.marcusCorrect ?? '',
        slide.marcusWrong ?? '',
        ...(slide.optionFeedback ?? []),
      ];
    case 'number':
      return [slide.prompt, slide.solution, slide.marcusCorrect ?? '', ...(slide.hints ?? []).map((h) => h.text)];
    case 'order':
      return [slide.prompt, ...slide.items, ...(slide.distractors ?? []), slide.solution];
    case 'spot-error':
      return [slide.prompt, ...slide.sentences, ...(slide.feedback ?? []), slide.solution];
    case 'estimate':
      return [slide.prompt, slide.solution];
    case 'statements':
      return [slide.prompt, ...slide.rows.map((r) => r.label), slide.solution];
    case 'recall':
      return [slide.prompt, slide.modelAnswer, slide.hint ?? ''];
    case 'retention':
      return [slide.doneLabel, slide.marcus.body];
  }
}

export function checkStyle(lessons: Record<string, MicroLessonData>): ContentIssue[] {
  const issues: ContentIssue[] = [];
  for (const lesson of Object.values(lessons)) {
    const texts = lesson.slides.flatMap(slideTexts).filter(Boolean);

    const emoji = texts.filter((t) => EMOJI.test(t));
    if (emoji.length > 0) {
      issues.push({ level: 'error', lessonId: lesson.id, message: `Emoji in ${emoji.length} Text(en).` });
    }

    const dashHeavy = texts.filter((t) => (t.match(/—/g) ?? []).length > 1).length;
    if (dashHeavy > 0) {
      issues.push({
        level: 'warning',
        lessonId: lesson.id,
        message: `Stil: ${dashHeavy} Absatz/Absätze mit mehr als einem Gedankenstrich.`,
      });
    }

    const banned = BANNED_PHRASES.filter((p) => texts.some((t) => t.includes(p)));
    if (banned.length > 0) {
      issues.push({
        level: 'warning',
        lessonId: lesson.id,
        message: `Stil: verbotene Floskel(n) „${banned.join('“, „')}“.`,
      });
    }

    const notXButY = texts.filter((t) => /nicht[^.?!]{0,80}— sondern/.test(t)).length;
    if (notXButY > 0) {
      issues.push({
        level: 'warning',
        lessonId: lesson.id,
        message: `Stil: ${notXButY}× „nicht …, — sondern …“ (typisches Schablonenmuster).`,
      });
    }

    const ragged = lesson.slides.filter((s) => s.kind === 'concept' && s.mono && !isAlignedBlock(s.mono)).length;
    if (ragged > 0) {
      issues.push({
        level: 'warning',
        lessonId: lesson.id,
        message: `Stil: ${ragged} Rechenblock/Rechenblöcke nicht bündig (Zeilen unterschiedlich lang).`,
      });
    }
  }
  return issues;
}

/**
 * A calculation block with a rule line (─) reads like a ledger only if every
 * line has the same width, so the numbers sit right-aligned under each other.
 */
export function isAlignedBlock(mono: string): boolean {
  const lines = mono.split('\n').filter((l) => l.trim() !== '');
  if (!lines.some((l) => l.includes('─'))) return true;
  const widths = new Set(lines.map((l) => [...l.trimEnd()].length));
  // Header lines without numbers (e.g. "Aktiva   Passiva") may be shorter.
  const numeric = lines.filter((l) => /\d\s*$/.test(l) || l.includes('─'));
  return numeric.length === 0 || new Set(numeric.map((l) => [...l].length)).size === 1 || widths.size === 1;
}
