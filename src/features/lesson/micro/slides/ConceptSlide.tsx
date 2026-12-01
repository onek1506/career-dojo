'use client';

import { plainLabel } from '../label';
import LessonLayout from '../../LessonLayout';
import LessonFooterCTA from '../../LessonFooterCTA';
import MarcusNote from '../../MarcusNote';
import { playClickSound } from '@/lib/sounds';
import { rich } from '../rich';
import type { ConceptSlide as ConceptSlideData } from '../types';

interface Props {
  slide: ConceptSlideData;
  currentStep: number;
  totalSteps: number;
  onBack: () => void;
  onNext: () => void;
}

export default function ConceptSlide({ slide, currentStep, totalSteps, onBack, onNext }: Props) {
  const handleNext = () => {
    playClickSound();
    onNext();
  };

  return (
    <LessonLayout
      currentStep={currentStep}
      totalSteps={totalSteps}
      onBack={onBack}
      footer={<LessonFooterCTA onClick={handleNext} label="Weiter" />}
    >
      <div className="flex flex-col gap-5">
        {slide.eyebrow && (
          <span className="font-[family-name:var(--font-is-mono)] text-xs text-is-text-muted tracking-wider uppercase">
            {plainLabel(slide.eyebrow)}
          </span>
        )}

        <h2 className="font-[family-name:var(--font-is-serif)] text-xl sm:text-3xl font-medium text-is-text-primary leading-tight">
          {slide.heading}
        </h2>

        <div className="flex flex-col gap-3">
          {slide.paragraphs.map((p, i) => (
            <p
              key={i}
              className="font-[family-name:var(--font-is-sans)] text-[17px] text-is-text-secondary leading-[1.6] max-w-[65ch]"
            >
              {rich(p)}
            </p>
          ))}
        </div>

        {slide.mono && (
          <pre className="bg-is-bg-secondary border border-is-bg-border rounded-lg p-4 overflow-x-auto font-[family-name:var(--font-is-mono)] text-xs sm:text-sm text-is-text-primary leading-relaxed whitespace-pre w-fit max-w-full">
            {/* Rule lines (─) render as a real border: the glyph is not in the
                loaded font subset and the fallback font draws it too wide. */}
            {slide.mono.split('\n').map((line, i) =>
              /^─+$/.test(line.trim()) ? (
                <span key={i} aria-hidden className="block border-t border-is-text-muted my-1" />
              ) : (
                <span key={i} className="block">
                  {line || ' '}
                </span>
              ),
            )}
          </pre>
        )}

        {slide.marcus && (
          <MarcusNote tone="gentle" subject={slide.marcus.subject} body={rich(slide.marcus.body)} />
        )}
      </div>
    </LessonLayout>
  );
}
