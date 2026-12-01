'use client';

// ============================================================
// Composes "today's session" (Etappe 2): due-concept recalls (from
// the motor) + the next new lesson in the user's category tree,
// mixed per SESSION_MIX. Reads the actual rendering registry
// (components/lesson/micro/registry.ts) for lesson order — the same
// source /lesson/[id] renders from, so a session's "next lesson"
// always matches what's really there.
// ============================================================

import { MICRO_LESSONS } from '@/features/lesson/micro/registry';
import { getDueConcepts, type DueConcept } from './engine';
import { SESSION_MIX, type MasteryCategory } from './config';
import { hasRecallContent } from '@/content/recall-bank';

/** First not-yet-completed lesson id in this category, in registry order. */
export function getNextLessonId(category: MasteryCategory, completedLessons: string[]): string | null {
  const prefix = `${category}-`;
  const idsInOrder = Object.keys(MICRO_LESSONS).filter((id) => id.startsWith(prefix));
  return idsInOrder.find((id) => !completedLessons.includes(id)) ?? null;
}

export interface TodaySession {
  recallConcepts: DueConcept[];
  nextLessonId: string | null;
}

export async function buildTodaySession(
  userId: string,
  category: MasteryCategory,
  completedLessons: string[],
): Promise<TodaySession> {
  const mix = SESSION_MIX[category];
  const due = await getDueConcepts(userId, category);
  const withContent = due.filter((c) => hasRecallContent(c.conceptTag));
  const recallConcepts = withContent.slice(0, mix.maxDueItems);

  const nextLessonId = mix.includeNewLesson(recallConcepts.length)
    ? getNextLessonId(category, completedLessons)
    : null;

  return { recallConcepts, nextLessonId };
}
