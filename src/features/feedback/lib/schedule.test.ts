import { describe, expect, it } from 'vitest';
import { shouldAskFeedback } from './schedule';

const now = new Date('2026-12-10T12:00:00Z');

describe('shouldAskFeedback', () => {
  it('asks after a good lesson when never asked before', () => {
    expect(shouldAskFeedback({ lastAsked: null, dismissals: 0 }, true, now)).toBe(true);
  });
  it('never asks after a lesson that went badly', () => {
    expect(shouldAskFeedback({ lastAsked: null, dismissals: 0 }, false, now)).toBe(false);
  });
  it('waits a few days between asks', () => {
    expect(shouldAskFeedback({ lastAsked: '2026-12-09T12:00:00Z', dismissals: 0 }, true, now)).toBe(false);
    expect(shouldAskFeedback({ lastAsked: '2026-12-06T12:00:00Z', dismissals: 0 }, true, now)).toBe(true);
  });
  it('stops after three dismissals', () => {
    expect(shouldAskFeedback({ lastAsked: null, dismissals: 3 }, true, now)).toBe(false);
  });
});
