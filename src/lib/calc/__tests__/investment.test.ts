import { describe, it, expect } from "vitest";
import {
  compoundGrowth,
  projectRothIRA,
  project401k,
  projectBrokerage,
  projectAllInvestments,
} from "../investment";

describe("compoundGrowth", () => {
  it("compounds $10K at 10% for 10 years with no contributions", () => {
    const result = compoundGrowth(10000, 0, 0.10, 10);
    // Monthly compounding: $10K at 10%/12 per month for 120 months
    expect(result[9].balance).toBeCloseTo(27070.41, 0);
  });

  it("compounds $0 with $500/mo contributions at 10% for 10 years", () => {
    const result = compoundGrowth(0, 500, 0.10, 10);
    expect(result[9].balance).toBeGreaterThan(95000);
  });

  it("returns correct number of yearly entries", () => {
    const result = compoundGrowth(1000, 100, 0.05, 5);
    expect(result).toHaveLength(5);
    expect(result[0].year).toBe(1);
    expect(result[4].year).toBe(5);
  });
});

describe("projectRothIRA", () => {
  it("caps contributions at annual limit", () => {
    const result = projectRothIRA(5000, 10000, 0.10, 5);
    expect(result[0].contributions).toBe(7500);
  });

  it("has zero tax drag (Roth is tax-free growth)", () => {
    const result = projectRothIRA(10000, 7500, 0.10, 10);
    result.forEach((yr) => expect(yr.taxDrag).toBe(0));
  });

  it("grows balance over time", () => {
    const result = projectRothIRA(10000, 7500, 0.10, 10);
    expect(result[9].balance).toBeGreaterThan(result[0].balance);
  });
});

describe("project401k", () => {
  it("includes employer match in contributions", () => {
    const result = project401k(0, 100000, 0.06, 0.50, 0.06, 0.10, 0.03, 5);
    expect(result[0].contributions).toBe(9000);
  });

  it("accounts for salary raises", () => {
    const result = project401k(0, 100000, 0.06, 0.50, 0.06, 0.10, 0.05, 3);
    expect(result[1].contributions).toBeCloseTo(9450, 0);
  });

  it("caps employee contribution at 401k limit", () => {
    // Very high salary where 6% > $23500
    const result = project401k(0, 500000, 0.06, 0.50, 0.06, 0.10, 0.03, 1);
    // Employee contrib should be capped at $23500, match based on matchable amount
    expect(result[0].contributions).toBeLessThanOrEqual(23500 + 500000 * 0.06 * 0.50);
  });
});

describe("projectBrokerage", () => {
  it("applies capital gains tax drag", () => {
    const result = projectBrokerage(100000, 0, 0.10, 0.15, 10);
    result.forEach((yr) => {
      if (yr.growth > 0) expect(yr.taxDrag).toBeGreaterThan(0);
    });
  });

  it("has lower balance than tax-free equivalent", () => {
    const taxed = projectBrokerage(100000, 0, 0.10, 0.15, 10);
    const untaxed = projectBrokerage(100000, 0, 0.10, 0, 10);
    expect(taxed[9].balance).toBeLessThan(untaxed[9].balance);
  });
});

describe("projectAllInvestments", () => {
  it("combines all accounts into total", () => {
    const profile = {
      annualSalary: 100000,
      sideIncome: 0,
      expectedRaisePct: 0.03,
      filingStatus: "single" as const,
      savingsBalance: 20000,
      savingsApy: 0.045,
      rothIraBalance: 15000,
      rothIraAnnualContribution: 7000,
      four01kBalance: 50000,
      four01kContributionPct: 0.06,
      employerMatchPct: 0.50,
      employerMatchLimitPct: 0.06,
      brokerageBalance: 10000,
      brokerageMonthlyContribution: 500,
      cryptoBalance: 0,
      studentLoanBalance: 0,
      studentLoanPayment: 0,
      studentLoanRate: 0,
      carLoanBalance: 0,
      carLoanPayment: 0,
      creditCardBalance: 0,
      creditCardPayment: 0,
      otherDebtPayment: 0,
      monthlyExpenses: 3000,
      currentRent: 1500,
    };

    const assumptions = {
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

    const result = projectAllInvestments(profile, assumptions, 10);
    expect(result.totalByYear).toHaveLength(10);
    // Total should be sum of all accounts
    const yr10 = result.totalByYear[9];
    const sum = result.rothIra[9].balance + result.four01k[9].balance +
      result.brokerage[9].balance + result.savings[9].balance;
    expect(yr10.balance).toBeCloseTo(sum, 0);
  });
});
