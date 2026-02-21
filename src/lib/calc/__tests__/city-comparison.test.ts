import { describe, it, expect } from "vitest";
import { rankCities } from "../city-comparison";
import type { FinancialProfile, CityData, MarketAssumptions } from "../types";

const testProfile: FinancialProfile = {
  annualSalary: 90000, sideIncome: 0, expectedRaisePct: 0.03, filingStatus: "single",
  savingsBalance: 50000, savingsApy: 0.045, rothIraBalance: 15000, rothIraAnnualContribution: 6000,
  four01kBalance: 30000, four01kContributionPct: 0.06, employerMatchPct: 0.50, employerMatchLimitPct: 0.06,
  brokerageBalance: 10000, brokerageMonthlyContribution: 300, cryptoBalance: 0,
  studentLoanBalance: 15000, studentLoanPayment: 200, studentLoanRate: 0.05,
  carLoanBalance: 0, carLoanPayment: 0, creditCardBalance: 0, creditCardPayment: 0, otherDebtPayment: 0,
  monthlyExpenses: 2500, currentRent: 1500,
};

const testAssumptions: MarketAssumptions = {
  mortgageRate30yr: 0.06875, mortgageRate15yr: 0.06125,
  inflationRate: 0.025, sp500AverageReturn: 0.10, sp500StdDev: 0.15,
  rothIraLimit: 7500, rothIraCatchUpLimit: 8600, four01kLimit: 23500,
  capitalGainsRate: 0.15,
};

const cities: CityData[] = [
  {
    id: "1", slug: "raleigh-nc", name: "Raleigh", state: "NC",
    medianHomePrice: 380000, medianRent: 1500, propertyTaxRate: 0.0084,
    stateIncomeTaxRate: 0.0475, homeAppreciationRate: 0.04, rentInflationRate: 0.03,
    costOfLivingIndex: 98, insuranceRate: 0.0035,
  },
  {
    id: "2", slug: "san-francisco-ca", name: "San Francisco", state: "CA",
    medianHomePrice: 1200000, medianRent: 3200, propertyTaxRate: 0.012,
    stateIncomeTaxRate: 0.093, homeAppreciationRate: 0.03, rentInflationRate: 0.04,
    costOfLivingIndex: 180, insuranceRate: 0.003,
  },
  {
    id: "3", slug: "columbus-oh", name: "Columbus", state: "OH",
    medianHomePrice: 280000, medianRent: 1200, propertyTaxRate: 0.015,
    stateIncomeTaxRate: 0.04, homeAppreciationRate: 0.035, rentInflationRate: 0.025,
    costOfLivingIndex: 90, insuranceRate: 0.004,
  },
];

describe("rankCities", () => {
  it("ranks cities and returns correct structure", () => {
    const result = rankCities(testProfile, cities, testAssumptions);
    expect(result.rankings).toHaveLength(3);
    expect(result.rankings[0].rank).toBe(1);
    expect(result.rankings[1].rank).toBe(2);
    expect(result.rankings[2].rank).toBe(3);
  });

  it("cheapest city ranks first for affordability", () => {
    const result = rankCities(testProfile, cities, testAssumptions);
    // Columbus is cheapest, should be best affordability
    expect(result.bestAffordability).toBe("Columbus");
  });

  it("each ranking has all required fields", () => {
    const result = rankCities(testProfile, cities, testAssumptions);
    result.rankings.forEach((r) => {
      expect(r.city).toBeDefined();
      expect(r.affordabilityTimeline).toBeDefined();
      expect(r.mortgageDetails).toBeDefined();
      expect(r.buyVsInvest).toBeDefined();
      expect(r.readinessScore).toBeDefined();
      expect(r.monthlyCostOwning).toBeGreaterThan(0);
      expect(r.monthlyCostRenting).toBeGreaterThan(0);
      expect(r.overallScore).toBeGreaterThanOrEqual(0);
      expect(r.overallScore).toBeLessThanOrEqual(100);
    });
  });

  it("expensive city ranks lower", () => {
    const result = rankCities(testProfile, cities, testAssumptions);
    const sfRank = result.rankings.find((r) => r.city.slug === "san-francisco-ca")!.rank;
    const columbusRank = result.rankings.find((r) => r.city.slug === "columbus-oh")!.rank;
    expect(columbusRank).toBeLessThan(sfRank);
  });

  it("identifies best overall city", () => {
    const result = rankCities(testProfile, cities, testAssumptions);
    expect(result.bestOverall).toBeTruthy();
    expect(result.rankings[0].city.name).toBe(result.bestOverall);
  });

  it("handles single city", () => {
    const result = rankCities(testProfile, [cities[0]], testAssumptions);
    expect(result.rankings).toHaveLength(1);
    expect(result.rankings[0].rank).toBe(1);
  });
});
