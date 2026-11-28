'use client';

import { useState } from 'react';

/**
 * Shares progress via the native share sheet (phones), falling back to
 * copying the text plus link. Only ever user-initiated.
 */
export default function ShareProgressButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = `${window.location.origin}/`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Career Dojo', text, url });
      } catch {
        // User closed the share sheet — nothing to do.
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked — nothing sensible to fall back to.
    }
  };

  return (
    <button
      type="button"
      onClick={share}
      className="font-[family-name:var(--font-is-sans)] self-start rounded-lg px-4 min-h-[44px] text-sm font-semibold border border-is-bg-border text-is-text-primary hover:border-is-gold transition-colors"
    >
      {copied ? 'Text und Link kopiert' : 'Fortschritt teilen'}
    </button>
  );
}
