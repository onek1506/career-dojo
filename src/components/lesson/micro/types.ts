// ============================================================
// Micro-lesson engine — data-driven, one-concept-per-slide.
// Reuses the income-statement "is-" design system and Marcus voice,
// but renders entirely from a MicroLessonData object so new lessons
// are authored as data, not as bespoke React components.
// ============================================================

export type QuizResult = {
  correct: boolean;
  attempts: number; // 1 = first try, 2 = second try
  xpEarned: number;
  countsForStreak: boolean; // true only when correct AND attempts === 1
};

export interface MarcusBlock {
  subject?: string;
  body: string;
}

// --- Slide variants ------------------------------------------------------

export interface HookSlide {
  kind: 'hook';
  module: string; // "MODUL 01 · ACCOUNTING"
  title: string; // serif headline
  subtitle?: string;
  marcus: MarcusBlock;
}

export interface ConceptSlide {
  kind: 'concept';
  eyebrow?: string; // small mono uppercase label
  heading: string; // serif
  paragraphs: string[]; // sans body; supports **bold**
  mono?: string; // optional monospace block (e.g. the P&L staircase)
  marcus?: MarcusBlock;
}

export interface MiniCheckContent {
  prompt: string; // question (serif)
  options: string[];
  correctIndex: number;
  solution: string; // shown after submitting (the "Rechenweg")
}

export interface MiniCheckSlide {
  kind: 'minicheck';
  id: string; // unique quiz key within the lesson
  // Fine-grained mastery tag, overrides the lesson's topicTag when set —
  // lets individual questions be tagged (e.g. 'wacc') more precisely than
  // the lesson-level topicTag (e.g. 'dcf') once that content pass happens.
  conceptTag?: string;
  // Static question…
  prompt?: string;
  options?: string[];
  correctIndex?: number;
  solution?: string;
  // …or a generator for randomized, transfer-style questions (new numbers
  // each mount, computed answer + distractors). Wins over the static fields.
  generate?: () => MiniCheckContent;
  // Optional coaching note. Omitted for transfer questions, where the
  // learner is expected to reason without a hand-hold.
  marcusCorrect?: string;
  marcusWrong?: string;
  // Diagnostic feedback per option, aligned with `options` (original order).
  // When set, a wrong first attempt shows only the feedback for the chosen
  // option (the misconception behind it), not the full solution, so the
  // second attempt is still a retrieval attempt rather than copying.
  optionFeedback?: string[];
  baseXp?: number; // default 10
  // Speed-run diagnosis (K3+): if answered correctly on the FIRST attempt,
  // jump straight to this slide index instead of the next slide — skips
  // the compact refresher section for learners who already know the topic.
  // Any wrong or second-try-correct answer falls through to the refresher
  // as normal. Index is 0-based into the lesson's `slides` array.
  skipIfCorrectToIndex?: number;
}

// Active-recall slide (Langzeit-Layer Etappe 1): a bare question, no
// options. The learner recalls silently or into a scratch field (never
// graded), reveals the model answer, then self-rates — that rating
// drives the spaced-repetition engine, not a right/wrong check.
export interface RecallSlide {
  kind: 'recall';
  id: string; // unique, doubles as quiz_attempts.question_id
  conceptTag?: string; // overrides the lesson's topicTag when set
  prompt: string;
  modelAnswer: string;
  hint?: string; // only ever rendered for k1 (see mastery/config.ts)
  eyebrow?: string; // label above the prompt, default "Wiederholung"
}

export interface SummarySlide {
  kind: 'summary';
  eyebrow?: string;
  heading: string;
  points: string[]; // bullet lines; supports **bold**
  formula?: string; // optional accent formula box
  marcus?: MarcusBlock;
}

export interface RetentionSlide {
  kind: 'retention';
  doneLabel: string; // "Lektion 01 abgeschlossen."
  marcus: MarcusBlock;
  next?: { tag?: string; title: string; meta: string };
}

