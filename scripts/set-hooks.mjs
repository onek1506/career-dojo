// Sets the opening text (hook slide, Marcus body) of many lessons at once from
// a JSON file { "<lesson file>": "<text>" }. Replaces only the hook's marcus
// block; idempotent. Story texts live in scripts/hooks/<level>.json.
// Usage: node scripts/set-hooks.mjs scripts/hooks/k3.json
import fs from 'node:fs';
import path from 'node:path';

const DIR = path.join('src', 'content', 'lessons');
const file = process.argv[2];
if (!file) throw new Error('Usage: node scripts/set-hooks.mjs <hooks.json>');
const hooks = JSON.parse(fs.readFileSync(file, 'utf8'));

let changed = 0;
for (const [lesson, body] of Object.entries(hooks)) {
  if (body.includes("'")) throw new Error(`ASCII apostrophe in ${lesson}, use typographic quotes`);
  const p = path.join(DIR, lesson);
  const raw = fs.readFileSync(p, 'utf8');
  const eol = raw.includes('\r\n') ? '\r\n' : '\n';
  const src = raw.replace(/\r\n/g, '\n');
  const hookAt = src.indexOf("kind: 'hook'");
  if (hookAt < 0) throw new Error(`no hook in ${lesson}`);
  const start = src.indexOf('marcus: {', hookAt);
  const end = src.indexOf('\n      },', start);
  if (start < 0 || end < 0) throw new Error(`no marcus block in ${lesson}`);
  const next = `${src.slice(0, start)}marcus: {\n        body: '${body}',${src.slice(end)}`;
  if (next !== src) {
    fs.writeFileSync(p, next.replace(/\n/g, eol));
    changed++;
  }
}
console.log(`${changed} Einstieg(e) aktualisiert.`);
