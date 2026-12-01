import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import EntryQuestion from '@/features/landing/EntryQuestion';
import { allSharedQuestionIds, findSharedQuestion } from '@/features/landing/lib/shared-questions';
import { SiteFooter, SiteHeader } from '@/components/site/SiteChrome';

// A single shared question ("Freund herausfordern"). Server-rendered so link
// previews show the question; answering works like the landing question and
// leads into the lesson the question comes from.

export const dynamicParams = false;

export function generateStaticParams() {
  return allSharedQuestionIds().map((id) => ({ id }));
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const q = findSharedQuestion((await params).id);
  if (!q) return {};
  return {
    title: { absolute: 'Weißt du die Antwort? · Career Dojo' },
    description: q.prompt,
    openGraph: { title: 'Weißt du die Antwort?', description: q.prompt },
    robots: { index: false },
  };
}

const sans = 'font-[family-name:var(--font-is-sans)]';

export default async function SharedQuestionPage({ params }: Props) {
  const q = findSharedQuestion((await params).id);
  if (!q) notFound();

  return (
    <div className="min-h-screen flex flex-col bg-is-bg-primary text-is-text-primary">
      <SiteHeader />
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6">
        <section className="pt-8 sm:pt-20 pb-16 flex flex-col gap-8">
          <p className={`${sans} text-sm sm:text-base text-is-text-secondary`}>
            Jemand hat dir diese Frage geschickt. Sie kommt in Finance-Interviews wirklich so vor.
          </p>
          <EntryQuestion
            entries={[q]}
            trust={`Aus der Lektion „${q.lessonTitle}“. Kostenlos, ohne Anmeldung.`}
            continueCta="Die ganze Lektion machen"
            harder=""
            hardest=""
            levelLink=""
            showLevelControls={false}
          />
        </section>
      </main>
      <SiteFooter note="Career Dojo ist kostenlos und unabhängig. Keine Verbindung zu einer Bank oder Beratung." />
    </div>
  );
}
