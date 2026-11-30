import { describe, expect, it } from 'vitest';
import { parseGermanNumber } from './parse-number';

describe('parseGermanNumber', () => {
  it('reads German thousands separators and decimal commas', () => {
    expect(parseGermanNumber('2.500')).toBe(2500);
    expect(parseGermanNumber('2 500 €')).toBe(2500);
    expect(parseGermanNumber('60.000')).toBe(60000);
    expect(parseGermanNumber('1,5')).toBe(1.5);
    expect(parseGermanNumber('2.500,5')).toBe(2500.5);
  });

  it('accepts typographic minus signs', () => {
    expect(parseGermanNumber('−6')).toBe(-6);
    expect(parseGermanNumber('-6')).toBe(-6);
  });

  it('returns null for empty or invalid input', () => {
    expect(parseGermanNumber('')).toBeNull();
    expect(parseGermanNumber('-')).toBeNull();
    expect(parseGermanNumber('abc')).toBeNull();
  });
});
