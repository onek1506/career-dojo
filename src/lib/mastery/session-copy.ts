/** Headline for today's session: "2 Wiederholungen + eine neue Lektion" etc. Pure, no I/O. */
export function describeTodaySession(dueCount: number, hasNewLesson: boolean): string {
  const reviews = `${dueCount} Wiederholung${dueCount === 1 ? '' : 'en'}`;
  if (dueCount > 0 && hasNewLesson) return `${reviews} + eine neue Lektion`;
  if (dueCount > 0) return reviews;
  if (hasNewLesson) return 'Eine neue Lektion';
  return 'Heute ist nichts fällig';
}
