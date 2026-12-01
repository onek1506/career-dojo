'use client';

import Link from 'next/link';
import OnboardingLayout from '../OnboardingLayout';
import LessonFooterCTA from '@/features/lesson/LessonFooterCTA';
import MarcusNote from '@/features/lesson/MarcusNote';
import type { OnboardingSlideProps } from '../types';

// For people who are not (yet) aiming at banking. The former "remind me" email
// field stored addresses only in the browser and never sent anything, so it was
// replaced by an honest way in: the beginner lessons are open to everyone.

const POINTS = [
  'Investmentbanken beraten Unternehmen bei Käufen, Verkäufen und bei der Beschaffung von Kapital.',
  'Analysten liefern die Zahlen dahinter: Bewertungen, Fusionsmodelle, Finanzierungen.',
  'Interviews prüfen genau dieses Handwerk: Accounting, Bewertung und die Mechanik von Übernahmen.',
];

export default function K4Orientation({ currentStep, totalSteps, onBack, onNext }: OnboardingSlideProps) {
  return (
    <OnboardingLayout
      currentStep={currentStep}
      totalSteps={totalSteps}
      onBack={onBack}
      showProgress={false}
      footer={<LessonFooterCTA onClick={onNext} label="Verstanden" />}
    >
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h2 className="font-[family-name:var(--font-is-serif)] text-3xl text-is-text-primary leading-tight">
            Investment Banking in drei Sätzen
          </h2>
          <ul className="flex flex-col gap-2">
            {POINTS.map((point) => (
              <li
                key={point}
                className="font-[family-name:var(--font-is-sans)] text-is-text-primary leading-relaxed pl-4 border-l-2 border-is-bg-border"
              >
                {point}
              </li>
            ))}
          </ul>
        </div>

        <MarcusNote body="Career Dojo ist für Leute gebaut, die sich bald bewerben. Die Grundlagen helfen aber jedem, der Zahlen von Unternehmen verstehen will. Schau rein, ganz ohne Verpflichtung." />

        <Link
          href="/lesson/k1-start-jahreskarte"
          className="self-start min-h-[44px] flex items-center font-[family-name:var(--font-is-sans)] text-sm text-is-text-primary underline underline-offset-4"
        >
          Mit der ersten Lektion anfangen
        </Link>
      </div>
    </OnboardingLayout>
  );
}
