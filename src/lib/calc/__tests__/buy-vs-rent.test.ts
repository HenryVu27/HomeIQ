import { describe, it, expect } from "vitest";
import { compareBuyVsInvest } from "../buy-vs-rent";
import type { CityData, MarketAssumptions } from "../types";

const testCity: CityData = {
  id: "1", slug: "austin-tx", name: "Austin", state: "TX",
  medianHomePrice: 450000, medianRent: 1800,
  propertyTaxRate: 0.018, stateIncomeTaxRate: 0,
  homeAppreciationRate: 0.04, rentInflationRate: 0.03,
  costOfLivingIndex: 105, insuranceRate: 0.0035,
};

const testAssumptions: MarketAssumptions = {
  mortgageRate30yr: 0.06875, mortgageRate15yr: 0.06125,
  inflationRate: 0.025, sp500AverageReturn: 0.10, sp500StdDev: 0.15,
  rothIraLimit: 7500, rothIraCatchUpLimit: 8600, four01kLimit: 23500,
  capitalGainsRate: 0.15,
};

describe("compareBuyVsInvest", () => {
  it("returns buy and invest paths over specified years", () => {
    const result = compareBuyVsInvest(testCity, testAssumptions, 10, 0.20);
    expect(result.buyPath.netWorthByYear).toHaveLength(10);
    expect(result.investPath.netWorthByYear).toHaveLength(10);
    expect(result.yearlyComparison).toHaveLength(10);
  });

  it("buy path builds equity over time", () => {
    const result = compareBuyVsInvest(testCity, testAssumptions, 20, 0.20);
    const buyNW = result.buyPath.netWorthByYear;
    expect(buyNW[19].netWorth).toBeGreaterThan(buyNW[0].netWorth);
  });

  it("invest path grows investments over time", () => {
    const result = compareBuyVsInvest(testCity, testAssumptions, 20, 0.20);
    const investNW = result.investPath.netWorthByYear;
    expect(investNW[19].netWorth).toBeGreaterThan(investNW[0].netWorth);
  });

  it("provides winner at each year", () => {
    const result = compareBuyVsInvest(testCity, testAssumptions, 20, 0.20);
    for (let yr = 1; yr <= 20; yr++) {
      expect(["buy", "invest"]).toContain(result.winnerAtYear[yr]);
    }
  });

  it("detects crossover year if paths cross", () => {
    const result = compareBuyVsInvest(testCity, testAssumptions, 30, 0.20);
    // Crossover may or may not exist, but should be null or a valid year
    if (result.crossoverYear !== null) {
      expect(result.crossoverYear).toBeGreaterThan(0);
      expect(result.crossoverYear).toBeLessThanOrEqual(30);
    }
  });

  it("runs sensitivity analysis", () => {
    const result = compareBuyVsInvest(testCity, testAssumptions, 10, 0.20);
    expect(result.sensitivityAnalysis.length).toBeGreaterThan(0);
    result.sensitivityAnalysis.forEach((s) => {
      expect(s.variable).toBeTruthy();
      expect(["buy", "invest"]).toContain(s.winner);
    });
  });

  it("higher appreciation favors buying", () => {
    const highAppreciation = { ...testCity, homeAppreciationRate: 0.08 };
    const lowAppreciation = { ...testCity, homeAppreciationRate: 0.01 };
    const highResult = compareBuyVsInvest(highAppreciation, testAssumptions, 15, 0.20);
    const lowResult = compareBuyVsInvest(lowAppreciation, testAssumptions, 15, 0.20);
    expect(highResult.buyPath.finalNetWorth).toBeGreaterThan(lowResult.buyPath.finalNetWorth);
  });

  it("yearly comparison difference is buy minus invest", () => {
    const result = compareBuyVsInvest(testCity, testAssumptions, 10, 0.20);
    result.yearlyComparison.forEach((yr) => {
      expect(yr.difference).toBeCloseTo(yr.buyNetWorth - yr.investNetWorth, 0);
    });
  });
});
