// Right-aligns calculation blocks (`mono:` template strings with a ─ rule line)
// in all lesson files: `npm run format:blocks`. A block is only rewritten when
// every line splits into "label  value" (two or more spaces before the value),
// so tables with several columns are left alone. Pairs with the style check
// (isAlignedBlock), which flags blocks that are still ragged.

import fs from 'node:fs';
import path from 'node:path';

const DIR = path.join('src', 'content', 'lessons');
const BLOCK = /mono: `([^`]*─[^`]*)`/g;
const LINE = /^(.*?\S)\s{2,}([−+\-]?\s?[\d.,]+(?:\s?%)?)$/;

function formatBlock(block: string): string | null {
  const lines = block.split('\n');
  const parsed = lines.map((line) => {
    if (/^─+$/.test(line.trim())) return { rule: true as const };
    const m = LINE.exec(line.trimEnd());
    return m ? { rule: false as const, label: m[1], value: m[2] } : null;
  });
  if (parsed.some((p) => p === null)) return null;
  const rows = parsed.filter((p): p is { rule: false; label: string; value: string } => p !== null && !p.rule);
  const width = Math.max(...rows.map((r) => [...r.label].length + 2 + [...r.value].length));
  return parsed
    .map((p) => {
      if (!p || p.rule) return '─'.repeat(width);
      const gap = width - [...p.label].length - [...p.value].length;
      return p.label + ' '.repeat(gap) + p.value;
    })
    .join('\n');
}

let changed = 0;
for (const file of fs.readdirSync(DIR).filter((f) => f.endsWith('.ts'))) {
  const p = path.join(DIR, file);
  const src = fs.readFileSync(p, 'utf8');
  const eol = src.includes('\r\n') ? '\r\n' : '\n';
  const next = src.replace(/\r\n/g, '\n').replace(BLOCK, (whole, body: string) => {
    const formatted = formatBlock(body);
    return formatted === null ? whole : `mono: \`${formatted}\``;
  });
  if (next !== src.replace(/\r\n/g, '\n')) {
    fs.writeFileSync(p, next.replace(/\n/g, eol));
    changed++;
    console.log(`formatted ${file}`);
  }
}
console.log(`${changed} Datei(en) angepasst.`);
