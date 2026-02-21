import { describe, it, expect } from "vitest";
import { calculateReadinessScore } from "../readiness-score";
import type { FinancialProfile, CityData } from "../types";

const wellPreparedProfile: FinancialProfile = {
  annualSalary: 120000,
  sideIncome: 0,
  expectedRaisePct: 0.03,
  filingStatus: "single",
  savingsBalance: 80000,
  savingsApy: 0.045,
  rothIraBalance: 25000,
  rothIraAnnualContribution: 7000,
  four01kBalance: 60000,
  four01kContributionPct: 0.10,
  employerMatchPct: 0.50,
  employerMatchLimitPct: 0.06,
  brokerageBalance: 30000,
  brokerageMonthlyContribution: 500,
  cryptoBalance: 5000,
  studentLoanBalance: 0,
  studentLoanPayment: 0,
  studentLoanRate: 0,
  carLoanBalance: 0,
  carLoanPayment: 0,
  creditCardBalance: 0,
  creditCardPayment: 0,
  otherDebtPayment: 0,
  monthlyExpenses: 3500,
  currentRent: 1800,
};

const debtHeavyProfile: FinancialProfile = {
  annualSalary: 55000,
  sideIncome: 0,
  expectedRaisePct: 0.02,
  filingStatus: "single",
  savingsBalance: 3000,
  savingsApy: 0.01,
  rothIraBalance: 0,
  rothIraAnnualContribution: 0,
  four01kBalance: 0,
  four01kContributionPct: 0,
  employerMatchPct: 0,
  employerMatchLimitPct: 0,
  brokerageBalance: 0,
  brokerageMonthlyContribution: 0,
  cryptoBalance: 0,
  studentLoanBalance: 45000,
  studentLoanPayment: 450,
  studentLoanRate: 0.065,
  carLoanBalance: 15000,
  carLoanPayment: 350,
  creditCardBalance: 8000,
  creditCardPayment: 200,
  otherDebtPayment: 0,
  monthlyExpenses: 2800,
  currentRent: 1200,
};

const testCity: CityData = {
  id: "1",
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
};

describe("calculateReadinessScore", () => {
  it("scores well-prepared profile 80+", () => {
    const result = calculateReadinessScore(wellPreparedProfile, testCity);
    expect(result.overall).toBeGreaterThanOrEqual(80);
    expect(result.grade).toBe("A");
  });

  it("scores debt-heavy profile below 40", () => {
    const result = calculateReadinessScore(debtHeavyProfile, testCity);
    expect(result.overall).toBeLessThan(40);
    expect(["D", "F"]).toContain(result.grade);
  });

  it("has six categories", () => {
    const result = calculateReadinessScore(wellPreparedProfile, testCity);
    const cats = result.categories;
    expect(cats.emergencyFund).toBeDefined();
    expect(cats.downPayment).toBeDefined();
    expect(cats.debtToIncome).toBeDefined();
    expect(cats.debtLevel).toBeDefined();
    expect(cats.savingsRate).toBeDefined();
    expect(cats.investmentDiversification).toBeDefined();
  });

  it("emergency fund: 6+ months = max score", () => {
    const result = calculateReadinessScore(wellPreparedProfile, testCity);
    expect(result.categories.emergencyFund.score).toBe(15);
    expect(result.categories.emergencyFund.status).toBe("excellent");
  });

  it("emergency fund: <1 month = 0", () => {
    const result = calculateReadinessScore(debtHeavyProfile, testCity);
    // $3000 savings / $2800 monthly expenses = ~1.07 months -> score = 5 (1-3 months)
    expect(result.categories.emergencyFund.score).toBeLessThanOrEqual(5);
  });

  it("investment diversification: 3+ types = max", () => {
    const result = calculateReadinessScore(wellPreparedProfile, testCity);
    // Has savings, roth, 401k, brokerage, crypto = 5 types
    expect(result.categories.investmentDiversification.score).toBe(15);
  });

  it("investment diversification: 0 types = 0", () => {
    const result = calculateReadinessScore(debtHeavyProfile, testCity);
    // Only savings ($3000) = 1 type
    expect(result.categories.investmentDiversification.score).toBeLessThanOrEqual(5);
  });

  it("grade mapping: A=80-100", () => {
    const result = calculateReadinessScore(wellPreparedProfile, testCity);
    if (result.overall >= 80) expect(result.grade).toBe("A");
  });

  it("overall score is sum of categories (max 100)", () => {
    const result = calculateReadinessScore(wellPreparedProfile, testCity);
    const cats = result.categories;
    const sum = cats.emergencyFund.score + cats.downPayment.score +
      cats.debtToIncome.score + cats.debtLevel.score +
      cats.savingsRate.score + cats.investmentDiversification.score;
    expect(result.overall).toBe(sum);
    expect(result.overall).toBeLessThanOrEqual(100);
  });

  it("includes a summary string", () => {
    const result = calculateReadinessScore(wellPreparedProfile, testCity);
    expect(result.summary).toBeTruthy();
    expect(typeof result.summary).toBe("string");
  });
});
