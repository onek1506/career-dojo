'use client';

import LessonCard from './LessonCard';
import { LEVEL_NAMES, labelParts, titleCase } from '@/features/lesson/micro/label';
import { getLessonState, type ModuleGroup } from '@/features/course/lib/course-utils';

interface ModuleSectionProps {
  module: ModuleGroup;
  completedIds: string[];
  nextLessonId: string | null;
  onLessonClick: (route: string) => void;
}

/**
 * "MODUL 01 · ACCOUNTING" → { number: "Modul 01", name: "Accounting" }
 * "K3 · BLOCK A · ACCOUNTING" → { number: "Superday", name: "Accounting" }
 */
function splitModuleLabel(label: string): { number: string; name: string } {
  const parts = labelParts(label);
  if (parts.length < 2) return { number: '', name: titleCase(parts[0] ?? label) };
  const head = parts[0];
  const number = Object.values(LEVEL_NAMES).includes(head) ? head : titleCase(head);
  return { number, name: titleCase(parts.slice(1).join(', ')) };
}

export default function ModuleSection({
  module,
  completedIds,
  nextLessonId,
  onLessonClick,
}: ModuleSectionProps) {
  const { number, name } = splitModuleLabel(module.moduleLabel);
  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="flex items-baseline gap-3">
          {number && (
            <span className="font-[family-name:var(--font-is-mono)] text-xs text-is-text-muted">
              {number}
            </span>
          )}
          <span className="font-[family-name:var(--font-is-serif)] text-2xl text-is-text-primary">
            {name}
          </span>
        </h2>
        <span className="font-[family-name:var(--font-is-mono)] text-xs text-is-text-muted tabular-nums">
          {module.completedCount} / {module.totalCount}
        </span>
      </div>
      <div className="ml-1 border-l border-is-bg-border flex flex-col">
        {module.lessons.map((lesson, i) => (
          <LessonCard
            key={lesson.id}
            lesson={lesson}
            state={getLessonState(lesson.id, i, module.lessons, completedIds)}
            isNext={lesson.id === nextLessonId}
            onClick={() => onLessonClick(lesson.route)}
          />
        ))}
      </div>
    </section>
  );
}
