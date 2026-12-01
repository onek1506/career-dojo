// ============================================================
// Dojo belts: a visible rank derived from the readiness score.
// Judo order, drawn only from the design palette (white, gold-yellow,
// orange, black). A belt is never taken away: the highest belt ever
// reached is kept, so a dip in review does not demote anyone.
// ============================================================

export interface Belt {
  id: 'weiss' | 'gelb' | 'orange' | 'schwarz';
  name: string;
  minScore: number;
  color: string;
}

export const BELTS: Belt[] = [
  { id: 'weiss', name: 'Weißer Gürtel', minScore: 0, color: '#F5F5F0' },
  { id: 'gelb', name: 'Gelber Gürtel', minScore: 30, color: '#D4AF37' },
  { id: 'orange', name: 'Oranger Gürtel', minScore: 55, color: '#FF6B00' },
  { id: 'schwarz', name: 'Schwarzer Gürtel', minScore: 80, color: '#0A0A0B' },
];

/** Index of the belt a readiness score qualifies for. */
export function beltIndexForScore(score: number): number {
  let index = 0;
  BELTS.forEach((belt, i) => {
    if (score >= belt.minScore) index = i;
  });
  return index;
}

export interface BeltProgress {
  belt: Belt;
  /** True when this score reached a higher belt than ever before. */
  promoted: boolean;
  next: Belt | null;
}

/** Combines the current score with the highest belt reached so far (-1 = none recorded yet). */
export function resolveBelt(score: number, highestReached: number): BeltProgress {
  const current = beltIndexForScore(score);
  const index = Math.max(current, highestReached);
  return {
    belt: BELTS[index],
    promoted: current > highestReached && highestReached >= 0,
    next: BELTS[index + 1] ?? null,
  };
}

const STORAGE_KEY = 'career-dojo-belt';

export function readHighestBelt(): number {
  if (typeof window === 'undefined') return -1;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const n = raw === null ? -1 : Number(raw);
    return Number.isInteger(n) && n >= -1 && n < BELTS.length ? n : -1;
  } catch {
    return -1;
  }
}

export function writeHighestBelt(index: number): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(index));
  } catch {
    // Storage unavailable — belt simply is not remembered.
  }
}
