'use client';

import { useRef, useState, type ReactNode } from 'react';
import { useLessonGuide, PhaseLine, GuidePanel } from './LessonGuide';
import { useSwipeNavigation } from '@/lib/hooks/useSwipeNavigation';

export interface LessonLayoutProps {
  currentStep: number;
  totalSteps: number;
  onBack: () => void;
  footer: ReactNode;
  children: ReactNode;
}

const mono = 'font-[family-name:var(--font-is-mono)]';
const sans = 'font-[family-name:var(--font-is-sans)]';

/**
 * Lesson frame. Header: "Pause" (keeps your place), back, page number, and
 * the phase line that opens the guide. The guide is a bottom sheet on phones
 * and a right-hand column on large screens; it starts closed on every slide
 * (this component remounts per slide), so it never lingers over new content.
 * Without a guide provider (e.g. the review session) a thin progress bar
 * stands in for the phase line.
 */
export default function LessonLayout({ currentStep, totalSteps, onBack, footer, children }: LessonLayoutProps) {
  const guide = useLessonGuide();
  const [guideOpen, setGuideOpen] = useState(false);
  const progress = Math.min(100, Math.max(0, (currentStep / totalSteps) * 100));
  const stepLabel = `${currentStep} / ${totalSteps}`;

  const footerRef = useRef<HTMLDivElement>(null);
  const swipeHandlers = useSwipeNavigation({
    onSwipeForward: () => {
      const btn = footerRef.current?.querySelector<HTMLButtonElement>('button:not(:disabled)');
      btn?.click();
    },
    onSwipeBack: onBack,
  });

  return (
    <div
      className="h-screen flex flex-col"
      style={{
        background: 'var(--is-bg-primary)',
        color: 'var(--is-text-primary)',
        paddingTop: 'env(safe-area-inset-top)',
      }}
      onTouchStart={swipeHandlers.onTouchStart}
      onTouchEnd={swipeHandlers.onTouchEnd}
    >
      <header className="flex-shrink-0 border-b border-is-bg-border px-4 sm:px-6">
        <div className="h-12 flex items-center justify-between gap-4">
          {guide ? (
            <button
              type="button"
              onClick={guide.onPause}
              className={`${sans} min-h-[44px] text-sm text-is-text-secondary hover:text-is-text-primary`}
            >
              Pause
            </button>
          ) : (
            <span />
          )}
          <div className="flex items-center gap-4">
            {currentStep > 1 && (
              <button
                type="button"
                onClick={onBack}
                className={`${sans} min-h-[44px] text-sm text-is-text-muted hover:text-is-text-primary`}
              >
                Zurück
              </button>
            )}
            <span className={`${mono} text-xs text-is-text-muted tabular-nums`}>{stepLabel}</span>
          </div>
        </div>
        {guide ? (
          <PhaseLine guide={guide} open={guideOpen} onToggle={() => setGuideOpen((o) => !o)} />
        ) : (
          <div className="h-[2px] mb-3 bg-is-bg-border overflow-hidden">
            <div
              className="h-full bg-is-text-secondary transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
              role="progressbar"
              aria-valuenow={Math.round(progress)}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </div>
        )}
      </header>

      <div className="flex-1 flex overflow-hidden relative">
        <main className="flex-1 overflow-y-auto">
          <div className="min-h-full max-w-2xl mx-auto px-4 sm:px-6 py-6 sm:py-8 lg:py-12 flex flex-col [&>*]:flex-1">
            {children}
          </div>
        </main>

        {guide && guideOpen && (
          <>
            {/* Phone: dim the lesson behind the sheet; tap outside closes. */}
            <button
              type="button"
              aria-label="Leitfaden schließen"
              onClick={() => setGuideOpen(false)}
              className="lg:hidden fixed inset-0 z-30 bg-is-bg-primary/60"
            />
            <aside
              id="lesson-guide"
              aria-label="Leitfaden"
              className="fixed inset-x-0 bottom-0 z-40 max-h-[65vh] overflow-y-auto border-t border-is-bg-border bg-is-bg-primary rounded-t-xl lg:static lg:z-auto lg:max-h-none lg:w-80 lg:flex-shrink-0 lg:rounded-none lg:border-t-0 lg:border-l"
            >
              <GuidePanel guide={guide} onClose={() => setGuideOpen(false)} />
            </aside>
          </>
        )}
      </div>

      {footer && (
        <footer
          className="flex-shrink-0 border-t border-is-bg-border"
          style={{ background: 'var(--is-bg-primary)', paddingBottom: 'env(safe-area-inset-bottom)' }}
        >
          <div ref={footerRef} className="max-w-2xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
            {footer}
          </div>
        </footer>
      )}
    </div>
  );
}
