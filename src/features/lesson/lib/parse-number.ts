/** Parses German-style number input: "2.500", "2 500 €", "−6", "1,5". */
export function parseGermanNumber(raw: string): number | null {
  const cleaned = raw
    .replace(/[€%\s]/g, '')
    .replace(/[−–]/g, '-')
    .replace(/\.(?=\d{3}(\D|$))/g, '')
    .replace(',', '.');
  if (cleaned === '' || cleaned === '-') return null;
  const value = Number(cleaned);
  return Number.isFinite(value) ? value : null;
}
