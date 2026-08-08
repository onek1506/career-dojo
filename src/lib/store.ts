'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
// IMPORTANT: import level helpers from content-core, NOT from @/data/content.
// The latter pulls ~500 KB of track data (IB + Consulting + PE + VC) into
// every chunk that imports useStore — and useStore is used on every page.
import { getLevelForXp } from '@/data/content-core';
import {
  ReviewCard,
  sm2,
  createReviewCard,
  upsertCard,
  type Quality,
  QUALITY_GOOD,
} from './spaced-repetition';
import { useAuth } from './supabase/AuthProvider';
import {
  pushProfile,
  pushLessonProgress,
  pullCloudProgress,
  migrateLocalStorageIfNeeded,
  cloudToProgressPartial,
  applyCloudOnboardingState,
} from './supabase/sync';

// ============================================================
// CareerDojo Global Store — localStorage persistence
// ============================================================

export interface UserProgress {
  completedLessons: string[];
  completedQuizzes: Record<string, { score: number; bestScore: number; attempts: number }>;
xp: number;
  streak: number;
  lastActiveDate: string;
  longestStreak: number;
  lessonsCompletedToday: number;
  dailyGoal: number;
  language: 'en' | 'de';
  onboardingComplete: boolean;
  selectedLevel: 'beginner' | 'intermediate' | 'advanced' | null;
  selectedTrack: string; // 'ib' | 'pe' | 'vc' | 'consulting'
  username: string;
  totalQuestionsAnswered: number;
  totalCorrectAnswers: number;
  aiTutorMessages: number;
  soundEnabled: boolean;
  reviewCards: ReviewCard[];
  wrongAnswersToday: string[]; // questionIds the user got wrong today
  lastReviewDate: string; // YYYY-MM-DD of last review session
  // ===== Theme =====
  theme: 'dark' | 'light';
  // YYYY-MM-DD of the last completed daily session (Langzeit-Layer Etappe 2).
  // Streak building now comes primarily from finishing today's session, not
  // just any single lesson — completeLesson() below keeps crediting streak
  // too, so the linear course tree stays a real, undiminished path in.
  lastSessionCompletedDate: string;
}

const DEFAULT_PROGRESS: UserProgress = {
  completedLessons: [],
  completedQuizzes: {},
xp: 0,
  streak: 0,
  lastActiveDate: '',
  longestStreak: 0,
  lessonsCompletedToday: 0,
  dailyGoal: 3,
  language: 'de',
  onboardingComplete: false,
  selectedLevel: null,
  selectedTrack: 'ib',
  username: '',
  totalQuestionsAnswered: 0,
  totalCorrectAnswers: 0,
  aiTutorMessages: 0,
  soundEnabled: true,
  reviewCards: [],
  wrongAnswersToday: [],
  lastReviewDate: '',
  theme: 'dark',
  lastSessionCompletedDate: '',
};

const STORAGE_KEY = 'career-dojo-progress';

function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return DEFAULT_PROGRESS;
    return { ...DEFAULT_PROGRESS, ...JSON.parse(stored) };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function saveProgress(progress: UserProgress) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // storage full or unavailable
  }
}

function getToday(): string {
  return new Date().toISOString().split('T')[0];
}

function isYesterday(dateStr: string): boolean {
  if (!dateStr) return false;
  const d = new Date(dateStr);
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return d.toISOString().split('T')[0] === yesterday.toISOString().split('T')[0];
}

