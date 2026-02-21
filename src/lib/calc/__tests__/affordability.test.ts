import { describe, it, expect } from "vitest";
import { calculateAffordabilityTimeline } from "../affordability";
import type { FinancialProfile, CityData } from "../types";

const testProfile: FinancialProfile = {
  annualSalary: 85000,
  sideIncome: 0,
  expectedRaisePct: 0.03,
  filingStatus: "single",
  savingsBalance: 45000,
  savingsApy: 0.045,
  rothIraBalance: 10000,
  rothIraAnnualContribution: 5000,
  four01kBalance: 20000,
  four01kContributionPct: 0.06,
  employerMatchPct: 0.50,
  employerMatchLimitPct: 0.06,
  brokerageBalance: 5000,
  brokerageMonthlyContribution: 200,
  cryptoBalance: 0,
  studentLoanBalance: 25000,
  studentLoanPayment: 280,
  studentLoanRate: 0.055,
  carLoanBalance: 0,
  carLoanPayment: 0,
  creditCardBalance: 2000,
  creditCardPayment: 100,
  otherDebtPayment: 0,
  monthlyExpenses: 2500,
  currentRent: 1400,
};

const testCity: CityData = {
  id: "1",
  slug: "raleigh-nc",
  name: "Raleigh",
  state: "NC",
  medianHomePrice: 400000,
  medianRent: 1500,
  propertyTaxRate: 0.0084,
  stateIncomeTaxRate: 0.0475,
  homeAppreciationRate: 0.04,
  rentInflationRate: 0.03,
  costOfLivingIndex: 98,
  insuranceRate: 0.0035,
};

describe("calculateAffordabilityTimeline", () => {
  it("returns months to afford with realistic inputs", () => {
    const result = calculateAffordabilityTimeline(testProfile, testCity);
    expect(result.monthsToAfford).toBeGreaterThan(0);
    expect(result.monthsToAfford).toBeLessThan(240); // Should be achievable within 20 years
  });

  it("calculates correct target amounts", () => {
    const result = calculateAffordabilityTimeline(testProfile, testCity);
    // Down payment = 20% of home price (which appreciates)
    expect(result.targetDownPayment).toBeGreaterThanOrEqual(400000 * 0.20);
    // Closing costs = 3% of home price
    expect(result.targetClosingCosts).toBeGreaterThan(0);
  });

  it("timeline shows progressive savings growth", () => {
    const result = calculateAffordabilityTimeline(testProfile, testCity);
    const timeline = result.monthlyTimeline;
    expect(timeline.length).toBeGreaterThan(0);
    // Each month should have more saved than the previous
    for (let i = 1; i < Math.min(timeline.length, 12); i++) {
      expect(timeline[i].totalSaved).toBeGreaterThanOrEqual(timeline[i - 1].totalSaved);
    }
  });

  it("final timeline point reaches 100% progress", () => {
    const result = calculateAffordabilityTimeline(testProfile, testCity);
    const lastPoint = result.monthlyTimeline[result.monthlyTimeline.length - 1];
    expect(lastPoint.progressPct).toBeGreaterThanOrEqual(1.0);
  });

  it("returns accelerators", () => {
    const result = calculateAffordabilityTimeline(testProfile, testCity);
    expect(result.accelerators.length).toBeGreaterThan(0);
    result.accelerators.forEach((acc) => {
      expect(acc.description).toBeTruthy();
      expect(acc.monthsSaved).toBeGreaterThanOrEqual(0);
      expect(acc.action).toBeTruthy();
    });
  });

  it("person with enough savings already has 0 months", () => {
    const richProfile = { ...testProfile, savingsBalance: 200000 };
    const result = calculateAffordabilityTimeline(richProfile, testCity);
    expect(result.monthsToAfford).toBe(0);
  });

  it("cheaper city = fewer months to afford", () => {
    const cheapCity = { ...testCity, medianHomePrice: 250000 };
    const expensiveCity = { ...testCity, medianHomePrice: 600000 };
    const cheapResult = calculateAffordabilityTimeline(testProfile, cheapCity);
    const expensiveResult = calculateAffordabilityTimeline(testProfile, expensiveCity);
    expect(cheapResult.monthsToAfford).toBeLessThan(expensiveResult.monthsToAfford);
  });
});
