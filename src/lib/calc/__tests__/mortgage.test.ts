import { describe, it, expect } from "vitest";
import {
  calculateMonthlyPayment,
  calculatePMI,
  generateAmortizationSchedule,
  calculateMortgage,
} from "../mortgage";

describe("calculateMonthlyPayment", () => {
  it("calculates standard 30yr mortgage payment", () => {
    // $400K loan at 6.875% for 30 years
    const payment = calculateMonthlyPayment(400000, 0.06875, 360);
    // Expected: ~$2,627.43
    expect(payment).toBeCloseTo(2627.43, 0);
  });

  it("calculates 15yr mortgage payment", () => {
    const payment = calculateMonthlyPayment(400000, 0.06125, 180);
    expect(payment).toBeCloseTo(3402.50, 0);
  });

  it("returns 0 for zero loan amount", () => {
    expect(calculateMonthlyPayment(0, 0.06875, 360)).toBe(0);
  });
});

describe("calculatePMI", () => {
  it("returns 0 when LTV <= 80%", () => {
    expect(calculatePMI(320000, 400000)).toBe(0); // 80% LTV
  });

  it("charges PMI at 90% LTV", () => {
    const pmi = calculatePMI(360000, 400000); // 90% LTV
    // 0.875% of loan / 12
    expect(pmi).toBeCloseTo((360000 * 0.00875) / 12, 0);
  });

  it("charges higher PMI at 95% LTV", () => {
    const pmi = calculatePMI(380000, 400000); // 95% LTV
    expect(pmi).toBeCloseTo((380000 * 0.0103) / 12, 0);
  });
});

describe("calculateMortgage", () => {
  it("calculates full mortgage result for $500K home, 20% down", () => {
    const result = calculateMortgage(500000, 0.20, 0.06875, 30, 0.018, 0.0035);
    expect(result.downPayment).toBe(100000);
    expect(result.loanAmount).toBe(400000);
    expect(result.monthlyPMI).toBe(0); // 20% down = no PMI
    expect(result.totalMonthly).toBeGreaterThan(3000);
    expect(result.amortizationSchedule).toHaveLength(360);
    expect(result.amortizationSchedule[359].balance).toBeCloseTo(0, 0);
  });

  it("includes PMI when down payment < 20%", () => {
    const result = calculateMortgage(500000, 0.10, 0.06875, 30, 0.018, 0.0035);
    expect(result.monthlyPMI).toBeGreaterThan(0);
    expect(result.downPayment).toBe(50000);
    expect(result.loanAmount).toBe(450000);
  });
});

describe("generateAmortizationSchedule", () => {
  it("has correct final balance near zero", () => {
    const schedule = generateAmortizationSchedule(400000, 0.06875, 360, 500000, 0.03);
    expect(schedule[359].balance).toBeCloseTo(0, 0);
  });

  it("tracks cumulative interest paid", () => {
    const schedule = generateAmortizationSchedule(400000, 0.06875, 360, 500000, 0.03);
    const lastRow = schedule[359];
    expect(lastRow.totalInterestPaid).toBeGreaterThan(400000); // typical for 30yr
  });

  it("includes home appreciation in equity", () => {
    const schedule = generateAmortizationSchedule(400000, 0.06875, 360, 500000, 0.03);
    // After 30 years at 3% appreciation, home ~$1.21M, equity includes appreciation
    expect(schedule[359].equity).toBeGreaterThan(500000);
  });
});
