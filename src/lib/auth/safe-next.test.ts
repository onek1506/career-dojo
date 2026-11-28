import { describe, expect, it } from 'vitest';
import { safeNext } from './safe-next';

describe('safeNext', () => {
  it.each([
    ['/lesson/k1-acc-2-income-statement', '/lesson/k1-acc-2-income-statement'],
    ['/ok?x=1#y', '/ok?x=1#y'],
  ])('keeps internal path %s', (input, expected) => {
    expect(safeNext(input)).toBe(expected);
  });

  it.each([null, '', 'https://evil.com', '//evil.com', '/\\evil.com', 'javascript:alert(1)', '/a\nb'])(
    'falls back for %j',
    (input) => {
      expect(safeNext(input)).toBe('/course');
    },
  );

  it('uses a custom fallback', () => {
    expect(safeNext('https://evil.com', '/home')).toBe('/home');
  });
});
