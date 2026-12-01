'use client';

import { useState } from 'react';

/**
 * "Challenge a friend": shares one question of this lesson as a link. Uses the
 * system share sheet where it exists (phones), otherwise copies the link, and
 * if even that is blocked, shows the link to copy by hand.
 */
export default function ShareQuestion({ questionId }: { questionId: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'manual'>('idle');
  const [url, setUrl] = useState('');

  const share = async () => {
    const link = `${window.location.origin}/q/${questionId}`;
    setUrl(link);
    const data = { title: 'Weißt du die Antwort?', text: 'Diese Frage kommt in Finance-Interviews. Weißt du sie?', url: link };
    if (navigator.share) {
      try {
        await navigator.share(data);
        return;
      } catch (e) {
        if (e instanceof DOMException && e.name === 'AbortError') return; // closed the share sheet
      }
    }
    try {
      await navigator.clipboard.writeText(link);
      setState('copied');
      window.setTimeout(() => setState('idle'), 2500);
    } catch {
      setState('manual');
    }
  };

  return (
    <div className="flex flex-col gap-1">
      <button
        type="button"
        onClick={share}
        className="self-start min-h-[44px] font-[family-name:var(--font-is-sans)] text-sm text-is-text-primary underline underline-offset-4"
      >
        {state === 'copied' ? 'Link kopiert' : 'Eine Frage daraus an jemanden schicken'}
      </button>
      {state === 'manual' && (
        <span className="font-[family-name:var(--font-is-mono)] text-xs text-is-text-secondary select-all break-all">{url}</span>
      )}
    </div>
  );
}
