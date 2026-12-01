/**
 * Lesson data writes labels as "K3 · BLOCK A · ACCOUNTING". Rows of middots read
 * as template output, so labels are shown as plain text instead:
 * "K3, BLOCK A: ACCOUNTING", "FALL: BOULDERHALLE ÜBERHANG".
 */
export function plainLabel(label: string): string {
  const parts = label.split(/\s*·\s*/).filter(Boolean);
  if (parts.length < 2) return label;
  return `${parts.slice(0, -1).join(', ')}: ${parts[parts.length - 1]}`;
}
