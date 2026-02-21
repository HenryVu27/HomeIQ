import type { FinancialProfile, CityData, ReadinessScore, CategoryScore } from "./types";
import { DEFAULT_DOWN_PAYMENT_PCT } from "./constants";

function getStatus(score: number, maxScore: number): CategoryScore["status"] {
  const pct = score / maxScore;
  if (pct >= 0.8) return "excellent";
  if (pct >= 0.6) return "good";
  if (pct >= 0.3) return "fair";
  return "poor";
}

function getGrade(score: number): ReadinessScore["grade"] {
  if (score >= 80) return "A";
  if (score >= 60) return "B";
  if (score >= 40) return "C";
  if (score >= 20) return "D";
  return "F";
}

function scoreEmergencyFund(profile: FinancialProfile): CategoryScore {
  const monthsCovered = profile.monthlyExpenses > 0
    ? profile.savingsBalance / profile.monthlyExpenses
    : 0;
  let score: number;
  let detail: string;

  if (monthsCovered >= 6) {
    score = 15;
    detail = `${monthsCovered.toFixed(1)} months of expenses covered — excellent safety net`;
  } else if (monthsCovered >= 3) {
    score = 10;
    detail = `${monthsCovered.toFixed(1)} months covered — solid, aim for 6+`;
  } else if (monthsCovered >= 1) {
    score = 5;
    detail = `${monthsCovered.toFixed(1)} months covered — build toward 3-6 months`;
  } else {
    score = 0;
    detail = `Less than 1 month of expenses covered — priority to build emergency fund`;
  }

  return { name: "Emergency Fund", score, maxScore: 15, status: getStatus(score, 15), detail };
}

function scoreDownPayment(profile: FinancialProfile, city: CityData): CategoryScore {
  const targetDown = city.medianHomePrice * DEFAULT_DOWN_PAYMENT_PCT;
  const pct = targetDown > 0 ? profile.savingsBalance / targetDown : 0;
  let score: number;
  let detail: string;

  if (pct >= 1.0) {
    score = 25;
    detail = `Savings cover ${(pct * 100).toFixed(0)}% of 20% down payment — ready`;
  } else if (pct >= 0.75) {
    score = 18;
    detail = `${(pct * 100).toFixed(0)}% of down payment saved — almost there`;
  } else if (pct >= 0.50) {
    score = 12;
    detail = `${(pct * 100).toFixed(0)}% of down payment saved — good progress`;
  } else if (pct >= 0.25) {
    score = 6;
    detail = `${(pct * 100).toFixed(0)}% of down payment saved — keep building`;
  } else {
    score = 2;
    detail = `${(pct * 100).toFixed(0)}% of down payment saved — early stage`;
  }

  return { name: "Down Payment", score, maxScore: 25, status: getStatus(score, 25), detail };
}

function scoreDebtToIncome(profile: FinancialProfile, city: CityData): CategoryScore {
  const monthlyIncome = (profile.annualSalary + profile.sideIncome) / 12;
  const monthlyDebtPayments = profile.studentLoanPayment + profile.carLoanPayment +
    profile.creditCardPayment + profile.otherDebtPayment;
  // Estimate future mortgage payment for DTI calculation
  const estimatedMortgage = (city.medianHomePrice * 0.8 * 0.06875 / 12) /
    (1 - Math.pow(1 + 0.06875 / 12, -360)) +
    (city.medianHomePrice * city.propertyTaxRate / 12) +
    (city.medianHomePrice * city.insuranceRate / 12);
  const dti = monthlyIncome > 0 ? (monthlyDebtPayments + estimatedMortgage) / monthlyIncome : 1;
  let score: number;
  let detail: string;

  if (dti < 0.28) {
    score = 20;
    detail = `DTI ratio ${(dti * 100).toFixed(1)}% — excellent, well under 28% guideline`;
  } else if (dti < 0.36) {
    score = 15;
    detail = `DTI ratio ${(dti * 100).toFixed(1)}% — good, within conventional limits`;
  } else if (dti < 0.43) {
    score = 8;
    detail = `DTI ratio ${(dti * 100).toFixed(1)}% — may qualify but stretched`;
  } else {
    score = 0;
    detail = `DTI ratio ${(dti * 100).toFixed(1)}% — exceeds 43% FHA maximum`;
  }

  return { name: "Debt-to-Income", score, maxScore: 20, status: getStatus(score, 20), detail };
}

