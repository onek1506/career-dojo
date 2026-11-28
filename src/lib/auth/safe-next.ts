const DEFAULT_TARGET = '/course';

/**
 * Sanitizes a post-login redirect target taken from a query parameter.
 * Only root-relative paths on this origin are allowed; anything that could
 * leave the site ("https://evil.com", "//evil.com", "/\evil.com", control
 * characters) falls back to the default. Prevents open redirects through
 * crafted `?next=` links.
 */
export function safeNext(raw: string | null | undefined, fallback: string = DEFAULT_TARGET): string {
  if (!raw) return fallback;
  if (!raw.startsWith('/')) return fallback;
  if (raw.startsWith('//') || raw.startsWith('/\\')) return fallback;
  if (/[\u0000-\u001f\\]/.test(raw)) return fallback;
  return raw;
}
