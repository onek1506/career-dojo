// ============================================================
// Interview-Readiness (Langzeit-Layer Etappe 3). Pure scoring, no I/O.
//
// Per topic of the learner's own lesson tree:
//   coverage  = completed lessons of the topic / lessons of the topic
//   certainty = with an account: spaced-repetition stage reached
//               (stage 3 of 5 counts as "sicher"), otherwise the
//               answer accuracy from this device
//   score     = 50 % coverage + 50 % certainty  (0–100)
// The formula is shown to learners on the page; keep both in sync.
// ============================================================

export const READINESS_FORMULA =
  'Pro Thema: halb Abdeckung (erledigte Lektionen), halb Sicherheit. Sicherheit heißt mit Konto: wie oft du das Thema in der Wiederholung gewusst hast. Ohne Konto zählt deine Trefferquote.';

const TOPIC_LABELS: Record<string, string> = {
  'three-statements': 'Accounting und die drei Statements',
  'accounting-advanced': 'Accounting für Fortgeschrittene',
  'valuation-basics': 'Bewertung: die Grundidee',
  'valuation-methods': 'Bewertungsmethoden',
  'ev-equity': 'Enterprise und Equity Value',
  dcf: 'DCF und WACC',
  ma: 'M&A',
  lbo: 'LBO',
  fit: 'Fit-Fragen und deine Story',
  mixed: 'Gemischte Interviewfragen',
  brainteasers: 'Brainteaser',
  'market-pitch': 'Markt und Pitch',
};

export function topicLabel(tag: string): string {
  return TOPIC_LABELS[tag] ?? tag;
}

/** Stage at which a concept counts as fully "sicher" for readiness. */
export const CERTAIN_STAGE = 3;

export type ReadinessState = 'offen' | 'im Aufbau' | 'sicher';

export interface TopicReadiness {
  tag: string;
  label: string;
  lessonsTotal: number;
  lessonsDone: number;
  coverage: number; // 0..1
  certainty: number; // 0..1
  score: number; // 0..100
  state: ReadinessState;
  nextLessonId: string | null;
}

export interface ReadinessInput {
  /** Lessons of the learner's tree in order: id + topicTag (untagged lessons are ignored). */
  lessons: { id: string; topicTag?: string }[];
  completedLessons: string[];
  /** Local answer stats per topic (all learners). */
  accuracy: Record<string, { correct: number; wrong: number }>;
  /** Spaced-repetition stage per topic (signed-in learners only). */
  masteryStage?: Record<string, number>;
}

/**
 * What to do next. Lessons build on each other, so we never send a learner
 * ahead of the curriculum: first repair topics that are fully covered but
 * not yet certain (review), otherwise continue with the next open topic.
 */
export type ReadinessFocus =
  | { action: 'review'; topic: TopicReadiness }
  | { action: 'continue'; topic: TopicReadiness };

export interface Readiness {
  overall: number; // 0..100, lesson-weighted
  topics: TopicReadiness[]; // in curriculum order
  focus: ReadinessFocus | null;
}

function stateFor(score: number): ReadinessState {
  if (score >= 75) return 'sicher';
  if (score >= 34) return 'im Aufbau';
  return 'offen';
}

export function computeReadiness(input: ReadinessInput): Readiness {
  const done = new Set(input.completedLessons);
  const order: string[] = [];
  const byTag = new Map<string, { total: number; done: number; next: string | null }>();

  for (const lesson of input.lessons) {
    if (!lesson.topicTag) continue;
    let t = byTag.get(lesson.topicTag);
    if (!t) {
      t = { total: 0, done: 0, next: null };
      byTag.set(lesson.topicTag, t);
      order.push(lesson.topicTag);
    }
    t.total += 1;
    if (done.has(lesson.id)) t.done += 1;
    else if (!t.next) t.next = lesson.id;
  }

  const topics = order.map((tag): TopicReadiness => {
    const t = byTag.get(tag)!;
    const coverage = t.total ? t.done / t.total : 0;
    const stage = input.masteryStage?.[tag];
    const stats = input.accuracy[tag];
    const answered = stats ? stats.correct + stats.wrong : 0;
    const certainty =
      stage !== undefined
        ? Math.min(stage / CERTAIN_STAGE, 1)
        : answered > 0
          ? stats!.correct / answered
          : 0;
    const score = Math.round(100 * (0.5 * coverage + 0.5 * certainty));
    return {
      tag,
      label: topicLabel(tag),
      lessonsTotal: t.total,
      lessonsDone: t.done,
      coverage,
      certainty,
      score,
      state: stateFor(score),
      nextLessonId: t.next,
    };
  });

  const weight = topics.reduce((sum, t) => sum + t.lessonsTotal, 0);
  const overall = weight ? Math.round(topics.reduce((sum, t) => sum + t.score * t.lessonsTotal, 0) / weight) : 0;
  const shaky = topics.filter((t) => t.coverage === 1 && t.score < 75).sort((a, b) => a.score - b.score)[0];
  const open = topics.find((t) => t.nextLessonId);
  const focus: ReadinessFocus | null = shaky
    ? { action: 'review', topic: shaky }
    : open
      ? { action: 'continue', topic: open }
      : null;

  return { overall, topics, focus };
}
