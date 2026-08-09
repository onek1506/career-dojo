'use client';

// ============================================================
// Horizontal swipe-to-navigate for touch devices. Deliberately
// conservative about what counts as a swipe, for two reasons:
//
// 1. A swipe starting near the left screen edge is left alone — that's
//    iOS Safari's own system back-swipe gesture, and stealing it would
//    make the whole app feel broken on iPhone.
// 2. The gesture must be clearly horizontal (small vertical drift
//    relative to horizontal distance) so it never fights normal
//    vertical scrolling of the slide content.
// ============================================================

import { useRef, type TouchEvent } from 'react';

export interface SwipeNavigationOptions {
  /** Swipe left = move forward. */
  onSwipeForward?: () => void;
  /** Swipe right = move back. */
  onSwipeBack?: () => void;
  /** Ignore touches starting within this many px of the left edge (iOS back-gesture zone). */
  edgeExclusionPx?: number;
  /** Minimum horizontal travel to count as an intentional swipe. */
  minHorizontalPx?: number;
  /** Vertical drift must stay under this fraction of the horizontal distance. */
  maxVerticalRatio?: number;
}

export function useSwipeNavigation({
  onSwipeForward,
  onSwipeBack,
  edgeExclusionPx = 24,
  minHorizontalPx = 60,
  maxVerticalRatio = 0.5,
}: SwipeNavigationOptions) {
  const start = useRef<{ x: number; y: number } | null>(null);

  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    if (!t || t.clientX <= edgeExclusionPx) {
      // Leave the edge zone alone — iOS owns it for the back gesture.
      start.current = null;
      return;
    }
    start.current = { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (e: TouchEvent) => {
    const origin = start.current;
    start.current = null;
    if (!origin) return;
    const t = e.changedTouches[0];
    if (!t) return;

    const dx = t.clientX - origin.x;
    const dy = t.clientY - origin.y;
    if (Math.abs(dx) < minHorizontalPx) return; // too short — not a deliberate swipe
    if (Math.abs(dy) > Math.abs(dx) * maxVerticalRatio) return; // too vertical — likely a scroll

    if (dx < 0) onSwipeForward?.();
    else onSwipeBack?.();
  };

  return { onTouchStart, onTouchEnd };
}
