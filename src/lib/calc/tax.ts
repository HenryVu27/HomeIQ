import {
  TAX_BRACKETS_2026,
  STANDARD_DEDUCTION_2026,
  SOCIAL_SECURITY_RATE,
  SOCIAL_SECURITY_WAGE_BASE_2026,
  MEDICARE_RATE,
} from "./constants";

type FilingStatus = "single" | "married_joint" | "married_separate" | "head_of_household";

export function calculateFederalIncomeTax(
  grossIncome: number,
  filingStatus: FilingStatus,
  preTaxDeductions: number = 0
): number {
  const standardDeduction = STANDARD_DEDUCTION_2026[filingStatus];
  const taxableIncome = Math.max(0, grossIncome - preTaxDeductions - standardDeduction);

  if (taxableIncome <= 0) return 0;

  const brackets = TAX_BRACKETS_2026[filingStatus];
  let tax = 0;

  for (const bracket of brackets) {
    if (taxableIncome <= bracket.min) break;
    const taxableInBracket = Math.min(taxableIncome, bracket.max) - bracket.min;
    tax += taxableInBracket * bracket.rate;
  }

  return tax;
}

export function calculateFICA(grossIncome: number): {
  socialSecurity: number;
  medicare: number;
  total: number;
} {
  const socialSecurity = Math.min(grossIncome, SOCIAL_SECURITY_WAGE_BASE_2026) * SOCIAL_SECURITY_RATE;
  const medicare = grossIncome * MEDICARE_RATE;
  return {
    socialSecurity,
    medicare,
    total: socialSecurity + medicare,
  };
}

export function calculateTakeHomePay(
  grossIncome: number,
  filingStatus: FilingStatus,
  preTax401k: number = 0,
  stateTaxRate: number = 0
): {
  grossIncome: number;
  federalTax: number;
  stateTax: number;
  fica: number;
  preTax401k: number;
  annualTakeHome: number;
  monthlyTakeHome: number;
} {
  const federalTax = calculateFederalIncomeTax(grossIncome, filingStatus, preTax401k);
  const fica = calculateFICA(grossIncome).total;
  const stateTax = Math.max(0, grossIncome - preTax401k) * stateTaxRate;
  const annualTakeHome = grossIncome - federalTax - fica - preTax401k - stateTax;

  return {
    grossIncome,
    federalTax,
    stateTax,
    fica,
    preTax401k,
    annualTakeHome,
    monthlyTakeHome: annualTakeHome / 12,
  };
}
