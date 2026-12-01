'use client';

// ============================================================
// GDPR data rights for the learner: export everything we hold
// (cloud rows readable under RLS + this device's local data), and
// delete the account (server route with the service role, since a
// user cannot delete their own auth record from the browser).
// ============================================================

import { getSupabaseClient } from '@/lib/supabase/client';
import { collectLocalData } from './local-data';

const USER_TABLES = ['lesson_progress', 'concept_mastery', 'quiz_attempts'] as const;

export interface AccountExport {
  exportedAt: string;
  account: { id: string; email: string | undefined } | null;
  cloud: Record<string, unknown>;
  thisDevice: Record<string, unknown>;
}

export async function buildAccountExport(user: { id: string; email?: string } | null): Promise<AccountExport> {
  const cloud: Record<string, unknown> = {};
  const supabase = getSupabaseClient();

  if (user && supabase) {
    const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).maybeSingle();
    cloud.profiles = profile ?? null;
    for (const table of USER_TABLES) {
      const { data, error } = await supabase.from(table).select('*').eq('user_id', user.id);
      cloud[table] = error ? { error: error.message } : (data ?? []);
    }
  }

  return {
    exportedAt: new Date().toISOString(),
    account: user ? { id: user.id, email: user.email } : null,
    cloud,
    thisDevice: collectLocalData(),
  };
}

export function downloadJson(filename: string, data: unknown): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export type DeleteAccountResult = { ok: true } | { ok: false; reason: 'not_configured' | 'unauthorized' | 'failed' };

/** Asks the server to delete the signed-in user's auth record (all rows cascade). */
export async function requestAccountDeletion(accessToken: string): Promise<DeleteAccountResult> {
  try {
    const res = await fetch('/api/account/delete', {
      method: 'POST',
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (res.ok) return { ok: true };
    if (res.status === 503) return { ok: false, reason: 'not_configured' };
    if (res.status === 401) return { ok: false, reason: 'unauthorized' };
    return { ok: false, reason: 'failed' };
  } catch {
    return { ok: false, reason: 'failed' };
  }
}
