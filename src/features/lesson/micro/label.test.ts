import { describe, expect, it } from 'vitest';
import { plainLabel, titleCase } from './label';

describe('plainLabel', () => {
  it('drops internal codes and middots', () => {
    expect(plainLabel('K3 · BLOCK A · ACCOUNTING')).toBe('Superday: ACCOUNTING');
    expect(plainLabel('K2 · BLOCK B · EV & MULTIPLES')).toBe('Interview-Logik: EV & MULTIPLES');
    expect(plainLabel('Block A · Accounting, Advanced')).toBe('Accounting, Advanced');
    expect(plainLabel('FALL · BOULDERHALLE ÜBERHANG')).toBe('FALL: BOULDERHALLE ÜBERHANG');
    expect(plainLabel('Wiederholung')).toBe('Wiederholung');
  });
});

describe('titleCase', () => {
  it('keeps finance acronyms upper case', () => {
    expect(titleCase('EV & MULTIPLES')).toBe('EV & Multiples');
    expect(titleCase('M&A')).toBe('M&A');
    expect(titleCase('FIT & MOCK')).toBe('Fit & Mock');
  });
});
