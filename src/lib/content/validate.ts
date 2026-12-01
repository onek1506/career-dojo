// ============================================================
// Content guardrails for the micro-lesson data. Pure functions, no
// I/O: run by the test suite (fails CI on errors) and by
// `npm run check:content` (human-readable report incl. warnings).
// ============================================================

import { isGradedSlide, type MicroLessonData } from '@/components/lesson/micro/types';

/** Topic tags that aggregate several topics and intentionally have no single recall question. */
export const META_TAGS = ['mixed', 'brainteasers', 'market-pitch'];

/** Lessons with quiz slides that are deliberately not mastery-tracked (orientation, no concept to repeat). */
export const UNTRACKED_LESSONS = ['k1-orient-1-spielfeld'];

export interface ContentIssue {
  level: 'error' | 'warning';
  lessonId: string;
  message: string;
}

const LESSON_ROUTE = /^\/lesson\/([^/?#]+)/;

/**
 * @param staticLessonIds lesson ids that have their own page under src/app/lesson/<id>
 *   (legacy bespoke lessons) — valid nextPath targets even though they are not micro-lessons.
 */
export function validateLessons(
  lessons: Record<string, MicroLessonData>,
  recallTags: string[],
  navigationRoutes: string[] = [],
  staticLessonIds: string[] = [],
): ContentIssue[] {
  const issues: ContentIssue[] = [];
  const err = (lessonId: string, message: string) => issues.push({ level: 'error', lessonId, message });
  const warn = (lessonId: string, message: string) => issues.push({ level: 'warning', lessonId, message });

  for (const [key, lesson] of Object.entries(lessons)) {
    if (key !== lesson.id) err(key, `Registry-Schlüssel "${key}" passt nicht zur Lektions-ID "${lesson.id}".`);

    const quizSlides = lesson.slides.filter(
      (s) => isGradedSlide(s) || s.kind === 'recall',
    );

    // Tracking: every quiz answer must resolve to a concept tag.
    if (quizSlides.length > 0 && !UNTRACKED_LESSONS.includes(lesson.id)) {
      const untagged = quizSlides.filter((s) => !s.conceptTag && !lesson.topicTag);
      if (untagged.length > 0) {
        err(lesson.id, `${untagged.length} Quizfolie(n) ohne topicTag/conceptTag — Antworten werden nicht getrackt.`);
      }
    }

    // Every tag in use needs recall content, or due concepts get skipped silently.
    const tags = new Set<string>();
    if (lesson.topicTag) tags.add(lesson.topicTag);
    for (const s of quizSlides) if (s.conceptTag) tags.add(s.conceptTag);
    for (const tag of tags) {
      if (!META_TAGS.includes(tag) && !recallTags.includes(tag)) {
        err(lesson.id, `Tag "${tag}" hat keinen Eintrag in recall-bank.ts.`);
      }
    }

    // Unique quiz ids (they double as quiz_attempts.question_id).
    const seen = new Set<string>();
    for (const s of quizSlides) {
      if (seen.has(s.id)) err(lesson.id, `Doppelte Quiz-ID "${s.id}".`);
      seen.add(s.id);
    }

    // Static multiple-choice questions must point at an existing option.
    for (const s of lesson.slides) {
      if (s.kind !== 'minicheck' || s.generate) continue;
      const options = s.options ?? [];
      if (options.length < 2) err(lesson.id, `Quiz "${s.id}" hat weniger als zwei Antwortoptionen.`);
      if (s.correctIndex === undefined || s.correctIndex < 0 || s.correctIndex >= options.length) {
        err(lesson.id, `Quiz "${s.id}": correctIndex zeigt auf keine vorhandene Option.`);
      }
      if (s.optionFeedback && s.optionFeedback.length !== options.length) {
        err(lesson.id, `Quiz "${s.id}": optionFeedback braucht genau einen Text pro Option.`);
      }
    }

    // Numeric questions: a hint must never match the correct answer.
    for (const s of lesson.slides) {
      if (s.kind !== 'number') continue;
      if (!Number.isFinite(s.answer)) err(lesson.id, `Zahlenfrage "${s.id}" hat keine gültige Lösung.`);
      const tolerance = s.tolerance ?? 0;
      for (const h of s.hints ?? []) {
        if (Math.abs(h.value - s.answer) <= tolerance) {
          err(lesson.id, `Zahlenfrage "${s.id}": Hinweis für ${h.value} liegt innerhalb der Lösung.`);
        }
      }
    }

    // New task formats: each must be solvable and unambiguous.
    for (const s of lesson.slides) {
      if (s.kind === 'order') {
        if (s.items.length < 2) err(lesson.id, `Reihenfolge "${s.id}" braucht mindestens zwei Schritte.`);
        const all = [...s.items, ...(s.distractors ?? [])];
        if (new Set(all).size !== all.length) err(lesson.id, `Reihenfolge "${s.id}" enthält doppelte Bausteine.`);
      }
      if (s.kind === 'spot-error') {
        if (s.errorIndex < 0 || s.errorIndex >= s.sentences.length) {
          err(lesson.id, `Fehlersuche "${s.id}": errorIndex zeigt auf keinen Satz.`);
        }
        if (s.feedback && s.feedback.length !== s.sentences.length) {
          err(lesson.id, `Fehlersuche "${s.id}": feedback braucht genau einen Text pro Satz.`);
        }
      }
      if (s.kind === 'estimate') {
        const [lo, hi] = s.accept;
        const ok = s.min < s.max && lo <= s.answer && s.answer <= hi && s.min <= lo && hi <= s.max && s.step > 0;
        if (!ok) err(lesson.id, `Schätzfrage "${s.id}": Bereich, Lösung oder Schritt passen nicht zusammen.`);
      }
      if (s.kind === 'statements' && s.rows.length < 2) {
        err(lesson.id, `Statements-Aufgabe "${s.id}" braucht mindestens zwei Zeilen.`);
      }
    }

    // The "next" link must lead to a lesson that actually renders.
    const next = LESSON_ROUTE.exec(lesson.nextPath);
    if (next && !lessons[next[1]] && !staticLessonIds.includes(next[1])) {
      err(lesson.id, `nextPath zeigt auf "${next[1]}", die es nicht gibt.`);
    }
  }

  // Drift between the navigation registry and what /lesson/[id] can render.
  const navIds = new Set<string>();
  for (const route of navigationRoutes) {
    const m = LESSON_ROUTE.exec(route);
    if (!m) continue;
    navIds.add(m[1]);
    if (!lessons[m[1]] && !staticLessonIds.includes(m[1])) {
      warn(m[1], 'Steht in der Navigation, ist aber weder Micro-Lektion noch eigene Seite.');
    }
  }
  if (navigationRoutes.length > 0) {
    for (const id of Object.keys(lessons)) {
      if (!navIds.has(id)) warn(id, 'Micro-Lektion ist in der Navigation (lesson-registry.ts) nicht verlinkt.');
    }
  }

  return issues;
}
