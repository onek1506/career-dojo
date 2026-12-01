'use client';

import { useRouter } from 'next/navigation';
import { useTodaySession } from '@/lib/mastery/today-session';
import { describeTodaySession } from '@/lib/mastery/session-copy';
import type { LessonResume } from '@/features/lesson/lib/resume';
import { getLessonById, type LessonEntry } from '@/features/home/lib/lesson-registry';

const mono = 'font-[family-name:var(--font-is-mono)]';
const serif = 'font-[family-name:var(--font-is-serif)]';
const sans = 'font-[family-name:var(--font-is-sans)]';

interface Props {
  resume: LessonResume | null;
  /** Learners with a level get the spaced-repetition session; others the next lesson. */
  useSession: boolean;
  nextLesson: LessonEntry | null;
}

interface Task {
  title: string;
  detail: string;
  cta: string;
  href: string | null;
}

/**
 * Home has one job: show today's single task and one button for it.
 * Priority: a paused lesson, then today's session (reviews + next lesson),
 * then the next lesson in the course.
 */
export default function TodayTask({ resume, useSession, nextLesson }: Props) {
  const router = useRouter();
  const today = useTodaySession();

  let task: Task;
  if (resume) {
    task = {
      title: resume.title,
      detail: `Pausiert bei Folie ${resume.step + 1} von ${resume.totalSteps}`,
      cta: 'Weitermachen',
      href: `/lesson/${resume.lessonId}`,
    };
  } else if (useSession && today.status !== 'unavailable') {
    const ready = today.status === 'ready';
    const due = ready ? today.session.recallConcepts.length : 0;
    const hasNew = ready ? Boolean(today.session.nextLessonId) : false;
    const nothingToDo = ready && due === 0 && !hasNew;
    const newLesson = ready && today.session.nextLessonId ? getLessonById(today.session.nextLessonId) : undefined;
    // Only a new lesson due: name it instead of the generic session line.
    const onlyNew = ready && due === 0 && newLesson;
    task = {
      title: !ready ? 'Wird zusammengestellt …' : onlyNew ? newLesson.titleDe : describeTodaySession(due, hasNew),
      detail: !ready
        ? ''
        : due > 0
          ? 'Erst wiederholen, was fällig ist, dann weiter im Stoff.'
          : onlyNew
            ? `Nächste Lektion · ${newLesson.duration} Minuten`
            : hasNew
              ? 'Nichts fällig. Weiter mit dem nächsten Schritt.'
              : 'Du bist auf dem aktuellen Stand.',
      cta: nothingToDo ? 'Zum Kurs' : 'Starten',
      href: !ready ? null : nothingToDo ? '/course' : '/session',
    };
  } else if (nextLesson) {
    task = {
      title: nextLesson.titleDe,
      detail: `Nächste Lektion · ${nextLesson.duration} Minuten`,
      cta: 'Lektion starten',
      href: nextLesson.route,
    };
  } else {
    task = {
      title: 'Alle verfügbaren Lektionen abgeschlossen.',
      detail: 'Neue Inhalte folgen. Bis dahin hält die Wiederholung dein Wissen frisch.',
      cta: 'Zum Kurs',
      href: '/course',
    };
  }

  return (
    <section className="flex flex-col gap-3">
      <span className={`${mono} text-xs text-is-text-muted`}>Heute</span>
      <h1 className={`${serif} text-4xl sm:text-5xl leading-[1.05] text-is-text-primary min-h-[1.05em]`}>
        {task.title}
      </h1>
      <p className={`${sans} text-base text-is-text-secondary min-h-[1.5rem]`}>{task.detail}</p>
      <button
        type="button"
        disabled={!task.href}
        onClick={() => task.href && router.push(task.href)}
        className={`${sans} mt-3 w-full min-h-[52px] rounded-lg bg-is-accent text-is-bg-primary font-semibold hover:bg-is-accent-hover transition-colors disabled:opacity-60`}
      >
        {task.cta}
      </button>
    </section>
  );
}
