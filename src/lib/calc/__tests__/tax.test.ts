import { describe, it, expect } from "vitest";
import {
  calculateFederalIncomeTax,
  calculateFICA,
  calculateTakeHomePay,
} from "../tax";

describe("calculateFederalIncomeTax", () => {
  it("calculates tax for $50K single filer", () => {
    // $50K - $15K standard deduction = $35K taxable
    // $11,925 * 10% = $1,192.50
    // ($35,000 - $11,925) * 12% = $2,769.00
    // Total = $3,961.50
    const tax = calculateFederalIncomeTax(50000, "single");
    expect(tax).toBeCloseTo(3961.50, 0);
  });

  it("calculates tax for $100K single filer", () => {
    // $100K - $15K = $85K taxable
    // $11,925 * 10% = $1,192.50
    // ($48,475 - $11,925) * 12% = $4,386.00
    // ($85,000 - $48,475) * 22% = $8,035.50
    // Total = $13,614.00
    const tax = calculateFederalIncomeTax(100000, "single");
    expect(tax).toBeCloseTo(13614.00, 0);
  });

  it("calculates tax for $100K married joint filer", () => {
    // $100K - $30K = $70K taxable
    // $23,850 * 10% = $2,385.00
    // ($70,000 - $23,850) * 12% = $5,538.00
    // Total = $7,923.00
    const tax = calculateFederalIncomeTax(100000, "married_joint");
    expect(tax).toBeCloseTo(7923.00, 0);
  });

  it("returns 0 for income below standard deduction", () => {
    const tax = calculateFederalIncomeTax(10000, "single");
    expect(tax).toBe(0);
  });

  it("handles zero income", () => {
    expect(calculateFederalIncomeTax(0, "single")).toBe(0);
  });
});

describe("calculateFICA", () => {
  it("calculates FICA for normal salary", () => {
    // $85K: SS = $85K * 6.2% = $5,270, Medicare = $85K * 1.45% = $1,232.50
    const fica = calculateFICA(85000);
    expect(fica.socialSecurity).toBeCloseTo(5270, 0);
    expect(fica.medicare).toBeCloseTo(1232.50, 0);
    expect(fica.total).toBeCloseTo(6502.50, 0);
  });

  it("caps social security at wage base", () => {
    // $200K: SS = $176,100 * 6.2% = $10,918.20 (capped), Medicare = $200K * 1.45% = $2,900
    const fica = calculateFICA(200000);
    expect(fica.socialSecurity).toBeCloseTo(10918.20, 0);
    expect(fica.medicare).toBeCloseTo(2900, 0);
  });

  it("handles zero income", () => {
    const fica = calculateFICA(0);
    expect(fica.total).toBe(0);
  });
});

describe("calculateTakeHomePay", () => {
  it("calculates monthly take-home for $85K single", () => {
    const result = calculateTakeHomePay(85000, "single", 0);
    expect(result.annualTakeHome).toBeGreaterThan(0);
    expect(result.monthlyTakeHome).toBeCloseTo(result.annualTakeHome / 12, 0);
    // Rough check: $85K - ~$11K tax - ~$6.5K FICA = ~$67.5K take home
    expect(result.annualTakeHome).toBeGreaterThan(60000);
    expect(result.annualTakeHome).toBeLessThan(75000);
  });

  it("accounts for pre-tax 401k deduction", () => {
    const withContrib = calculateTakeHomePay(85000, "single", 5100); // 6% of $85K
    const withoutContrib = calculateTakeHomePay(85000, "single", 0);
    // 401k reduces taxable income, so take-home difference < contribution amount
    expect(withContrib.annualTakeHome).toBeLessThan(withoutContrib.annualTakeHome);
    // But the difference should be less than the full contribution (tax savings)
    const diff = withoutContrib.annualTakeHome - withContrib.annualTakeHome;
    expect(diff).toBeLessThan(5100);
  });

  it("returns breakdown of all components", () => {
    const result = calculateTakeHomePay(100000, "single", 0);
    expect(result.grossIncome).toBe(100000);
    expect(result.federalTax).toBeGreaterThan(0);
    expect(result.fica).toBeGreaterThan(0);
    expect(result.annualTakeHome).toBe(result.grossIncome - result.federalTax - result.fica - result.preTax401k);
  });
});
