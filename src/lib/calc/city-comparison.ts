import type {
  FinancialProfile,
  CityData,
  MarketAssumptions,
  CityComparisonResult,
  CityRanking,
} from "./types";
import { calculateMortgage } from "./mortgage";
import { calculateReadinessScore } from "./readiness-score";
import { calculateAffordabilityTimeline } from "./affordability";
import { compareBuyVsInvest } from "./buy-vs-rent";
import { MAINTENANCE_PCT, DEFAULT_DOWN_PAYMENT_PCT } from "./constants";

/**
 * Composite scoring weights from design doc:
 *   - Affordability timeline: 30%
 *   - Buy vs Invest outcome at 10yr: 25%
 *   - Readiness score: 20%
 *   - Cost of living: 15%
 *   - Market health / appreciation: 10%
 */
const WEIGHTS = {
  affordability: 0.30,
  buyVsInvest: 0.25,
  readiness: 0.20,
  costOfLiving: 0.15,
  appreciation: 0.10,
} as const;

/**
 * Normalize a value within a range to 0-100 where lower is better.
 * The city with the lowest raw value gets 100, the highest gets 0.
 */
function normalizeLowerIsBetter(value: number, min: number, max: number): number {
  if (max === min) return 100;
  return ((max - value) / (max - min)) * 100;
}

/**
 * Normalize a value within a range to 0-100 where higher is better.
 * The city with the highest raw value gets 100, the lowest gets 0.
 */
function normalizeHigherIsBetter(value: number, min: number, max: number): number {
  if (max === min) return 100;
  return ((value - min) / (max - min)) * 100;
}

/**
 * Ranks cities by composite score for a given financial profile.
 *
 * For each city, computes affordability timeline, mortgage details,
 * buy-vs-invest comparison, readiness score, monthly costs, and
 * 10-year net worth projections. Then normalizes and weights these
 * metrics into a composite 0-100 overall score.
 */
export function rankCities(
  profile: FinancialProfile,
  cities: CityData[],
  assumptions: MarketAssumptions
): CityComparisonResult {
  const downPaymentPct = DEFAULT_DOWN_PAYMENT_PCT;
  const comparisonYears = 10;

  // Step 1: Compute raw metrics for each city
  const rawRankings = cities.map((city) => {
    const affordabilityTimeline = calculateAffordabilityTimeline(
      profile,
      city,
      assumptions,
      downPaymentPct
    );

    const mortgageDetails = calculateMortgage(
      city.medianHomePrice,
      downPaymentPct,
      assumptions.mortgageRate30yr,
      30,
      city.propertyTaxRate,
      city.insuranceRate
    );

    const buyVsInvest = compareBuyVsInvest(
      city,
      assumptions,
      comparisonYears,
      downPaymentPct
    );

    const readinessScore = calculateReadinessScore(profile, city);

    // Monthly cost of owning: mortgage total + maintenance
    const monthlyMaintenance = (city.medianHomePrice * MAINTENANCE_PCT) / 12;
    const monthlyCostOwning = mortgageDetails.totalMonthly + monthlyMaintenance;

    // Monthly cost of renting
    const monthlyCostRenting = city.medianRent;

    // Net worth at 10yr (or last available year)
    const buyYears = buyVsInvest.buyPath.netWorthByYear;
    const investYears = buyVsInvest.investPath.netWorthByYear;
    const lastBuyYear = buyYears[buyYears.length - 1];
    const lastInvestYear = investYears[investYears.length - 1];

    const netWorthAt10yr = {
      buy: lastBuyYear?.netWorth ?? 0,
      invest: lastInvestYear?.netWorth ?? 0,
    };

    return {
      city,
      affordabilityTimeline,
      mortgageDetails,
      buyVsInvest,
      readinessScore,
      monthlyCostOwning,
      monthlyCostRenting,
      netWorthAt10yr,
    };
  });

  // Step 2: Compute normalization ranges across all cities
  const monthsValues = rawRankings.map((r) => r.affordabilityTimeline.monthsToAfford);
  const minMonths = Math.min(...monthsValues);
  const maxMonths = Math.max(...monthsValues);

  const buyNWValues = rawRankings.map((r) => r.netWorthAt10yr.buy);
  const minBuyNW = Math.min(...buyNWValues);
  const maxBuyNW = Math.max(...buyNWValues);

  const colValues = rawRankings.map((r) => r.city.costOfLivingIndex);
  const minCOL = Math.min(...colValues);
  const maxCOL = Math.max(...colValues);

  const appreciationValues = rawRankings.map((r) => r.city.homeAppreciationRate);
  const minAppreciation = Math.min(...appreciationValues);
  const maxAppreciation = Math.max(...appreciationValues);

  // Step 3: Compute composite overallScore for each city
  const scoredRankings: (typeof rawRankings[number] & { overallScore: number })[] =
    rawRankings.map((r) => {
      // Affordability (30%): lower months = better
      const affordabilityScore = normalizeLowerIsBetter(
        r.affordabilityTimeline.monthsToAfford,
        minMonths,
        maxMonths
      );

      // Buy vs Invest (25%): higher buy path net worth = better
      const buyVsInvestScore = normalizeHigherIsBetter(
        r.netWorthAt10yr.buy,
        minBuyNW,
        maxBuyNW
      );

      // Readiness (20%): already 0-100
      const readinessScoreVal = r.readinessScore.overall;

      // Cost of living (15%): lower = better
      const costOfLivingScore = normalizeLowerIsBetter(
        r.city.costOfLivingIndex,
        minCOL,
        maxCOL
      );

      // Appreciation (10%): higher = better
      const appreciationScore = normalizeHigherIsBetter(
        r.city.homeAppreciationRate,
        minAppreciation,
        maxAppreciation
      );

      const overallScore =
        WEIGHTS.affordability * affordabilityScore +
        WEIGHTS.buyVsInvest * buyVsInvestScore +
        WEIGHTS.readiness * readinessScoreVal +
        WEIGHTS.costOfLiving * costOfLivingScore +
        WEIGHTS.appreciation * appreciationScore;

      // Clamp to 0-100
      const clampedScore = Math.max(0, Math.min(100, overallScore));

      return { ...r, overallScore: clampedScore };
    });

  // Step 4: Sort by overallScore descending and assign ranks
  scoredRankings.sort((a, b) => b.overallScore - a.overallScore);

  const rankings: CityRanking[] = scoredRankings.map((r, index) => ({
    city: r.city,
    rank: index + 1,
    affordabilityTimeline: r.affordabilityTimeline,
    mortgageDetails: r.mortgageDetails,
    buyVsInvest: r.buyVsInvest,
    readinessScore: r.readinessScore,
    monthlyCostOwning: r.monthlyCostOwning,
    monthlyCostRenting: r.monthlyCostRenting,
    netWorthAt10yr: r.netWorthAt10yr,
    overallScore: r.overallScore,
  }));

  // Step 5: Determine "best" labels
  const bestOverall = rankings[0].city.name;

  // Best affordability: lowest monthsToAfford
  const bestAffordabilityCity = [...rawRankings].sort(
    (a, b) => a.affordabilityTimeline.monthsToAfford - b.affordabilityTimeline.monthsToAfford
  )[0];
  const bestAffordability = bestAffordabilityCity.city.name;

  // Best investment: highest invest path net worth at 10yr
  const bestInvestmentCity = [...rawRankings].sort(
    (a, b) => b.netWorthAt10yr.invest - a.netWorthAt10yr.invest
  )[0];
  const bestInvestment = bestInvestmentCity.city.name;

  return {
    rankings,
    bestOverall,
    bestAffordability,
    bestInvestment,
  };
}
