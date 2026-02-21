export { calculateMonthlyPayment, calculatePMI, generateAmortizationSchedule, calculateMortgage } from "./mortgage";
export { compoundGrowth, projectRothIRA, project401k, projectBrokerage, projectAllInvestments } from "./investment";
export { calculateFederalIncomeTax, calculateFICA, calculateTakeHomePay } from "./tax";
export { calculateReadinessScore } from "./readiness-score";
export { calculateAffordabilityTimeline } from "./affordability";
export { compareBuyVsInvest } from "./buy-vs-rent";
export { rankCities } from "./city-comparison";
export { DEFAULT_ASSUMPTIONS, DEFAULT_DOWN_PAYMENT_PCT } from "./constants";

import type {
  FinancialProfile,
  CityData,
  MarketAssumptions,
  FullAnalysisResult,
} from "./types";
import { DEFAULT_ASSUMPTIONS } from "./constants";
import { projectAllInvestments } from "./investment";
import { calculateReadinessScore } from "./readiness-score";
import { calculateAffordabilityTimeline } from "./affordability";
import { compareBuyVsInvest } from "./buy-vs-rent";
import { rankCities } from "./city-comparison";

export function runFullAnalysis(
  profile: FinancialProfile,
  cities: CityData[],
  assumptions: MarketAssumptions = DEFAULT_ASSUMPTIONS
): FullAnalysisResult {
  const readinessScores: Record<string, ReturnType<typeof calculateReadinessScore>> = {};
  const affordabilityTimelines: Record<string, ReturnType<typeof calculateAffordabilityTimeline>> = {};
  const buyVsInvestResults: Record<string, ReturnType<typeof compareBuyVsInvest>> = {};

  for (const city of cities) {
    readinessScores[city.slug] = calculateReadinessScore(profile, city);
    affordabilityTimelines[city.slug] = calculateAffordabilityTimeline(profile, city, assumptions);
    buyVsInvestResults[city.slug] = compareBuyVsInvest(city, assumptions, 10);
  }

  const cityComparison = rankCities(profile, cities, assumptions);
  const investmentProjection = projectAllInvestments(profile, assumptions, 20);

  return {
    cityComparison,
    readinessScores,
    affordabilityTimelines,
    buyVsInvestResults,
    investmentProjection,
  };
}

export type * from "./types";
