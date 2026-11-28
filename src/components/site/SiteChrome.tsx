import Link from 'next/link';

// Header and footer for the public, server-rendered pages (landing, glossary).
// The wordmark is a plain <a href="/"> on purpose: a full load runs the landing
// page's routing script, which sends returning learners straight to /home.

const mono = 'font-[family-name:var(--font-is-mono)]';
const serif = 'font-[family-name:var(--font-is-serif)]';
const sans = 'font-[family-name:var(--font-is-sans)]';

export function SiteHeader() {
  return (
    <header className="w-full max-w-3xl mx-auto px-4 sm:px-6 pt-[max(1.5rem,env(safe-area-inset-top))] flex items-center justify-between">
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- full load runs the returning-user redirect */}
      <a href="/" className={`${serif} text-xl min-h-[44px] flex items-center`}>
        Career Dojo
      </a>
      <Link
        href="/auth/gate"
        className={`${mono} text-xs uppercase tracking-wider text-is-text-secondary hover:text-is-text-primary transition-colors min-h-[44px] flex items-center`}
      >
        Anmelden
      </Link>
    </header>
  );
}

export function SiteFooter({ note }: { note: string }) {
  return (
    <footer className="w-full max-w-3xl mx-auto px-4 sm:px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-8 border-t border-is-bg-border flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
      <p className={`${sans} text-xs text-is-text-muted max-w-md`}>{note}</p>
      <nav className={`${mono} text-xs uppercase tracking-wider flex gap-6 text-is-text-secondary`}>
        <Link href="/glossary" className="hover:text-is-text-primary min-h-[44px] flex items-center">
          Glossar
        </Link>
        <Link href="/auth/gate" className="hover:text-is-text-primary min-h-[44px] flex items-center">
          Anmelden
        </Link>
      </nav>
    </footer>
  );
}
