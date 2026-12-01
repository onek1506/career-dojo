import { MICRO_LESSONS } from '@/features/lesson/micro/registry';
import type { MicroLessonData, MiniCheckSlide } from '@/features/lesson/micro/types';
import type { EntryQuestionData } from '../EntryQuestion';

// "Challenge a friend": any static multiple-choice question with per-option
// feedback can be shared as /q/<question id>. The friend answers it like the
// landing question and can continue into the lesson it belongs to.

type Shareable = MiniCheckSlide & {
  prompt: string;
  options: string[];
  correctIndex: number;
  optionFeedback: string[];
};

function isShareable(slide: MicroLessonData['slides'][number]): slide is Shareable {
  return (
    slide.kind === 'minicheck' &&
    !slide.generate &&
    Boolean(slide.prompt) &&
    Boolean(slide.options?.length) &&
    slide.correctIndex !== undefined &&
    slide.optionFeedback?.length === slide.options?.length
  );
}

function levelOf(lessonId: string): EntryQuestionData['level'] {
  if (lessonId.startsWith('k2-')) return 'k2';
  if (lessonId.startsWith('k3-')) return 'k3';
  return 'k1';
}

/** The first shareable question of a lesson, if it has one. */
export function shareableQuestionId(lesson: MicroLessonData): string | null {
  const slide = lesson.slides.find(isShareable);
  return slide ? slide.id : null;
}

export function findSharedQuestion(id: string): (EntryQuestionData & { lessonTitle: string }) | null {
  for (const lesson of Object.values(MICRO_LESSONS)) {
    const slide = lesson.slides.find((s) => isShareable(s) && s.id === id);
    if (slide && isShareable(slide)) {
      return {
        level: levelOf(lesson.id),
        label: lesson.titleDe,
        lessonId: lesson.id,
        lessonTitle: lesson.titleDe,
        slideId: slide.id,
        prompt: slide.prompt,
        options: slide.options,
        correctIndex: slide.correctIndex,
        optionFeedback: slide.optionFeedback,
      };
    }
  }
  return null;
}

export function allSharedQuestionIds(): string[] {
  return Object.values(MICRO_LESSONS).flatMap((lesson) => lesson.slides.filter(isShareable).map((s) => s.id));
}
