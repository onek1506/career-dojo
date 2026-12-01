'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/lib/supabase/AuthProvider';
import { markSignupGateSeen } from '@/lib/auth-gate';
import { safeNext } from '@/lib/auth/safe-next';
import Logo from '@/components/site/Logo';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function GateContent() {
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNext(params.get('next'));
  const fromLessonGate = params.get('reason') === 'gate';
  const { user, loading: authLoading, signInWithEmail, verifyEmailOtp, supabaseConfigured } = useAuth();

  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');

  // Primary sign-in path: the code from the email, typed in here. More
  // reliable than the magic link, which mail security scanners can consume
  // before the user clicks it, and which opens in Safari instead of the
  // installed PWA on iOS. The link in the same email still works as a backup.
  const [code, setCode] = useState('');
  const [codeStatus, setCodeStatus] = useState<'idle' | 'checking' | 'error'>('idle');
  const [codeError, setCodeError] = useState('');

  // Already logged in (e.g. reached this route by mistake, or a stale link) — nothing to do here.
  useEffect(() => {
    if (!authLoading && user) router.replace(next);
  }, [authLoading, user, next, router]);

  const continueWithoutAccount = () => {
    markSignupGateSeen();
    router.push(next);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError('Das sieht nicht nach einer E-Mail-Adresse aus.');
      return;
    }
    setStatus('sending');
    setError('');
    const result = await signInWithEmail(email.trim(), next);
    if (result.error) {
      setError(result.error);
      setStatus('error');
      return;
    }
    markSignupGateSeen();
    setStatus('sent');
  };

  const handleCodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = code.replace(/\s+/g, '');
    if (!/^\d{6,10}$/.test(token)) {
      setCodeError('Bitte nur die Ziffern aus der Mail eingeben.');
      return;
    }
    setCodeStatus('checking');
    setCodeError('');
    const result = await verifyEmailOtp(email.trim(), token);
    if (result.error) {
      setCodeError('Der Code stimmt nicht oder ist abgelaufen.');
      setCodeStatus('error');
      return;
    }
    router.push(`/auth/callback?next=${encodeURIComponent(next)}`);
  };

  const requestNewCode = () => {
    setCode('');
    setCodeError('');
    setCodeStatus('idle');
    setStatus('idle');
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: 'var(--is-bg-primary)', color: 'var(--is-text-primary)' }}
    >
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-10">
        <div className="w-full max-w-md flex flex-col gap-6">
          <Logo className="self-start" />
          <div className="flex flex-col gap-2">
            <h1 className="font-[family-name:var(--font-is-serif)] text-3xl sm:text-4xl leading-tight">
              {fromLessonGate ? 'Fortschritt sichern' : 'Anmelden'}
            </h1>
            <p className="font-[family-name:var(--font-is-sans)] text-base text-is-text-secondary leading-relaxed">
              {fromLessonGate
                ? 'Sonst bleibt er nur in diesem Browser. Kein Passwort, nur ein Code per Mail.'
                : 'Kein Passwort. Du bekommst einen Code per Mail.'}
            </p>
          </div>

          {status === 'sent' ? (
            <div className="flex flex-col gap-3">
              <p className="font-[family-name:var(--font-is-sans)] text-sm text-is-text-secondary">
                Code ist unterwegs an <span className="text-is-text-primary font-semibold">{email.trim()}</span>.
              </p>
              <form onSubmit={handleCodeSubmit} className="flex flex-col gap-3">
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  autoFocus
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    if (codeError) setCodeError('');
                  }}
                  placeholder="123456"
                  disabled={codeStatus === 'checking'}
                  className="w-full px-4 py-3 rounded-lg border font-[family-name:var(--font-is-mono)] text-lg bg-transparent outline-none disabled:opacity-50 tracking-[0.4em]"
                  style={{ borderColor: 'var(--is-bg-border)', color: 'var(--is-text-primary)' }}
                />
                {codeError && (
                  <p className="font-[family-name:var(--font-is-sans)] text-xs" style={{ color: 'var(--is-error)' }}>
                    {codeError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={codeStatus === 'checking'}
                  className="w-full py-3 rounded-lg font-[family-name:var(--font-is-sans)] text-sm font-medium transition disabled:opacity-50"
                  style={{ background: 'var(--is-accent)', color: 'var(--is-bg-primary)' }}
                >
                  {codeStatus === 'checking' ? 'Wird geprüft …' : 'Anmelden'}
                </button>
              </form>
              <button
                type="button"
                onClick={requestNewCode}
                className="font-[family-name:var(--font-is-sans)] text-sm text-is-text-muted underline underline-offset-4 hover:text-is-text-primary transition-colors self-start min-h-[44px]"
              >
                Nichts gekommen? Spam prüfen oder neuen Code anfordern
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="du@beispiel.com"
                autoFocus
                disabled={!supabaseConfigured || status === 'sending'}
                className="w-full px-4 py-3 rounded-lg border font-[family-name:var(--font-is-sans)] text-sm bg-transparent outline-none disabled:opacity-50"
                style={{ borderColor: 'var(--is-bg-border)', color: 'var(--is-text-primary)' }}
              />
              {error && (
                <p className="font-[family-name:var(--font-is-sans)] text-xs" style={{ color: 'var(--is-error)' }}>
                  {error}
                </p>
              )}
              {!supabaseConfigured && (
                <p className="font-[family-name:var(--font-is-sans)] text-xs text-is-text-muted">
                  Anmelden geht gerade nicht. Versuch es später noch einmal.
                </p>
              )}
              <button
                type="submit"
                disabled={!supabaseConfigured || status === 'sending'}
                className="w-full py-3 rounded-lg font-[family-name:var(--font-is-sans)] text-sm font-medium transition disabled:opacity-50"
                style={{ background: 'var(--is-accent)', color: 'var(--is-bg-primary)' }}
              >
                {status === 'sending' ? 'Wird verschickt …' : 'Code schicken'}
              </button>
            </form>
          )}

          <button
            type="button"
            onClick={continueWithoutAccount}
            className="font-[family-name:var(--font-is-sans)] text-sm text-is-text-muted hover:text-is-text-primary transition-colors self-center min-h-[44px]"
          >
            {fromLessonGate ? 'Ohne Konto weiter' : 'Zurück'}
          </button>
        </div>
      </main>
    </div>
  );
}

export default function SignupGatePage() {
  return (
    <Suspense fallback={null}>
      <GateContent />
    </Suspense>
  );
}
