'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

const STORAGE_KEY = 'career_dojo_profile';
const ONBOARDING_PATH = '/onboarding/start';
const HOME_PATH = '/home';

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Supabase's magic-link redirect should land on /auth/callback, but falls
    // back to the Site URL (this root route) whenever the exact callback URL
    // isn't in the project's redirect allow-list — dropping the session
    // tokens in the hash here instead. If we let the localStorage-based
    // redirect below fire, it wins the race against Supabase's async token
    // verification and strands the now-signed-in user on onboarding/home
    // with no acknowledgement. Forward to /auth/callback so its existing
    // sign-in handling (course redirect, goal prompt, "next" deep link) runs.
    const hash = window.location.hash;
    if (hash && (hash.includes('access_token=') || hash.includes('error='))) {
      router.replace(`/auth/callback${hash}`);
      return;
    }

    let target = ONBOARDING_PATH;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const profile = JSON.parse(raw) as { onboardingCompletedAt?: string };
        if (profile?.onboardingCompletedAt) target = HOME_PATH;
      }
    } catch {
      // Corrupt or unavailable localStorage → fall through to onboarding.
    }
    router.replace(target);
  }, [router]);

  return (
    <div
      className="h-screen flex items-center justify-center"
      style={{ background: 'var(--is-bg-primary)', color: 'var(--is-text-muted)' }}
    >
      <span className="font-[family-name:var(--font-is-mono)] text-sm">Lade…</span>
    </div>
  );
}
