import { describe, expect, it } from 'vitest';
import { computeNextState } from './engine';
import { daysForStage, MAX_STAGE, WRONG_RESET_DAYS, PARTIAL_RECHECK_DAYS } from './config';

function daysFromNow(iso: string): number {
  return Math.round((new Date(iso).getTime() - Date.now()) / 86_400_000);
}

describe('computeNextState', () => {
  it('advances one stage on a correct answer, using the category ladder', () => {
    const next = computeNextState(0, 'correct', 'k1');
    expect(next.stage).toBe(1);
    expect(daysFromNow(next.nextDueAt)).toBe(daysForStage('k1', 1));
    expect(next.status).toBe('learning');
  });

  it('resets to stage 0, due tomorrow, on a wrong answer in every category', () => {
    for (const category of ['k1', 'k2', 'k3'] as const) {
      const next = computeNextState(4, 'wrong', category);
      expect(next.stage).toBe(0);
      expect(daysFromNow(next.nextDueAt)).toBe(WRONG_RESET_DAYS);
    }
  });

  it('keeps the stage and re-checks soon on a partial answer', () => {
    const next = computeNextState(2, 'partial', 'k2');
    expect(next.stage).toBe(2);
    expect(daysFromNow(next.nextDueAt)).toBe(PARTIAL_RECHECK_DAYS);
  });

  it('caps at the maintenance stage and marks the concept mastered', () => {
    const next = computeNextState(MAX_STAGE, 'correct', 'k3');
    expect(next.stage).toBe(MAX_STAGE);
    expect(next.status).toBe('mastered');
  });

  it('gives K3 tighter intervals than K1', () => {
    expect(daysForStage('k3', 3)).toBeLessThan(daysForStage('k1', 3));
  });
});