// Numeric answer slide: the learner types the number instead of picking it.
// Two attempts like a mini-check. `hints` map known wrong numbers to the
// misconception behind them; any other wrong number gets a generic nudge.
export interface NumberSlide {
  kind: 'number';
  id: string; // unique quiz key, doubles as quiz_attempts.question_id
  conceptTag?: string;
  prompt: string;
  answer: number;
  tolerance?: number; // absolute, default 0
  unit?: string; // shown next to the input, e.g. '€'
  solution: string; // the worked path, shown once resolved
  hints?: { value: number; text: string }[];
  marcusCorrect?: string;
  baseXp?: number; // default 10
}

// --- Task formats (redesign Etappe 5) -----------------------------------
// All graded: two attempts like a mini-check unless noted.

/**
 * Put steps in order by tapping them. With `distractors`, the learner picks
 * only the right steps (e.g. "build the best answer from these sentences").
 */
export interface OrderSlide {
  kind: 'order';
  id: string;
  conceptTag?: string;
  prompt: string;
  items: string[]; // the correct steps, in the correct order
  distractors?: string[]; // plausible steps that do not belong
  solution: string;
  baseXp?: number;
}

/** A candidate's answer, one sentence is wrong: tap it. */
export interface SpotErrorSlide {
  kind: 'spot-error';
  id: string;
  conceptTag?: string;
  prompt: string;
  sentences: string[];
  errorIndex: number;
  feedback?: string[]; // optional, aligned with `sentences`: why that one is (not) the error
  solution: string; // what the wrong sentence should have said
  baseXp?: number;
}

/** Estimate an order of magnitude with a slider. One attempt; scored by range. */
export interface EstimateSlide {
  kind: 'estimate';
  id: string;
  conceptTag?: string;
  prompt: string;
  min: number;
  max: number;
  step: number;
  unit?: string; // e.g. 'x' or '%'
  answer: number; // the reference value shown afterwards
  accept: [number, number]; // inclusive range that counts as correct
  solution: string;
  baseXp?: number;
}

/** The classic interview drill: the effect on several lines at once. */
export interface StatementsSlide {
  kind: 'statements';
  id: string;
  conceptTag?: string;
  prompt: string;
  rows: { label: string; answer: number }[];
  tolerance?: number;
  unit?: string;
  solution: string;
  baseXp?: number;
}

export type MicroSlide =
  | HookSlide
  | ConceptSlide
  | MiniCheckSlide
  | NumberSlide
  | OrderSlide
  | SpotErrorSlide
  | EstimateSlide
  | StatementsSlide
  | RecallSlide
  | SummarySlide
  | RetentionSlide;

/** Slides with a right/wrong answer that count towards the lesson score. */
export type GradedSlide = MiniCheckSlide | NumberSlide | OrderSlide | SpotErrorSlide | EstimateSlide | StatementsSlide;

export const GRADED_KINDS = ['minicheck', 'number', 'order', 'spot-error', 'estimate', 'statements'] as const;

export function isGradedSlide(slide: MicroSlide): slide is GradedSlide {
  return (GRADED_KINDS as readonly string[]).includes(slide.kind);
}

// --- Lesson container ----------------------------------------------------

export interface MicroLessonData {
  id: string; // must match the ib-content lesson id + the /lesson/<id> route
  module: string; // side-panel module label
  titleDe: string; // side-panel lesson title
  nextPath: string; // route pushed from the retention hub's "next" CTA
  // Weak-area topic tag (K2+): quiz results are recorded per topic in a
  // category-independent store so later categories can read the profile.
  topicTag?: string;
  slides: MicroSlide[];
}

export interface MicroRetentionResults {
  totalXp: number;
  accuracy: number;
  elapsedSeconds: number;
  correctCount: number;
  firstTryCount?: number; // correct on the first attempt
  totalCount: number;
}