export function useStore() {
  const [progress, setProgress] = useState<UserProgress>(DEFAULT_PROGRESS);
  const [loaded, setLoaded] = useState(false);
  const { user } = useAuth();
  const syncedForUserId = useRef<string | null>(null);

  useEffect(() => {
    const p = loadProgress();
    const today = getToday();

    if (p.lastActiveDate === today) {
      // Same day — no changes
    } else if (isYesterday(p.lastActiveDate)) {
      p.lessonsCompletedToday = 0;
    } else if (p.lastActiveDate) {
      // Multi-day gap — streak lost
      p.streak = 0;
      p.lessonsCompletedToday = 0;
    }

    saveProgress(p);
    setProgress(p);
    setLoaded(true);
  }, []);

  // Cloud sync: once a Supabase session is present, migrate any existing
  // local-only progress on the FIRST login for this browser (pushes local
  // -> cloud exactly once), then pull the cloud state and let it REPLACE
  // local completely — cloud is the source of truth for every logged-in
  // session from then on, so a different browser's stale/test localStorage
  // can never re-pollute the account on a later login. Runs once per user
  // id per mount — localStorage stays the offline fallback and every write
  // below still goes there first, unconditionally.
  useEffect(() => {
    if (!user || !loaded || syncedForUserId.current === user.id) return;
    syncedForUserId.current = user.id;

    (async () => {
      await migrateLocalStorageIfNeeded(user.id, loadProgress());
      const cloud = await pullCloudProgress(user.id);
      if (!cloud) return;
      applyCloudOnboardingState(cloud);
      const cloudPartial = cloudToProgressPartial(cloud);
      setProgress((prev) => {
        const next = { ...prev, ...cloudPartial };
        saveProgress(next);
        return next;
      });
    })();
  }, [user, loaded]);

  const update = useCallback((partial: Partial<UserProgress>) => {
    setProgress(prev => {
      const next = { ...prev, ...partial };
      saveProgress(next);
      if (user) void pushProfile(user.id, next);
      return next;
    });
  }, [user]);

  const completeLesson = useCallback((lessonId: string, xpEarned: number) => {
    setProgress(prev => {
      const today = getToday();
      const alreadyCompleted = prev.completedLessons.includes(lessonId);
      const newXp = prev.xp + (alreadyCompleted ? Math.floor(xpEarned / 2) : xpEarned);

      let newStreak = prev.streak;
      let newLongestStreak = prev.longestStreak;
      if (prev.lastActiveDate !== today) {
        newStreak = isYesterday(prev.lastActiveDate) || !prev.lastActiveDate
          ? prev.streak + 1
          : 1;
        newLongestStreak = Math.max(newLongestStreak, newStreak);
      }

      const next: UserProgress = {
        ...prev,
        completedLessons: alreadyCompleted
          ? prev.completedLessons
          : [...prev.completedLessons, lessonId],
        xp: newXp,
        streak: newStreak,
        longestStreak: newLongestStreak,
        lastActiveDate: today,
        lessonsCompletedToday: prev.lastActiveDate === today
          ? prev.lessonsCompletedToday + 1
          : 1,
      };
      saveProgress(next);
      if (user) {
        void pushLessonProgress(user.id, lessonId, alreadyCompleted ? undefined : xpEarned);
        void pushProfile(user.id, next);
      }
      return next;
    });
  }, [user]);

  /**
   * Finishing today's mixed session (Etappe 2) — the primary way streak
   * builds going forward. Idempotent per day: calling it twice on the
   * same date only credits XP once, streak isn't double-incremented.
   */
  const completeSession = useCallback((xpEarned: number) => {
    setProgress((prev) => {
      const today = getToday();
      if (prev.lastSessionCompletedDate === today) {
        // Already credited today — still bank any extra XP, no streak change.
        const next: UserProgress = { ...prev, xp: prev.xp + xpEarned };
        saveProgress(next);
        if (user) void pushProfile(user.id, next);
        return next;
      }

      const newStreak = isYesterday(prev.lastActiveDate) || !prev.lastActiveDate
        ? prev.streak + 1
        : prev.lastActiveDate === today
          ? prev.streak
          : 1;
      const newLongestStreak = Math.max(prev.longestStreak, newStreak);

      const next: UserProgress = {
        ...prev,
        xp: prev.xp + xpEarned,
        streak: newStreak,
        longestStreak: newLongestStreak,
        lastActiveDate: today,
        lastSessionCompletedDate: today,
      };
      saveProgress(next);
      if (user) void pushProfile(user.id, next);
      return next;
    });
  }, [user]);

  const recordQuizAnswer = useCallback((correct: boolean) => {
    setProgress(prev => {
      const next: UserProgress = {
        ...prev,
        totalQuestionsAnswered: prev.totalQuestionsAnswered + 1,
        totalCorrectAnswers: prev.totalCorrectAnswers + (correct ? 1 : 0),
      };
      saveProgress(next);
      return next;
    });
  }, []);

  /**
   * Record a graded answer for spaced-repetition scheduling.
   * Accepts either a boolean (correct/wrong from lesson quiz) or
   * a Quality rating 0-5 (from Anki-style review).
   * Upserts the ReviewCard for this questionId.
   */
  const recordAnswer = useCallback(
    (questionId: string, lessonId: string, grade: boolean | Quality) => {
      setProgress(prev => {
        const today = getToday();
        const existing = prev.reviewCards.find(c => c.questionId === questionId);

        let updatedCard: ReviewCard;
        let isCorrect: boolean;

        if (typeof grade === 'boolean') {
          // Legacy boolean grading from lesson quiz
          isCorrect = grade;
          if (existing) {
            updatedCard = sm2(existing, grade ? QUALITY_GOOD : (0 as Quality));
          } else {
            updatedCard = createReviewCard(questionId, lessonId, grade);
          }
        } else {
          // SM-2 quality rating from Anki-style review
          isCorrect = grade >= 3;
          if (existing) {
            updatedCard = sm2(existing, grade);
          } else {
            updatedCard = createReviewCard(questionId, lessonId, isCorrect);
          }
        }

        const nextCards = upsertCard(prev.reviewCards, updatedCard);

        // Track wrong answers today — reset list at day boundary
        const wrongList =
          prev.lastReviewDate === today ? prev.wrongAnswersToday : [];
        const nextWrong = isCorrect
          ? wrongList.filter(id => id !== questionId)
          : wrongList.includes(questionId)
            ? wrongList
            : [...wrongList, questionId];

        const next: UserProgress = {
          ...prev,
          reviewCards: nextCards,
          wrongAnswersToday: nextWrong,
          lastReviewDate: today,
          totalQuestionsAnswered: prev.totalQuestionsAnswered + 1,
          totalCorrectAnswers: prev.totalCorrectAnswers + (isCorrect ? 1 : 0),
        };
        saveProgress(next);
        return next;
      });
    },
    [],
  );

  // NOTE: `trackLessonIds` / `reviewCount` / `getReviewCount` used to live here
  // but pulled the full 500 KB content bundle into every caller. They now live
  // in the `useReviewStats` hook, which only the Home and Review pages import.

  const recordQuizScore = useCallback((lessonId: string, score: number, total: number) => {
    setProgress(prev => {
      const existing = prev.completedQuizzes[lessonId];
      const pct = Math.round((score / total) * 100);
      const bestScore = Math.max(existing?.bestScore ?? 0, pct);
      const attempts = (existing?.attempts ?? 0) + 1;
      const next: UserProgress = {
        ...prev,
        completedQuizzes: {
          ...prev.completedQuizzes,
          [lessonId]: { score: pct, bestScore, attempts },
        },
      };
      saveProgress(next);
      if (user) void pushLessonProgress(user.id, lessonId, 0, bestScore, attempts);
      return next;
    });
  }, [user]);

  const resetProgress = useCallback(() => {
    const fresh = { ...DEFAULT_PROGRESS };
    saveProgress(fresh);
    setProgress(fresh);
  }, []);

  const level = getLevelForXp(progress.xp);

  return {
    progress,
    loaded,
    level,
    update,
    completeLesson,
    completeSession,
    recordQuizAnswer,
    recordAnswer,
    recordQuizScore,
    resetProgress,
    t: (en: string, de: string) => progress.language === 'de' ? de : en,
  };
}
