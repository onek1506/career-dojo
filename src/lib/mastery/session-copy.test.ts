import { describe, expect, it } from 'vitest';
import { describeTodaySession } from './session-copy';

describe('describeTodaySession', () => {
  it.each([
    [2, true, '2 Wiederholungen + eine neue Lektion'],
    [1, true, '1 Wiederholung + eine neue Lektion'],
    [3, false, '3 Wiederholungen'],
    [0, true, 'Eine neue Lektion'],
    [0, false, 'Heute ist nichts fällig'],
  ])('%i due, new lesson %s → %s', (due, hasNew, expected) => {
    expect(describeTodaySession(due, hasNew)).toBe(expected);
  });
});
