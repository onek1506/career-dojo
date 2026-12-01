// Central lookup: lesson id → micro-lesson data. The lesson route
// (/lesson/[id]) renders <MicroLesson> for any id present here.
// New micro-lessons only need to be added to this map.

import type { MicroLessonData } from './types';
import { k1StartJahreskarte } from '@/content/lessons/k1-start-jahreskarte';
import { k1OrientSpielfeld } from '@/content/lessons/k1-orient-1-spielfeld';
import { k1IncomeStatementT1 } from '@/content/lessons/k1-income-statement-t1';
import { k1IncomeStatementT2 } from '@/content/lessons/k1-acc-2-income-statement';
import { k1BalanceSheetT1 } from '@/content/lessons/k1-acc-3-balance-sheet';
import { k1BalanceSheetT2 } from '@/content/lessons/k1-acc-4-balance-sheet';
import { k1CashFlowT1 } from '@/content/lessons/k1-acc-5-cash-flow';
import { k1CashFlowT2 } from '@/content/lessons/k1-acc-6-cash-flow';
import { k1ThreeStatements } from '@/content/lessons/k1-acc-7-three-statements';
import { k1WorkingCapital } from '@/content/lessons/k1-acc-8-working-capital';
import { k1ValWasIstWert } from '@/content/lessons/k1-val-1-was-ist-wert';
import { k1EvEquityT1 } from '@/content/lessons/k1-val-2-ev-equity';
import { k1EvEquityT2 } from '@/content/lessons/k1-val-3-ev-equity';
import { k1ValMethoden } from '@/content/lessons/k1-val-4-methoden';
import { k1SoftWhyIb } from '@/content/lessons/k1-soft-1-why-ib';
import { k1SoftWhyBankWhyYou } from '@/content/lessons/k1-soft-2-why-bank-why-you';
import { k1SoftSpringWeek } from '@/content/lessons/k1-soft-3-spring-week';
import { k1Bridge16 } from '@/content/lessons/k1-bridge-16-ausblick';
import { k2AccBridge } from '@/content/lessons/k2-acc-1-bridge';
import { k2AccDrill } from '@/content/lessons/k2-acc-2-three-statements-drill';
import { k2AccEdgeCases } from '@/content/lessons/k2-acc-3-edge-cases';
import { k2EvDrill } from '@/content/lessons/k2-ev-1-drill';
import { k2EvMultiples } from '@/content/lessons/k2-ev-2-multiples';
import { k2ValDcfMechanik } from '@/content/lessons/k2-val-1-dcf-mechanik';
import { k2ValWacc } from '@/content/lessons/k2-val-2-wacc';
import { k2ValTerminalValue } from '@/content/lessons/k2-val-3-terminal-value';
import { k2ValDcfInterview } from '@/content/lessons/k2-val-4-dcf-interview';
import { k2MaAccretionDilution } from '@/content/lessons/k2-ma-1-accretion-dilution';
import { k2MaDrill } from '@/content/lessons/k2-ma-2-drill';
import { k2LboWasIst } from '@/content/lessons/k2-lbo-1-was-ist-lbo';
import { k2LboMechanik } from '@/content/lessons/k2-lbo-2-mechanik';
import { k2FitStory } from '@/content/lessons/k2-fit-1-story';
import { k2FitWhyTough } from '@/content/lessons/k2-fit-2-why-und-tough';
import { k2MockMixed } from '@/content/lessons/k2-mock-1-mixed';
import { k3AccAdvancedLinkages } from '@/content/lessons/k3-acc-1-advanced-linkages';
import { k3AccEdgeCases } from '@/content/lessons/k3-acc-2-edge-cases';
import { k3ValDcfAdvanced } from '@/content/lessons/k3-val-1-dcf-advanced';
import { k3ValWaccDeep } from '@/content/lessons/k3-val-2-wacc-deep';
import { k3ValTerminalValueDeep } from '@/content/lessons/k3-val-3-terminal-value-deep';
import { k3ValMultiplesDeep } from '@/content/lessons/k3-val-4-multiples-deep';
import { k3MaAccretionDilutionDeep } from '@/content/lessons/k3-ma-1-accretion-dilution-deep';
import { k3MaDealStructure } from '@/content/lessons/k3-ma-2-deal-structure';
import { k3LboFullModel } from '@/content/lessons/k3-lbo-1-full-model';
import { k3LboReturnsDrivers } from '@/content/lessons/k3-lbo-2-returns-drivers';
import { k3LboEdgeCases } from '@/content/lessons/k3-lbo-3-edge-cases';
import { k3BrainTeasers } from '@/content/lessons/k3-brain-1-teasers';
import { k3MarketWhyNow } from '@/content/lessons/k3-market-1-why-now';
import { k3FitToughBehavioral } from '@/content/lessons/k3-fit-1-tough-behavioral';
import { k3FitWhyFulltime } from '@/content/lessons/k3-fit-2-why-fulltime';
import { k3MockSuperday } from '@/content/lessons/k3-mock-1-superday';

// Standalone Kategorie-1 tree (k1- prefixed ids) + its closing bridge.
const k1Lessons: MicroLessonData[] = [
  k1StartJahreskarte,
  k1OrientSpielfeld,
  k1IncomeStatementT1,
  k1IncomeStatementT2,
  k1BalanceSheetT1,
  k1BalanceSheetT2,
  k1CashFlowT1,
  k1CashFlowT2,
  k1ThreeStatements,
  k1WorkingCapital,
  k1ValWasIstWert,
  k1EvEquityT1,
  k1EvEquityT2,
  k1ValMethoden,
  k1SoftWhyIb,
  k1SoftWhyBankWhyYou,
  k1SoftSpringWeek,
  k1Bridge16,
];

// Kategorie-2 tree (k2- prefixed ids): interview training for intermediates.
const k2Lessons: MicroLessonData[] = [
  k2AccBridge,
  k2AccDrill,
  k2AccEdgeCases,
  k2EvDrill,
  k2EvMultiples,
  k2ValDcfMechanik,
  k2ValWacc,
  k2ValTerminalValue,
  k2ValDcfInterview,
  k2MaAccretionDilution,
  k2MaDrill,
  k2LboWasIst,
  k2LboMechanik,
  k2FitStory,
  k2FitWhyTough,
  k2MockMixed,
];

// Kategorie-3 tree (k3- prefixed ids): advanced/full-time interview drills.
const k3Lessons: MicroLessonData[] = [
  k3AccAdvancedLinkages,
  k3AccEdgeCases,
  k3ValDcfAdvanced,
  k3ValWaccDeep,
  k3ValTerminalValueDeep,
  k3ValMultiplesDeep,
  k3MaAccretionDilutionDeep,
  k3MaDealStructure,
  k3LboFullModel,
  k3LboReturnsDrivers,
  k3LboEdgeCases,
  k3BrainTeasers,
  k3MarketWhyNow,
  k3FitToughBehavioral,
  k3FitWhyFulltime,
  k3MockSuperday,
];

const ALL: MicroLessonData[] = [...k1Lessons, ...k2Lessons, ...k3Lessons];

export const MICRO_LESSONS: Record<string, MicroLessonData> = Object.fromEntries(
  ALL.map((lesson) => [lesson.id, lesson]),
);

export function getMicroLesson(id: string): MicroLessonData | undefined {
  return MICRO_LESSONS[id];
}
