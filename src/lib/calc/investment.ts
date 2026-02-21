import type { FinancialProfile, MarketAssumptions, InvestmentProjection, YearlyBalance } from "./types";
import { ROTH_IRA_LIMIT_2026, FOUR01K_LIMIT_2026 } from "./constants";

export function compoundGrowth(
  principal: number,
  monthlyContribution: number,
  annualReturn: number,
  years: number
): YearlyBalance[] {
  const monthlyRate = annualReturn / 12;
  const results: YearlyBalance[] = [];
  let balance = principal;

  for (let year = 1; year <= years; year++) {
    let yearContributions = 0;
    let yearGrowth = 0;
    for (let m = 0; m < 12; m++) {
      const growth = balance * monthlyRate;
      yearGrowth += growth;
      balance += growth + monthlyContribution;
      yearContributions += monthlyContribution;
    }
    results.push({ year, balance, contributions: yearContributions, growth: yearGrowth, taxDrag: 0 });
  }
  return results;
}

export function projectRothIRA(
  balance: number,
  annualContribution: number,
  annualReturn: number,
  years: number
): YearlyBalance[] {
  const cappedContribution = Math.min(annualContribution, ROTH_IRA_LIMIT_2026);
  return compoundGrowth(balance, cappedContribution / 12, annualReturn, years).map((yr) => ({
    ...yr,
    contributions: cappedContribution,
    taxDrag: 0,
  }));
}

export function project401k(
  balance: number,
  salary: number,
  contributionPct: number,
  matchPct: number,
  matchLimitPct: number,
  annualReturn: number,
  raiseRate: number,
  years: number
): YearlyBalance[] {
  const results: YearlyBalance[] = [];
  let currentBalance = balance;
  let currentSalary = salary;

  for (let year = 1; year <= years; year++) {
    if (year > 1) currentSalary *= 1 + raiseRate;
    const employeeContribution = Math.min(currentSalary * contributionPct, FOUR01K_LIMIT_2026);
    const matchableContribution = Math.min(contributionPct, matchLimitPct) * currentSalary;
    const employerMatch = matchableContribution * matchPct;
    const totalContribution = employeeContribution + employerMatch;
    const monthlyContribution = totalContribution / 12;
    let yearGrowth = 0;

    for (let m = 0; m < 12; m++) {
      const growth = currentBalance * (annualReturn / 12);
      yearGrowth += growth;
      currentBalance += growth + monthlyContribution;
    }
    results.push({ year, balance: currentBalance, contributions: totalContribution, growth: yearGrowth, taxDrag: 0 });
  }
  return results;
}

export function projectBrokerage(
  balance: number,
  monthlyContribution: number,
  annualReturn: number,
  capitalGainsRate: number,
  years: number
): YearlyBalance[] {
  const raw = compoundGrowth(balance, monthlyContribution, annualReturn, years);
  return raw.map((yr) => {
    const taxDrag = yr.growth * capitalGainsRate;
    return { ...yr, balance: yr.balance - taxDrag, taxDrag };
  });
}

export function projectAllInvestments(
  profile: FinancialProfile,
  assumptions: MarketAssumptions,
  years: number
): InvestmentProjection {
  const rothIra = projectRothIRA(
    profile.rothIraBalance,
    profile.rothIraAnnualContribution,
    assumptions.sp500AverageReturn,
    years
  );
  const four01k = project401k(
    profile.four01kBalance,
    profile.annualSalary,
    profile.four01kContributionPct,
    profile.employerMatchPct,
    profile.employerMatchLimitPct,
    assumptions.sp500AverageReturn,
    profile.expectedRaisePct,
    years
  );
  const brokerage = projectBrokerage(
    profile.brokerageBalance,
    profile.brokerageMonthlyContribution,
    assumptions.sp500AverageReturn,
    assumptions.capitalGainsRate,
    years
  );
  const savings = compoundGrowth(profile.savingsBalance, 0, profile.savingsApy, years);

  const totalByYear: YearlyBalance[] = [];
  for (let i = 0; i < years; i++) {
    totalByYear.push({
      year: i + 1,
      balance: rothIra[i].balance + four01k[i].balance + brokerage[i].balance + savings[i].balance,
      contributions: rothIra[i].contributions + four01k[i].contributions + brokerage[i].contributions,
      growth: rothIra[i].growth + four01k[i].growth + brokerage[i].growth + savings[i].growth,
      taxDrag: brokerage[i].taxDrag,
    });
  }
  return { rothIra, four01k, brokerage, savings, totalByYear };
}
