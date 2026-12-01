import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteFooter, SiteHeader } from '@/components/site/SiteChrome';
import { GLOSSARY_ENTRIES, getGlossaryEntry, getNeighbours } from '@/features/glossary/lib/entries';

// Every term is pre-rendered at build time; unknown ids are a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return GLOSSARY_ENTRIES.map((e) => ({ id: e.id }));
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = getGlossaryEntry((await params).id);
  if (!entry) return {};
  const description = entry.definition.length > 155 ? `${entry.definition.slice(0, 152)}…` : entry.definition;
  return {
    title: `Was ist ${entry.term}? Einfach erklärt`,
    description,
    alternates: { canonical: `/glossary/${entry.id}` },
  };
}

const mono = 'font-[family-name:var(--font-is-mono)]';
const serif = 'font-[family-name:var(--font-is-serif)]';
const sans = 'font-[family-name:var(--font-is-sans)]';

export default async function GlossaryTermPage({ params }: Props) {
  const entry = getGlossaryEntry((await params).id);
  if (!entry) notFound();
  const { prev, next } = getNeighbours(entry.id);

  // Structured data so search engines understand this page defines one term.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'DefinedTerm',
    name: entry.term,
    description: entry.definition,
    inDefinedTermSet: { '@type': 'DefinedTermSet', name: 'Career Dojo Finance-Glossar' },
  };

  return (
    <div className="min-h-screen flex flex-col bg-is-bg-primary text-is-text-primary">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <SiteHeader />
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-20 flex flex-col gap-8">
        <Link
          href="/glossary"
          className={`${mono} text-xs uppercase tracking-wider text-is-gold min-h-[44px] flex items-center self-start`}
        >
          Glossar
        </Link>

        <article className="flex flex-col gap-6">
          <h1 className={`${serif} text-4xl sm:text-5xl leading-tight`}>{entry.term}</h1>
          <p className={`${sans} text-lg text-is-text-primary leading-relaxed`}>{entry.definition}</p>

          {entry.formula && (
            <div className="rounded-lg border border-is-bg-border bg-is-bg-secondary p-4 flex flex-col gap-1">
              <span className={`${mono} text-xs uppercase tracking-wider text-is-text-muted`}>Formel</span>
              <code className={`${mono} text-sm text-is-text-primary break-words`}>{entry.formula}</code>
            </div>
          )}

          {entry.example && (
            <div className="flex flex-col gap-1">
              <span className={`${mono} text-xs uppercase tracking-wider text-is-text-muted`}>Beispiel</span>
              <p className={`${sans} text-base text-is-text-secondary leading-relaxed`}>{entry.example}</p>
            </div>
          )}
        </article>

        <aside className="rounded-xl border border-is-bg-border bg-is-bg-secondary p-6 flex flex-col gap-3">
          <p className={`${serif} text-2xl leading-snug`}>Im Interview reicht die Definition selten.</p>
          <p className={`${sans} text-sm text-is-text-secondary leading-relaxed`}>
            Gefragt wird, was der Begriff bewegt und wie er mit dem Rest zusammenhängt. Genau das übst du bei Career
            Dojo in kurzen Lektionen, kostenlos.
          </p>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- full load: new visitors see the landing page, returning learners go to /home */}
          <a
            href="/"
            className={`${sans} self-start rounded-lg px-5 min-h-[48px] flex items-center font-semibold bg-is-accent text-is-bg-primary hover:bg-is-accent-hover transition-colors`}
          >
            Kostenlos üben
          </a>
        </aside>

        <nav className={`${mono} text-xs uppercase tracking-wider flex justify-between gap-4 text-is-text-secondary`}>
          {prev ? (
            <Link href={`/glossary/${prev.id}`} className="hover:text-is-text-primary min-h-[44px] flex items-center">
              ← {prev.term}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`/glossary/${next.id}`} className="hover:text-is-text-primary min-h-[44px] flex items-center text-right">
              {next.term} →
            </Link>
          )}
        </nav>
      </main>
      <SiteFooter note="Career Dojo ist kostenlos und unabhängig. Keine Verbindung zu einer Bank oder Beratung." />
    </div>
  );
}
