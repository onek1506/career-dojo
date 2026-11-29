const BASE_XP_PER_QUESTION = 10;
const CONSOLATION_XP = 1;

/**
 * Decide XP and streak eligibility for a single quiz answer.
 * - First-try correct → full XP, counts for streak
 * - Later-try correct → half XP, does NOT count for streak
 * - Wrong (final) → consolation 1 XP, does NOT count for streak
 */
export function calculateQuizXp(
  correct: boolean,
  attempts: number,
  baseXp: number = BASE_XP_PER_QUESTION
): { xpEarned: number; countsForStreak: boolean } {
  if (!correct) {
    return { xpEarned: CONSOLATION_XP, countsForStreak: false };
  }
  if (attempts <= 1) {
    return { xpEarned: baseXp, countsForStreak: true };
  }
  return { xpEarned: Math.floor(baseXp / 2), countsForStreak: false };
}
