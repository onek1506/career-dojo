import type { StreakStatus } from './user-state';

export interface MessageContext {
  streakStatus: StreakStatus;
  streakDays: number;
  daysUntilInterview: number | null;
  completedCount: number;
  lastLessonTitle?: string;
}

/**
 * Marcus speaks on Home only when he has something specific to say: a
 * comeback after a break or the last two weeks before the interview.
 * Otherwise null, and Home shows just the task.
 */
export function getMarcusDailyMessage(ctx: MessageContext): string | null {
  const { streakStatus, daysUntilInterview, completedCount } = ctx;

  if (daysUntilInterview !== null && daysUntilInterview >= 0) {
    if (daysUntilInterview <= 3) {
      const unit = daysUntilInterview === 1 ? 'Tag' : 'Tage';
      return `Noch ${daysUntilInterview} ${unit}. Keine neuen Themen mehr, nur wiederholen, was du schon kannst.`;
    }
    if (daysUntilInterview <= 14) {
      return `Noch ${daysUntilInterview} Tage. Jetzt zählen die Themen, bei denen du noch unsicher bist.`;
    }
  }

  if (streakStatus === 'broken' && completedCount > 0) {
    return daysUntilInterview !== null && daysUntilInterview > 0
      ? `Willkommen zurück. Bis zum Interview sind es ${daysUntilInterview} Tage, genug für einen ruhigen Wiedereinstieg.`
      : 'Willkommen zurück. Eine kurze Session reicht, um wieder reinzukommen.';
  }

  return null;
}
