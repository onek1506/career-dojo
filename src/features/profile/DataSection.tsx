'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/supabase/AuthProvider';
import { buildAccountExport, downloadJson, requestAccountDeletion } from '@/features/profile/lib/account/account-data';
import { clearLocalData } from '@/features/profile/lib/account/local-data';

type Phase = 'idle' | 'confirm' | 'working';

const DELETE_ERRORS: Record<string, string> = {
  not_configured: 'Löschen ist gerade nicht verfügbar. Versuch es später noch einmal.',
  unauthorized: 'Deine Anmeldung ist abgelaufen. Melde dich neu an und versuch es noch einmal.',
  failed: 'Das hat nicht geklappt. Versuch es später noch einmal.',
};

export default function DataSection() {
  const { user, session, loading, signOut } = useAuth();
  const [phase, setPhase] = useState<Phase>('idle');
  const [exporting, setExporting] = useState(false);
  const [message, setMessage] = useState('');

  const handleExport = async () => {
    setExporting(true);
    setMessage('');
    try {
      const data = await buildAccountExport(user ? { id: user.id, email: user.email } : null);
      downloadJson(`career-dojo-daten-${new Date().toISOString().slice(0, 10)}.json`, data);
    } catch {
      setMessage('Export fehlgeschlagen. Versuch es noch einmal.');
    } finally {
      setExporting(false);
    }
  };

  const handleDelete = async () => {
    setPhase('working');
    setMessage('');
    if (user) {
      if (!session?.access_token) {
        setMessage(DELETE_ERRORS.unauthorized);
        setPhase('confirm');
        return;
      }
      const result = await requestAccountDeletion(session.access_token);
      if (!result.ok) {
        setMessage(DELETE_ERRORS[result.reason]);
        setPhase('confirm');
        return;
      }
      await signOut();
    }
    clearLocalData();
    // Full reload so no in-memory state survives the deletion.
    window.location.replace('/');
  };

  if (loading) return null;

  const deleteLabel = user ? 'Konto löschen' : 'Daten auf diesem Gerät löschen';
  const confirmText = user
    ? 'Das löscht dein Konto und deinen gesamten Lernfortschritt, in der Cloud und auf diesem Gerät. Das lässt sich nicht rückgängig machen.'
    : 'Das löscht deinen gesamten Lernfortschritt in diesem Browser. Das lässt sich nicht rückgängig machen.';

  return (
    <section className="bg-is-bg-secondary border border-is-bg-border rounded-xl overflow-hidden">
      <span className="font-[family-name:var(--font-is-mono)] text-xs text-is-text-muted uppercase tracking-wider px-5 pt-4 pb-2 block">
        DEINE DATEN
      </span>

      <div className="flex items-center justify-between gap-3 px-5 py-4 border-t border-is-bg-border">
        <div className="flex flex-col gap-0.5 min-w-0">
          <span className="font-[family-name:var(--font-is-sans)] text-sm text-is-text-primary">
            Alles herunterladen
          </span>
          <span className="font-[family-name:var(--font-is-mono)] text-[11px] text-is-text-muted">
            {user ? 'Konto, Fortschritt und Daten dieses Geräts als Datei' : 'Fortschritt dieses Geräts als Datei'}
          </span>
        </div>
        <button
          type="button"
          onClick={handleExport}
          disabled={exporting}
          className="font-[family-name:var(--font-is-sans)] text-sm text-is-accent hover:underline shrink-0 min-h-[44px] px-2 disabled:opacity-50"
        >
          {exporting ? 'Wird erstellt …' : 'Herunterladen'}
        </button>
      </div>

      <div className="flex flex-col gap-3 px-5 py-4 border-t border-is-bg-border">
        {phase === 'idle' ? (
          <div className="flex items-center justify-between gap-3">
            <span className="font-[family-name:var(--font-is-sans)] text-sm text-is-text-primary">{deleteLabel}</span>
            <button
              type="button"
              onClick={() => setPhase('confirm')}
              className="font-[family-name:var(--font-is-sans)] text-sm text-is-error hover:underline shrink-0 min-h-[44px] px-2"
            >
              Löschen
            </button>
          </div>
        ) : (
          <>
            <p className="font-[family-name:var(--font-is-sans)] text-sm text-is-text-primary leading-relaxed">
              {confirmText}
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleDelete}
                disabled={phase === 'working'}
                className="font-[family-name:var(--font-is-sans)] text-sm font-medium px-4 min-h-[44px] rounded-lg disabled:opacity-50"
                style={{ background: 'var(--is-error)', color: 'var(--is-bg-primary)' }}
              >
                {phase === 'working' ? 'Wird gelöscht …' : 'Endgültig löschen'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPhase('idle');
                  setMessage('');
                }}
                disabled={phase === 'working'}
                className="font-[family-name:var(--font-is-sans)] text-sm text-is-text-muted hover:text-is-text-primary px-2 min-h-[44px]"
              >
                Abbrechen
              </button>
            </div>
          </>
        )}
        {message && (
          <p className="font-[family-name:var(--font-is-sans)] text-xs" style={{ color: 'var(--is-error)' }}>
            {message}
          </p>
        )}
      </div>
    </section>
  );
}
