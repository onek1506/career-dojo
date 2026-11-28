// Human-readable content report: `npm run check:content`.
// Errors fail the run (exit 1); warnings are shown for cleanup.

import { MICRO_LESSONS } from '@/components/lesson/micro/registry';
import { RECALL_BANK } from '@/lib/mastery/recall-bank';
import { LESSON_REGISTRY } from '@/lib/home/lesson-registry';
import { validateLessons } from '@/lib/content/validate';
import { readStaticLessonIds } from '@/lib/content/static-lessons';

const issues = validateLessons(
  MICRO_LESSONS,
  Object.keys(RECALL_BANK),
  LESSON_REGISTRY.map((entry) => entry.route),
  readStaticLessonIds(),
);

const errors = issues.filter((i) => i.level === 'error');
const warnings = issues.filter((i) => i.level === 'warning');

for (const i of errors) console.log(`FEHLER   ${i.lessonId}: ${i.message}`);
for (const i of warnings) console.log(`Hinweis  ${i.lessonId}: ${i.message}`);
console.log(
  `\n${Object.keys(MICRO_LESSONS).length} Lektionen geprüft · ${errors.length} Fehler · ${warnings.length} Hinweise`,
);

process.exit(errors.length > 0 ? 1 : 0);
