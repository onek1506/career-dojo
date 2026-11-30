// "Pause" inside a lesson: remembers where the learner stopped so the lesson
// (and Home) can offer to continue there. One paused lesson at a time.

import type { QuizResult } from '@/components/lesson/micro/types';

const KEY = 'career-dojo-resume';
const MAX_AGE_MS = 14 * 86_400_000;

export interface LessonResume {
  lessonId: string;
  title: string;
  step: number; // 0-based slide index
  totalSteps: number;
  quizResults: Record<string, QuizResult | null>;
  savedAt: string; // ISO
}

export function saveResume(resume: Omit<LessonResume, 'savedAt'>): void {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...resume, savedAt: new Date().toISOString() }));
  } catch {
    // Storage blocked: pausing still leaves the lesson, it just starts fresh.
  }
}

export function readResume(): LessonResume | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as LessonResume;
    if (typeof parsed.lessonId !== 'string' || typeof parsed.step !== 'number') return null;
    if (Date.now() - new Date(parsed.savedAt).getTime() > MAX_AGE_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function clearResume(lessonId?: string): void {
  try {
    if (lessonId && readResume()?.lessonId !== lessonId) return;
    localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
}
