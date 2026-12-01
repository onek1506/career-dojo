'use client';

import Link from 'next/link';
import { useAuth } from '@/lib/supabase/AuthProvider';

export default function AccountSection() {
  const { user, loading, signOut } = useAuth();

  return (
    <section className="flex flex-col">
      <span className="font-[family-name:var(--font-is-serif)] text-2xl text-is-text-primary pb-3 block">
        Konto
      </span>

      {loading ? (
        <div className="py-4 border-t border-is-bg-border">
          <span className="font-[family-name:var(--font-is-mono)] text-xs text-is-text-muted">Lade …</span>
        </div>
      ) : user ? (
        <div className="flex items-center justify-between gap-3 py-4 border-t border-is-bg-border">
          <div className="flex flex-col gap-0.5 min-w-0">
            <span className="font-[family-name:var(--font-is-sans)] text-sm text-is-text-primary truncate">
              {user.email}
            </span>
            <span className="font-[family-name:var(--font-is-sans)] text-xs text-is-text-muted">
              Dein Fortschritt ist auf allen Geräten gleich.
            </span>
          </div>
          <button
            type="button"
            onClick={() => signOut()}
            className="font-[family-name:var(--font-is-sans)] text-sm text-is-text-secondary hover:text-is-text-primary underline underline-offset-4 shrink-0 min-h-[44px] px-2"
          >
            Abmelden
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-3 py-4 border-t border-is-bg-border">
          <div className="flex flex-col gap-0.5 min-w-0">
            <span className="font-[family-name:var(--font-is-sans)] text-sm text-is-text-primary">
              Nicht angemeldet
            </span>
            <span className="font-[family-name:var(--font-is-sans)] text-xs text-is-text-muted">
              Dein Fortschritt liegt nur in diesem Browser.
            </span>
          </div>
          <Link
            href="/auth/gate"
            className="font-[family-name:var(--font-is-sans)] text-sm text-is-text-primary underline underline-offset-4 shrink-0 min-h-[44px] px-2 flex items-center"
          >
            Anmelden
          </Link>
        </div>
      )}
    </section>
  );
}
