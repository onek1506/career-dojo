'use client';

import { useEffect, useState } from 'react';

// "Use it as an app": iPhone Safari has no install prompt, so it gets the two
// steps in words; Chromium browsers fire `beforeinstallprompt` and get a real
// button. Never shown inside the installed app, and dismissible for good.

const DISMISS_KEY = 'career-dojo-install-hint-dismissed';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
}

export type InstallMode = 'none' | 'ios' | 'prompt';

/** Detects how (and whether) this browser can install the app. */
export function useInstallMode({ respectDismiss = true } = {}) {
  const [mode, setMode] = useState<InstallMode>('none');
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    if (respectDismiss) {
      try {
        if (localStorage.getItem(DISMISS_KEY)) return;
      } catch {
        // storage blocked: offer the hint anyway
      }
    }
    const standalone =
      window.matchMedia?.('(display-mode: standalone)').matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone;
    if (standalone) return;

    const ua = navigator.userAgent;
    const isIos = /iPhone|iPad|iPod/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser detection only works after mount
    if (isIos) setMode('ios');

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
      setMode('prompt');
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    return () => window.removeEventListener('beforeinstallprompt', onPrompt);
  }, [respectDismiss]);

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // ignore
    }
    setMode('none');
  };

  const install = async () => {
    await deferred?.prompt();
    dismiss();
  };

  return { mode, install, dismiss };
}

export function InstallInstructions({ mode, install }: { mode: InstallMode; install: () => void }) {
  if (mode === 'ios') {
    return (
      <span>
        Unten auf <span className="text-is-text-primary">Teilen</span>, dann{' '}
        <span className="text-is-text-primary">Zum Home-Bildschirm</span>.
      </span>
    );
  }
  if (mode === 'prompt') {
    return (
      <button type="button" onClick={install} className="text-is-text-primary underline underline-offset-4 min-h-[44px]">
        Als App installieren
      </button>
    );
  }
  return null;
}

/** Landing-page line: how to put Career Dojo on the home screen. */
export default function InstallHint({ className = '' }: { className?: string }) {
  const { mode, install, dismiss } = useInstallMode();
  if (mode === 'none') return null;

  return (
    <div
      className={`flex flex-wrap items-baseline gap-x-4 gap-y-1 font-[family-name:var(--font-is-sans)] text-sm text-is-text-secondary ${className}`}
    >
      <span>
        {mode === 'ios' && 'Als App aufs iPhone: '}
        <InstallInstructions mode={mode} install={install} />
      </span>
      <button type="button" onClick={dismiss} className="text-is-text-muted hover:text-is-text-primary min-h-[44px]">
        Ausblenden
      </button>
    </div>
  );
}
