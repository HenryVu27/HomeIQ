import type { MortgageResult, AmortizationRow } from "./types";
import { PMI_RATES } from "./constants";

export function calculateMonthlyPayment(
  principal: number,
  annualRate: number,
  termMonths: number
): number {
  if (principal <= 0) return 0;
  const r = annualRate / 12;
  if (r === 0) return principal / termMonths;
  return principal * (r * Math.pow(1 + r, termMonths)) / (Math.pow(1 + r, termMonths) - 1);
}

export function calculatePMI(loanAmount: number, homeValue: number): number {
  const ltv = loanAmount / homeValue;
  if (ltv <= 0.80) return 0;
  let pmiRate: number;
  if (ltv > 0.90) pmiRate = PMI_RATES[95];
  else if (ltv > 0.85) pmiRate = PMI_RATES[90];
  else if (ltv > 0.80) pmiRate = PMI_RATES[85];
  else pmiRate = PMI_RATES[80];
  return (loanAmount * pmiRate) / 12;
}

export function generateAmortizationSchedule(
  loanAmount: number,
  annualRate: number,
  termMonths: number,
  homeValue: number,
  appreciationRate: number
): AmortizationRow[] {
  const monthlyRate = annualRate / 12;
  const monthlyPayment = calculateMonthlyPayment(loanAmount, annualRate, termMonths);
  const schedule: AmortizationRow[] = [];
  let balance = loanAmount;
  let totalPrincipalPaid = 0;
  let totalInterestPaid = 0;

  for (let month = 1; month <= termMonths; month++) {
    const interest = balance * monthlyRate;
    const principal = monthlyPayment - interest;
    balance = Math.max(0, balance - principal);
    totalPrincipalPaid += principal;
    totalInterestPaid += interest;
    const currentHomeValue = homeValue * Math.pow(1 + appreciationRate, month / 12);
    const equity = totalPrincipalPaid + (currentHomeValue - homeValue);

    schedule.push({
      month,
      payment: monthlyPayment,
      principal,
      interest,
      balance,
      totalPrincipalPaid,
      totalInterestPaid,
      equity,
    });
  }
  return schedule;
}

export function calculateMortgage(
  homePrice: number,
  downPaymentPct: number,
  annualRate: number,
  termYears: number,
  propertyTaxRate: number,
  insuranceRate: number
): MortgageResult {
  const downPayment = homePrice * downPaymentPct;
  const loanAmount = homePrice - downPayment;
  const termMonths = termYears * 12;
  const monthlyPI = calculateMonthlyPayment(loanAmount, annualRate, termMonths);
  const monthlyTax = (homePrice * propertyTaxRate) / 12;
  const monthlyInsurance = (homePrice * insuranceRate) / 12;
  const monthlyPMI = calculatePMI(loanAmount, homePrice);
  const totalMonthly = monthlyPI + monthlyTax + monthlyInsurance + monthlyPMI;
  const schedule = generateAmortizationSchedule(loanAmount, annualRate, termMonths, homePrice, 0.03);
  const totalInterestPaid = schedule[schedule.length - 1]?.totalInterestPaid ?? 0;
  const totalCostOfOwnership = totalMonthly * termMonths;

  return {
    monthlyPI,
    monthlyTax,
    monthlyInsurance,
    monthlyPMI,
    totalMonthly,
    loanAmount,
    downPayment,
    downPaymentPct,
    totalInterestPaid,
    totalCostOfOwnership,
    amortizationSchedule: schedule,
    breakEvenMonthVsRenting: null,
  };
}
