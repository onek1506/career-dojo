import { describe, expect, it } from 'vitest';
import { plainLabel } from './label';

describe('plainLabel', () => {
  it('turns middot rows into plain text', () => {
    expect(plainLabel('K3 · BLOCK A · ACCOUNTING')).toBe('K3, BLOCK A: ACCOUNTING');
    expect(plainLabel('FALL · BOULDERHALLE ÜBERHANG')).toBe('FALL: BOULDERHALLE ÜBERHANG');
    expect(plainLabel('Wiederholung')).toBe('Wiederholung');
  });
});
