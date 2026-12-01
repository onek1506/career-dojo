import { readdirSync } from 'node:fs';
import { join } from 'node:path';

/** Lesson ids with their own bespoke page folder under src/app/lesson (Node-only; used by checks). */
export function readStaticLessonIds(projectRoot: string = process.cwd()): string[] {
  return readdirSync(join(projectRoot, 'src', 'app', 'lesson'), { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith('['))
    .map((d) => d.name);
}
