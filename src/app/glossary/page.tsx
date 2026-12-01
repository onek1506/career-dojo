import type { Metadata } from 'next';
import GlossaryList from '@/features/glossary/GlossaryList';
import { SiteFooter, SiteHeader } from '@/components/site/SiteChrome';
import { GLOSSARY_ENTRIES } from '@/features/glossary/lib/entries';

export const metadata: Metadata = {
  title: 'Finance-Glossar für Interviews',
  description: `${GLOSSARY_ENTRIES.length} Begriffe aus Investment Banking, Private Equity und Consulting, auf Deutsch erklärt: von EBITDA über WACC bis LBO, mit Formeln und Beispielen.`,
  alternates: { canonical: '/glossary' },
};

export default function GlossaryPage() {
  return (
    <div className="min-h-screen flex flex-col bg-is-bg-primary text-is-text-primary">
      <SiteHeader />
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-20 flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <span className="font-[family-name:var(--font-is-mono)] text-xs uppercase tracking-wider text-is-gold">
            Glossar
          </span>
          <h1 className="font-[family-name:var(--font-is-serif)] text-4xl sm:text-5xl leading-tight">
            Die Begriffe, die im Interview fallen.
          </h1>
          <p className="font-[family-name:var(--font-is-sans)] text-base text-is-text-secondary leading-relaxed max-w-xl">
            Kurz erklärt, mit Formel und Beispiel. Zum Nachschlagen vor dem Call oder als Einstieg, bevor du die
            Lektionen dazu machst.
          </p>
        </div>
        <GlossaryList entries={GLOSSARY_ENTRIES} />
      </main>
      <SiteFooter note="Career Dojo ist kostenlos und unabhängig. Keine Verbindung zu einer Bank oder Beratung." />
    </div>
  );
}