function scoreDebtLevel(profile: FinancialProfile): CategoryScore {
  const totalDebt = profile.studentLoanBalance + profile.carLoanBalance + profile.creditCardBalance;
  const annualIncome = profile.annualSalary + profile.sideIncome;
  const debtRatio = annualIncome > 0 ? totalDebt / annualIncome : 1;
  let score: number;
  let detail: string;

  if (debtRatio < 0.15) {
    score = 10;
    detail = `Total debt is ${(debtRatio * 100).toFixed(0)}% of income — minimal`;
  } else if (debtRatio < 0.30) {
    score = 7;
    detail = `Total debt is ${(debtRatio * 100).toFixed(0)}% of income — manageable`;
  } else if (debtRatio < 0.50) {
    score = 3;
    detail = `Total debt is ${(debtRatio * 100).toFixed(0)}% of income — consider paying down`;
  } else {
    score = 0;
    detail = `Total debt is ${(debtRatio * 100).toFixed(0)}% of income — significant burden`;
  }

  return { name: "Debt Level", score, maxScore: 10, status: getStatus(score, 10), detail };
}

function scoreSavingsRate(profile: FinancialProfile): CategoryScore {
  const monthlyIncome = (profile.annualSalary + profile.sideIncome) / 12;
  const monthlySavings = profile.rothIraAnnualContribution / 12 +
    profile.annualSalary * profile.four01kContributionPct / 12 +
    profile.brokerageMonthlyContribution;
  const savingsRate = monthlyIncome > 0 ? monthlySavings / monthlyIncome : 0;
  let score: number;
  let detail: string;

  if (savingsRate > 0.20) {
    score = 15;
    detail = `Saving ${(savingsRate * 100).toFixed(0)}% of income — outstanding`;
  } else if (savingsRate > 0.15) {
    score = 12;
    detail = `Saving ${(savingsRate * 100).toFixed(0)}% of income — strong`;
  } else if (savingsRate > 0.10) {
    score = 8;
    detail = `Saving ${(savingsRate * 100).toFixed(0)}% of income — on track`;
  } else if (savingsRate > 0.05) {
    score = 4;
    detail = `Saving ${(savingsRate * 100).toFixed(0)}% of income — room to grow`;
  } else {
    score = 0;
    detail = `Saving ${(savingsRate * 100).toFixed(0)}% of income — needs attention`;
  }

  return { name: "Savings Rate", score, maxScore: 15, status: getStatus(score, 15), detail };
}

function scoreInvestmentDiversification(profile: FinancialProfile): CategoryScore {
  let types = 0;
  if (profile.savingsBalance > 0) types++;
  if (profile.rothIraBalance > 0) types++;
  if (profile.four01kBalance > 0) types++;
  if (profile.brokerageBalance > 0) types++;
  if (profile.cryptoBalance > 0) types++;

  let score: number;
  let detail: string;

  if (types >= 3) {
    score = 15;
    detail = `${types} investment account types — well diversified`;
  } else if (types === 2) {
    score = 10;
    detail = `${types} investment account types — consider diversifying`;
  } else if (types === 1) {
    score = 5;
    detail = `${types} investment account type — limited diversification`;
  } else {
    score = 0;
    detail = `No investment accounts — start with a savings or retirement account`;
  }

  return { name: "Investment Diversification", score, maxScore: 15, status: getStatus(score, 15), detail };
}

export function calculateReadinessScore(
  profile: FinancialProfile,
  city: CityData
): ReadinessScore {
  const emergencyFund = scoreEmergencyFund(profile);
  const downPayment = scoreDownPayment(profile, city);
  const debtToIncome = scoreDebtToIncome(profile, city);
  const debtLevel = scoreDebtLevel(profile);
  const savingsRate = scoreSavingsRate(profile);
  const investmentDiversification = scoreInvestmentDiversification(profile);

  const overall = emergencyFund.score + downPayment.score + debtToIncome.score +
    debtLevel.score + savingsRate.score + investmentDiversification.score;
  const grade = getGrade(overall);

  const summaries: Record<ReadinessScore["grade"], string> = {
    A: "You're in excellent financial shape for homeownership. Strong savings, manageable debt, and diversified investments put you ahead of most buyers.",
    B: "You're in good financial position. A few areas could be strengthened, but you're on a solid path to homeownership.",
    C: "You have a moderate foundation. Focus on the areas scoring lowest to improve your readiness over the next 6-12 months.",
    D: "Some financial areas need attention before buying. Prioritize building savings and reducing debt.",
    F: "Homeownership is a longer-term goal right now. Focus on financial fundamentals: emergency fund, debt reduction, and starting to invest.",
  };

  return {
    overall,
    categories: {
      emergencyFund,
      downPayment,
      debtToIncome,
      debtLevel,
      savingsRate,
      investmentDiversification,
    },
    grade,
    summary: summaries[grade],
  };
}
