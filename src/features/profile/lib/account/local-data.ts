// ============================================================
// Everything this app stores in the browser's localStorage, in one
// place: used for the data export and for "delete data on this
// device". Supabase's own session keys (sb-*) are left to signOut().
// ============================================================

const APP_KEY_PREFIXES = ['career-dojo', 'career_dojo'];

const APP_KEYS_WITHOUT_PREFIX = [
  'brainteaser_done',
  'notif-banner-dismissed',
  'notifications-enabled',
  'install-prompt-shown',
];

function isAppKey(key: string): boolean {
  return APP_KEY_PREFIXES.some((p) => key.startsWith(p)) || APP_KEYS_WITHOUT_PREFIX.includes(key);
}

function appKeys(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const keys: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (key && isAppKey(key)) keys.push(key);
    }
    return keys;
  } catch {
    return [];
  }
}

/** All app-owned localStorage entries, JSON-parsed where possible. */
export function collectLocalData(): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const key of appKeys()) {
    const raw = window.localStorage.getItem(key);
    if (raw === null) continue;
    try {
      out[key] = JSON.parse(raw);
    } catch {
      out[key] = raw;
    }
  }
  return out;
}

/** Removes all app-owned localStorage entries on this device. */
export function clearLocalData(): void {
  for (const key of appKeys()) {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Storage unavailable — nothing more we can do.
    }
  }
}
