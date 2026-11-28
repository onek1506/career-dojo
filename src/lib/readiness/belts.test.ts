import { describe, expect, it } from 'vitest';
import { BELTS, beltIndexForScore, resolveBelt } from './belts';

describe('belts', () => {
  it('maps scores to belts in judo order', () => {
    expect(BELTS[beltIndexForScore(0)].id).toBe('weiss');
    expect(BELTS[beltIndexForScore(30)].id).toBe('gelb');
    expect(BELTS[beltIndexForScore(79)].id).toBe('orange');
    expect(BELTS[beltIndexForScore(80)].id).toBe('schwarz');
  });

  it('never takes a belt away', () => {
    const r = resolveBelt(10, 2); // score dropped back to white, orange was reached before
    expect(r.belt.id).toBe('orange');
    expect(r.promoted).toBe(false);
  });

  it('marks a promotion only when a higher belt than ever is reached', () => {
    expect(resolveBelt(40, 0).promoted).toBe(true);
    expect(resolveBelt(40, 1).promoted).toBe(false);
    expect(resolveBelt(40, -1).promoted).toBe(false); // first visit: no fanfare
  });

  it('names the next belt, none after black', () => {
    expect(resolveBelt(0, -1).next?.id).toBe('gelb');
    expect(resolveBelt(95, -1).next).toBeNull();
  });
});
