'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { readResume, type LessonResume } from '@/lib/lesson/resume';

/** Shown on Home after "Pause" in a lesson: one line, one action. */
export default function ResumeLessonCard() {
  const [resume, setResume] = useState<LessonResume | null>(null);

  useEffect(() => {
    // localStorage is only readable after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setResume(readResume());
  }, []);

  if (!resume) return null;

  return (
    <Link
      href={`/lesson/${resume.lessonId}`}
      className="flex items-center justify-between gap-4 border-b border-is-bg-border pb-4 min-h-[44px] group"
    >
      <span className="flex flex-col gap-0.5">
        <span className="font-[family-name:var(--font-is-sans)] text-sm text-is-text-secondary">Pausiert</span>
        <span className="font-[family-name:var(--font-is-serif)] text-xl text-is-text-primary leading-tight">
          {resume.title}
        </span>
      </span>
      <span className="font-[family-name:var(--font-is-mono)] text-xs text-is-text-muted tabular-nums group-hover:text-is-text-primary whitespace-nowrap">
        Weiter bei {resume.step + 1} / {resume.totalSteps}
      </span>
    </Link>
  );
}
