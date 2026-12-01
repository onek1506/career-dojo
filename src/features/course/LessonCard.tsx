'use client';

import type { LessonEntry } from '@/features/home/lib/lesson-registry';
import type { LessonState } from '@/features/course/lib/course-utils';

interface LessonCardProps {
  lesson: LessonEntry;
  state: LessonState;
  /** The one lesson to do next: the only orange element on the course page. */
  isNext: boolean;
  onClick: () => void;
}

const mono = 'font-[family-name:var(--font-is-mono)]';
const serif = 'font-[family-name:var(--font-is-serif)]';
const sans = 'font-[family-name:var(--font-is-sans)]';

/**
 * One station on the course line. A small square on the line marks the
 * state: filled off-white = done, orange = next, outline = open, faint = locked.
 */
export default function LessonCard({ lesson, state, isNext, onClick }: LessonCardProps) {
  const marker =
    state === 'completed'
      ? 'bg-is-text-primary border-is-text-primary'
      : isNext
        ? 'bg-is-accent border-is-accent'
        : state === 'locked'
          ? 'border-is-bg-border'
          : 'border-is-text-muted';

  const body = (
    <>
      <span
        aria-hidden
        className={`absolute -left-[5px] top-[1.35rem] w-[9px] h-[9px] border ${marker}`}
      />
      <span className="flex flex-col gap-0.5 min-w-0">
        {isNext && <span className={`${sans} text-xs text-is-accent`}>Als Nächstes</span>}
        <span
          className={`${serif} leading-snug ${isNext ? 'text-2xl text-is-text-primary' : 'text-lg'} ${
            state === 'completed' ? 'text-is-text-secondary' : state === 'locked' ? 'text-is-text-muted' : 'text-is-text-primary'
          }`}
        >
          {lesson.title}
        </span>
      </span>
      <span className={`${mono} text-xs text-is-text-muted tabular-nums shrink-0`}>
        {state === 'completed' ? 'erledigt' : `${lesson.duration} Min`}
      </span>
    </>
  );

  const cls = 'relative flex items-start justify-between gap-4 pl-6 py-3 min-h-[44px] w-full text-left';

  if (state === 'locked') {
    return (
      <div className={`${cls} opacity-50`} aria-disabled="true">
        {body}
      </div>
    );
  }
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={state === 'completed' ? `Lektion „${lesson.title}“ wiederholen` : `Lektion „${lesson.title}“ starten`}
      className={`${cls} group hover:bg-is-bg-secondary transition-colors`}
    >
      {body}
    </button>
  );
}
