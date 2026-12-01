// Human-readable content report: `npm run check:content`.
// Errors fail the run (exit 1); warnings are shown for cleanup.
// Structure (validate.ts) first, then style (style.ts) as a compact summary.

import { MICRO_LESSONS } from '@/features/lesson/micro/registry';
import { RECALL_BANK } from '@/content/recall-bank';
import { LESSON_REGISTRY } from '@/features/home/lib/lesson-registry';
import { validateLessons } from '@/lib/content/validate';
import { checkStyle } from '@/lib/content/style';
import { readStaticLessonIds } from '@/lib/content/static-lessons';

const structure = validateLessons(
  MICRO_LESSONS,
  Object.keys(RECALL_BANK),
  LESSON_REGISTRY.map((entry) => entry.route),
  readStaticLessonIds(),
);
const style = checkStyle(MICRO_LESSONS);
const issues = [...structure, ...style];

const errors = issues.filter((i) => i.level === 'error');
const structureWarnings = structure.filter((i) => i.level === 'warning');
const styleWarnings = style.filter((i) => i.level === 'warning');

for (const i of errors) console.log(`FEHLER   ${i.lessonId}: ${i.message}`);
for (const i of structureWarnings) console.log(`Hinweis  ${i.lessonId}: ${i.message}`);
if (styleWarnings.length > 0 && process.argv.includes('--style')) {
  for (const i of styleWarnings) console.log(`Stil     ${i.lessonId}: ${i.message.replace(/^Stil: /, '')}`);
}

const styleLessons = new Set(styleWarnings.map((i) => i.lessonId)).size;
console.log(
  `\n${Object.keys(MICRO_LESSONS).length} Lektionen geprüft · ${errors.length} Fehler · ${structureWarnings.length} Hinweise` +
    ` · Stil-Hinweise in ${styleLessons} Lektionen${styleLessons > 0 ? ' (Details: npm run check:content -- --style)' : ''}`,
);
process.exit(errors.length > 0 ? 1 : 0);
