import type { Metadata } from 'next';
import { LANDING } from '@/features/landing/content';
import EntryQuestion, { type EntryQuestionData } from '@/features/landing/EntryQuestion';
import InstallHint from '@/features/landing/InstallHint';
import { SiteFooter, SiteHeader } from '@/components/site/SiteChrome';
import { MICRO_LESSONS } from '@/features/lesson/micro/registry';

export const metadata: Metadata = {
  title: { absolute: 'Career Dojo · Interview-Vorbereitung für Investment Banking' },
  description:
    'Kostenlose Vorbereitung auf Finance-Interviews: Accounting, Bewertung, M&A und LBO in kurzen Lektionen, mit Wiederholung zur richtigen Zeit.',
};

// Routing for returning learners and magic-link hashes runs before first paint
// from the root layout's <head> script (see app/layout.tsx).

const mono = 'font-[family-name:var(--font-is-mono)]';
const serif = 'font-[family-name:var(--font-is-serif)]';
const sans = 'font-[family-name:var(--font-is-sans)]';

// Resolve each configured entry question from the lesson data, so the landing
// page always shows exactly what the lesson would ask.
function entryQuestions(): EntryQuestionData[] {
  return LANDING.hero.entries.map((e) => {
    const s = MICRO_LESSONS[e.lessonId]?.slides.find((x) => x.kind === 'minicheck' && x.id === e.slideId);
    if (!s || s.kind !== 'minicheck' || !s.prompt || !s.options || !s.optionFeedback || s.correctIndex === undefined) {
      throw new Error(`Entry question ${e.slideId} must be a static mini-check with optionFeedback.`);
    }
    return {
      level: e.level,
      label: e.label,
      lessonId: e.lessonId,
      slideId: s.id,
      prompt: s.prompt,
      options: s.options,
      correctIndex: s.correctIndex,
      optionFeedback: s.optionFeedback,
    };
  });
}
const entries = entryQuestions();

function lessonCount(prefix: string): number {
  return Object.keys(MICRO_LESSONS).filter((id) => id.startsWith(`${prefix}-`)).length;
}

export default function LandingPage() {
  const { hero, method, contents, faq, footer } = LANDING;

  return (
    <div className="min-h-screen flex flex-col bg-is-bg-primary text-is-text-primary">
      <SiteHeader />

      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6">
        {/* The first slide of the entry lesson: answering it starts the lesson. */}
        <section className="pt-8 sm:pt-20 pb-16 sm:pb-24 flex flex-col gap-8">
          <h1 className={`${sans} text-sm sm:text-base text-is-text-secondary`}>{hero.title}</h1>
          <EntryQuestion
            entries={entries}
            trust={hero.trust}
            continueCta={hero.continueCta}
            harder={hero.harder}
            hardest={hero.hardest}
            levelLink={hero.levelLink}
          />
          <InstallHint />
          <p className="app-only font-[family-name:var(--font-is-sans)] text-sm text-is-text-secondary">
            Du hast schon ein Konto?{" "}
            <a href="/auth/gate" className="text-is-text-primary underline underline-offset-4">
              Anmelden
            </a>{" "}
            und dein Fortschritt ist wieder da.
          </p>
        </section>

        <section className="web-only py-12 border-t border-is-bg-border flex flex-col gap-6">
          <h2 className={`${serif} text-3xl`}>{method.title}</h2>
          <p className={`${sans} text-base text-is-text-secondary leading-relaxed max-w-xl`}>{method.body}</p>
          <ol className={`${mono} text-xs sm:text-sm flex flex-wrap gap-x-2 gap-y-1 text-is-text-muted`}>
            {method.timeline.map((step, i) => (
              <li key={step} className={i === 0 ? 'text-is-text-primary' : undefined}>
                {step}
                {i < method.timeline.length - 1 && <span className="pl-2">·</span>}
              </li>
            ))}
          </ol>
        </section>

        <section className="web-only py-12 border-t border-is-bg-border flex flex-col gap-6">
          <h2 className={`${serif} text-3xl`}>{contents.title}</h2>
          <dl className="flex flex-col">
            {contents.levels.map((level) => (
              <div
                key={level.prefix}
                className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 py-4 border-b border-is-bg-border last:border-b-0"
              >
                <dt className={`${sans} text-base font-semibold`}>{level.name}</dt>
                <dd className={`${mono} text-xs text-is-text-muted tabular-nums text-right row-span-2`}>
                  {lessonCount(level.prefix)} Lektionen
                </dd>
                <dd className={`${sans} text-sm text-is-text-secondary`}>{level.topics}</dd>
              </div>
            ))}
          </dl>
          <p className={`${sans} text-sm text-is-text-muted`}>{contents.note}</p>
        </section>

        <section className="web-only py-12 border-t border-is-bg-border flex flex-col gap-6 pb-20">
          <h2 className={`${serif} text-3xl`}>{faq.title}</h2>
          <dl className="flex flex-col gap-6">
            {faq.items.map((item) => (
              <div key={item.q} className="flex flex-col gap-1">
                <dt className={`${sans} text-base font-semibold`}>{item.q}</dt>
                <dd className={`${sans} text-sm text-is-text-secondary leading-relaxed max-w-xl`}>{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <SiteFooter note={footer.note} />
    </div>
  );
}
