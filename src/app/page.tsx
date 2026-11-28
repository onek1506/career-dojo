import type { Metadata } from 'next';
import Link from 'next/link';
import { LANDING } from '@/components/landing/content';

export const metadata: Metadata = {
  title: { absolute: 'Career Dojo · Interview-Vorbereitung für Investment Banking' },
  description:
    'Kostenlose Vorbereitung auf Finance-Interviews: Accounting, Bewertung, M&A und LBO in kurzen Lektionen, mit Wiederholung zur richtigen Zeit.',
};

// Runs during HTML parse, before first paint:
// 1. Magic-link redirects that fell back to the Site URL carry the session
//    in the hash. Forward them to /auth/callback, where sign-in completes.
// 2. Returning learners skip the landing page and go straight to /home.
// Client-side navigations to "/" do not execute this, so in-app links to the
// landing page still show it.
const ROUTING_SCRIPT = `(function(){try{
var h=location.hash;
if(h&&(h.indexOf('access_token=')>-1||h.indexOf('error=')>-1)){location.replace('/auth/callback'+h);return;}
var p=JSON.parse(localStorage.getItem('career_dojo_profile')||'null');
if(p&&p.onboardingCompletedAt){location.replace('/home');}
}catch(e){}})();`;

const mono = 'font-[family-name:var(--font-is-mono)]';
const serif = 'font-[family-name:var(--font-is-serif)]';
const sans = 'font-[family-name:var(--font-is-sans)]';

export default function LandingPage() {
  const { hero, sample, principles, tracks, footer } = LANDING;

  return (
    <div className="min-h-screen flex flex-col bg-is-bg-primary text-is-text-primary">
      <script dangerouslySetInnerHTML={{ __html: ROUTING_SCRIPT }} />

      <header className="w-full max-w-3xl mx-auto px-4 sm:px-6 pt-[max(1.5rem,env(safe-area-inset-top))] flex items-center justify-between">
        <span className={`${serif} text-xl`}>Career Dojo</span>
        <Link
          href="/auth/gate"
          className={`${mono} text-xs uppercase tracking-wider text-is-text-secondary hover:text-is-text-primary transition-colors min-h-[44px] flex items-center`}
        >
          Anmelden
        </Link>
      </header>

      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6">
        {/* Hero */}
        <section className="pt-16 sm:pt-24 pb-16 flex flex-col gap-6">
          <span className={`${mono} text-xs uppercase tracking-wider text-is-gold`}>{hero.eyebrow}</span>
          <h1 className={`${serif} text-4xl sm:text-6xl leading-[1.05]`}>{hero.title}</h1>
          <p className={`${sans} text-base sm:text-lg text-is-text-secondary leading-relaxed max-w-xl`}>{hero.body}</p>
          <div className="flex flex-col gap-3 pt-2">
            <Link
              href="/onboarding/start"
              className={`${sans} self-start rounded-lg px-6 min-h-[52px] flex items-center font-semibold bg-is-text-primary text-is-bg-primary hover:opacity-90 transition-opacity`}
            >
              {hero.cta}
            </Link>
            <span className={`${mono} text-xs text-is-text-muted`}>{hero.ctaNote}</span>
          </div>
        </section>

        {/* A real interview question instead of promises */}
        <section className="pb-16">
          <div className="rounded-xl border border-is-bg-border bg-is-bg-secondary p-6 sm:p-8 flex flex-col gap-4">
            <span className={`${mono} text-xs uppercase tracking-wider text-is-text-muted`}>{sample.eyebrow}</span>
            <p className={`${serif} text-2xl sm:text-3xl leading-snug`}>{sample.question}</p>
            <details className="group">
              <summary
                className={`${mono} text-xs uppercase tracking-wider text-is-gold cursor-pointer list-none min-h-[44px] flex items-center`}
              >
                <span className="group-open:hidden">{sample.reveal}</span>
                <span className="hidden group-open:inline">Antwort</span>
              </summary>
              <dl
                className={`${mono} text-xs sm:text-sm bg-is-bg-primary border border-is-bg-border rounded-lg p-4 grid grid-cols-[5.5rem_1fr] gap-x-3 gap-y-2`}
              >
                {sample.answer.map((row) => (
                  <div key={row.label} className="contents">
                    <dt className="text-is-text-muted">{row.label}</dt>
                    <dd className="text-is-text-primary">{row.text}</dd>
                  </div>
                ))}
              </dl>
              <p className={`${sans} text-sm text-is-text-secondary mt-4`}>{sample.note}</p>
            </details>
          </div>
        </section>

        {/* Principles */}
        <section className="pb-16 flex flex-col gap-8">
          <h2 className={`${serif} text-3xl`}>{principles.title}</h2>
          <ol className="flex flex-col gap-8">
            {principles.items.map((item, i) => (
              <li key={item.title} className="grid grid-cols-[3rem_1fr] gap-2">
                <span className={`${mono} text-sm text-is-gold pt-1`}>{String(i + 1).padStart(2, '0')}</span>
                <div className="flex flex-col gap-1">
                  <h3 className={`${sans} text-base font-semibold`}>{item.title}</h3>
                  <p className={`${sans} text-sm text-is-text-secondary leading-relaxed`}>{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Tracks */}
        <section className="pb-20 flex flex-col gap-6">
          <h2 className={`${serif} text-3xl`}>{tracks.title}</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {tracks.items.map((track) =>
              track.live ? (
                <Link
                  key={track.id}
                  href={track.href}
                  className="sm:col-span-3 rounded-xl border border-is-accent bg-is-bg-secondary p-6 flex flex-col gap-3 hover:shadow-[0_0_18px_rgba(255,107,0,0.18)] transition-shadow"
                >
                  <span className={`${mono} text-xs uppercase tracking-wider text-is-accent`}>{track.name}</span>
                  <p className={`${serif} text-2xl leading-snug`}>{track.body}</p>
                  <div className="flex items-center justify-between gap-4">
                    <span className={`${mono} text-xs text-is-text-muted`}>{track.meta}</span>
                    <span className={`${sans} text-sm font-semibold text-is-accent`}>{tracks.start}</span>
                  </div>
                </Link>
              ) : (
                <div
                  key={track.id}
                  className="sm:col-span-1 rounded-xl border border-is-bg-border p-6 flex flex-col gap-2 opacity-70"
                >
                  <span className={`${mono} text-xs uppercase tracking-wider text-is-text-muted`}>{track.name}</span>
                  <p className={`${sans} text-sm text-is-text-secondary`}>{track.body}</p>
                </div>
              ),
            )}
          </div>
        </section>
      </main>

      <footer className="w-full max-w-3xl mx-auto px-4 sm:px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-8 border-t border-is-bg-border flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
        <p className={`${sans} text-xs text-is-text-muted max-w-md`}>{footer.note}</p>
        <nav className={`${mono} text-xs uppercase tracking-wider flex gap-6 text-is-text-secondary`}>
          <Link href="/glossary" className="hover:text-is-text-primary min-h-[44px] flex items-center">
            Glossar
          </Link>
          <Link href="/auth/gate" className="hover:text-is-text-primary min-h-[44px] flex items-center">
            Anmelden
          </Link>
        </nav>
      </footer>
    </div>
  );
}
