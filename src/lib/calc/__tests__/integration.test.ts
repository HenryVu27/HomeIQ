import { describe, it, expect } from "vitest";
import { runFullAnalysis } from "../index";
import type { FinancialProfile, CityData, MarketAssumptions } from "../types";

const profile: FinancialProfile = {
  annualSalary: 95000,
  sideIncome: 5000,
  expectedRaisePct: 0.03,
  filingStatus: "single",
  savingsBalance: 55000,
  savingsApy: 0.045,
  rothIraBalance: 18000,
  rothIraAnnualContribution: 7000,
  four01kBalance: 35000,
  four01kContributionPct: 0.08,
  employerMatchPct: 0.50,
  employerMatchLimitPct: 0.06,
  brokerageBalance: 12000,
  brokerageMonthlyContribution: 400,
  cryptoBalance: 3000,
  studentLoanBalance: 20000,
  studentLoanPayment: 250,
  studentLoanRate: 0.055,
  carLoanBalance: 8000,
  carLoanPayment: 300,
  creditCardBalance: 1500,
  creditCardPayment: 100,
  otherDebtPayment: 0,
  monthlyExpenses: 2800,
  currentRent: 1600,
};

const cities: CityData[] = [
  {
    id: "1",
    slug: "raleigh-nc",
    name: "Raleigh",
    state: "NC",
    medianHomePrice: 380000,
    medianRent: 1500,
    propertyTaxRate: 0.0084,
    stateIncomeTaxRate: 0.0475,
    homeAppreciationRate: 0.04,
    rentInflationRate: 0.03,
    costOfLivingIndex: 98,
    insuranceRate: 0.0035,
  },
  {
    id: "2",
    slug: "austin-tx",
    name: "Austin",
    state: "TX",
    medianHomePrice: 450000,
    medianRent: 1800,
    propertyTaxRate: 0.018,
    stateIncomeTaxRate: 0,
    homeAppreciationRate: 0.04,
    rentInflationRate: 0.03,
    costOfLivingIndex: 105,
    insuranceRate: 0.0035,
  },
  {
    id: "3",
    slug: "columbus-oh",
    name: "Columbus",
    state: "OH",
    medianHomePrice: 280000,
    medianRent: 1200,
    propertyTaxRate: 0.015,
    stateIncomeTaxRate: 0.04,
    homeAppreciationRate: 0.035,
    rentInflationRate: 0.025,
    costOfLivingIndex: 90,
    insuranceRate: 0.004,
  },
];

const assumptions: MarketAssumptions = {
  mortgageRate30yr: 0.06875,
  mortgageRate15yr: 0.06125,
  inflationRate: 0.025,
  sp500AverageReturn: 0.10,
  sp500StdDev: 0.15,
  rothIraLimit: 7500,
  rothIraCatchUpLimit: 8600,
  four01kLimit: 23500,
  capitalGainsRate: 0.15,
};

describe("runFullAnalysis (integration)", () => {
  it("returns all sections populated for 3 cities", () => {
    const result = runFullAnalysis(profile, cities, assumptions);

    // City comparison
    expect(result.cityComparison.rankings).toHaveLength(3);
    expect(result.cityComparison.bestOverall).toBeTruthy();
    expect(result.cityComparison.bestAffordability).toBeTruthy();
    expect(result.cityComparison.bestInvestment).toBeTruthy();

    // Readiness scores for each city
    expect(Object.keys(result.readinessScores)).toHaveLength(3);
    for (const slug of ["raleigh-nc", "austin-tx", "columbus-oh"]) {
      const score = result.readinessScores[slug];
      expect(score.overall).toBeGreaterThanOrEqual(0);
      expect(score.overall).toBeLessThanOrEqual(100);
      expect(score.grade).toBeTruthy();
    }

    // Affordability timelines for each city
    expect(Object.keys(result.affordabilityTimelines)).toHaveLength(3);
    for (const slug of ["raleigh-nc", "austin-tx", "columbus-oh"]) {
      const timeline = result.affordabilityTimelines[slug];
      expect(timeline.monthsToAfford).toBeGreaterThanOrEqual(0);
      expect(timeline.monthlyTimeline.length).toBeGreaterThan(0);
    }

    // Buy vs invest for each city
    expect(Object.keys(result.buyVsInvestResults)).toHaveLength(3);
    for (const slug of ["raleigh-nc", "austin-tx", "columbus-oh"]) {
      const bvi = result.buyVsInvestResults[slug];
      expect(bvi.buyPath.netWorthByYear.length).toBeGreaterThan(0);
      expect(bvi.investPath.netWorthByYear.length).toBeGreaterThan(0);
      expect(bvi.sensitivityAnalysis.length).toBeGreaterThan(0);
    }

    // Investment projection (20 years)
    expect(result.investmentProjection.totalByYear).toHaveLength(20);
    expect(result.investmentProjection.rothIra).toHaveLength(20);
    expect(result.investmentProjection.four01k).toHaveLength(20);
    expect(result.investmentProjection.brokerage).toHaveLength(20);
    expect(result.investmentProjection.savings).toHaveLength(20);
  });

  it("cheapest city has shortest affordability timeline", () => {
    const result = runFullAnalysis(profile, cities, assumptions);
    const columbusMonths = result.affordabilityTimelines["columbus-oh"].monthsToAfford;
    const austinMonths = result.affordabilityTimelines["austin-tx"].monthsToAfford;
    expect(columbusMonths).toBeLessThanOrEqual(austinMonths);
  });

  it("investment projection grows over 20 years", () => {
    const result = runFullAnalysis(profile, cities, assumptions);
    const year1 = result.investmentProjection.totalByYear[0].balance;
    const year20 = result.investmentProjection.totalByYear[19].balance;
    expect(year20).toBeGreaterThan(year1);
  });
});
