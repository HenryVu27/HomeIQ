import type {
  CityData,
  MarketAssumptions,
  BuyVsInvestResult,
  PathProjection,
  YearlyComparison,
  SensitivityResult,
} from "./types";
import { calculateMortgage } from "./mortgage";
import { CLOSING_COST_PCT, MAINTENANCE_PCT, DEFAULT_DOWN_PAYMENT_PCT } from "./constants";

/**
 * Public API: compares the buy path vs the invest path, including sensitivity analysis.
 */
export function compareBuyVsInvest(
  city: CityData,
  assumptions: MarketAssumptions,
  years: number = 10,
  downPaymentPct: number = DEFAULT_DOWN_PAYMENT_PCT
): BuyVsInvestResult {
  const core = _compare(city, assumptions, years, downPaymentPct);
  const sensitivityAnalysis = runSensitivityAnalysis(city, assumptions, years, downPaymentPct);

  return { ...core, sensitivityAnalysis };
}

/**
 * Internal comparison logic (no sensitivity analysis) to avoid infinite recursion.
 */
function _compare(
  city: CityData,
  assumptions: MarketAssumptions,
  years: number,
  downPaymentPct: number
): Omit<BuyVsInvestResult, "sensitivityAnalysis"> {
  const buyPath = projectBuyPath(city, assumptions, years, downPaymentPct);
  const investPath = projectInvestPath(city, assumptions, years, downPaymentPct);
  const yearlyComparison = buildYearlyComparison(buyPath, investPath, years);

  const winnerAtYear: Record<number, "buy" | "invest"> = {};
  let crossoverYear: number | null = null;
  let prevWinner: "buy" | "invest" | null = null;

  for (const yr of yearlyComparison) {
    const winner = yr.buyNetWorth >= yr.investNetWorth ? "buy" : "invest";
    winnerAtYear[yr.year] = winner;
    if (prevWinner && prevWinner !== winner && crossoverYear === null) {
      crossoverYear = yr.year;
    }
    prevWinner = winner;
  }

  return { buyPath, investPath, yearlyComparison, winnerAtYear, crossoverYear };
}

function projectBuyPath(
  city: CityData,
  assumptions: MarketAssumptions,
  years: number,
  downPaymentPct: number
): PathProjection {
  const mortgage = calculateMortgage(
    city.medianHomePrice,
    downPaymentPct,
    assumptions.mortgageRate30yr,
    30,
    city.propertyTaxRate,
    city.insuranceRate
  );
  const downPayment = city.medianHomePrice * downPaymentPct;
  const closingCosts = city.medianHomePrice * CLOSING_COST_PCT;

  const netWorthByYear: { year: number; netWorth: number }[] = [];
  const totalCostByYear: { year: number; totalCost: number }[] = [];
  let totalCost = downPayment + closingCosts;

  for (let year = 1; year <= years; year++) {
    const monthIndex = year * 12 - 1;
    const scheduleRow =
      mortgage.amortizationSchedule[
        Math.min(monthIndex, mortgage.amortizationSchedule.length - 1)
      ];
    const homeValue =
      city.medianHomePrice * Math.pow(1 + city.homeAppreciationRate, year);
    const equity = homeValue - scheduleRow.balance;

    const yearlyMaintenance = homeValue * MAINTENANCE_PCT;
    totalCost += mortgage.totalMonthly * 12 + yearlyMaintenance;

    netWorthByYear.push({ year, netWorth: equity });
    totalCostByYear.push({ year, totalCost });
  }

  return {
    netWorthByYear,
    totalCostByYear,
    finalNetWorth: netWorthByYear[netWorthByYear.length - 1]?.netWorth ?? 0,
  };
}

function projectInvestPath(
  city: CityData,
  assumptions: MarketAssumptions,
  years: number,
  downPaymentPct: number
): PathProjection {
  const downPayment = city.medianHomePrice * downPaymentPct;
  const closingCosts = city.medianHomePrice * CLOSING_COST_PCT;
  const mortgage = calculateMortgage(
    city.medianHomePrice,
    downPaymentPct,
    assumptions.mortgageRate30yr,
    30,
    city.propertyTaxRate,
    city.insuranceRate
  );

  // Invest the down payment + closing costs upfront
  let investmentBalance = downPayment + closingCosts;
  const monthlyReturn = assumptions.sp500AverageReturn / 12;

  const netWorthByYear: { year: number; netWorth: number }[] = [];
  const totalCostByYear: { year: number; totalCost: number }[] = [];
  let totalCost = 0;
  let rent = city.medianRent;

  for (let year = 1; year <= years; year++) {
    for (let m = 0; m < 12; m++) {
      // Monthly savings difference: mortgage total cost - rent (if positive, invest the surplus)
      const monthlySavings =
        mortgage.totalMonthly +
        (city.medianHomePrice * MAINTENANCE_PCT) / 12 -
        rent;
      if (monthlySavings > 0) {
        investmentBalance += monthlySavings;
      }

      // Investment growth
      investmentBalance *= 1 + monthlyReturn;

      totalCost += rent;

      // Rent inflates at year boundary
      if (m === 11) rent *= 1 + city.rentInflationRate;
    }

    netWorthByYear.push({ year, netWorth: investmentBalance });
    totalCostByYear.push({ year, totalCost });
  }

  return {
    netWorthByYear,
    totalCostByYear,
    finalNetWorth: netWorthByYear[netWorthByYear.length - 1]?.netWorth ?? 0,
  };
}

function buildYearlyComparison(
  buyPath: PathProjection,
  investPath: PathProjection,
  years: number
): YearlyComparison[] {
  const comparisons: YearlyComparison[] = [];
  for (let i = 0; i < years; i++) {
    const buyNW = buyPath.netWorthByYear[i]?.netWorth ?? 0;
    const investNW = investPath.netWorthByYear[i]?.netWorth ?? 0;
    comparisons.push({
      year: i + 1,
      buyNetWorth: buyNW,
      investNetWorth: investNW,
      difference: buyNW - investNW,
    });
  }
  return comparisons;
}

function runSensitivityAnalysis(
  city: CityData,
  assumptions: MarketAssumptions,
  years: number,
  downPaymentPct: number
): SensitivityResult[] {
  const results: SensitivityResult[] = [];

  // Vary appreciation +2%
  const highAppreciation = {
    ...city,
    homeAppreciationRate: city.homeAppreciationRate + 0.02,
  };
  const highAppResult = _compare(highAppreciation, assumptions, years, downPaymentPct);
  results.push({
    variable: "Home Appreciation",
    baseValue: city.homeAppreciationRate,
    adjustedValue: city.homeAppreciationRate + 0.02,
    buyNetWorth: highAppResult.buyPath.finalNetWorth,
    investNetWorth: highAppResult.investPath.finalNetWorth,
    winner:
      highAppResult.buyPath.finalNetWorth >= highAppResult.investPath.finalNetWorth
        ? "buy"
        : "invest",
  });

  // Vary appreciation -2%
  const lowAppreciation = {
    ...city,
    homeAppreciationRate: Math.max(0, city.homeAppreciationRate - 0.02),
  };
  const lowAppResult = _compare(lowAppreciation, assumptions, years, downPaymentPct);
  results.push({
    variable: "Home Appreciation (Low)",
    baseValue: city.homeAppreciationRate,
    adjustedValue: Math.max(0, city.homeAppreciationRate - 0.02),
    buyNetWorth: lowAppResult.buyPath.finalNetWorth,
    investNetWorth: lowAppResult.investPath.finalNetWorth,
    winner:
      lowAppResult.buyPath.finalNetWorth >= lowAppResult.investPath.finalNetWorth
        ? "buy"
        : "invest",
  });

  // Vary market return +3%
  const highReturn = {
    ...assumptions,
    sp500AverageReturn: assumptions.sp500AverageReturn + 0.03,
  };
  const highReturnResult = _compare(city, highReturn, years, downPaymentPct);
  results.push({
    variable: "Market Return (High)",
    baseValue: assumptions.sp500AverageReturn,
    adjustedValue: assumptions.sp500AverageReturn + 0.03,
    buyNetWorth: highReturnResult.buyPath.finalNetWorth,
    investNetWorth: highReturnResult.investPath.finalNetWorth,
    winner:
      highReturnResult.buyPath.finalNetWorth >= highReturnResult.investPath.finalNetWorth
        ? "buy"
        : "invest",
  });

  // Vary market return -3%
  const lowReturn = {
    ...assumptions,
    sp500AverageReturn: Math.max(0.02, assumptions.sp500AverageReturn - 0.03),
  };
  const lowReturnResult = _compare(city, lowReturn, years, downPaymentPct);
  results.push({
    variable: "Market Return (Low)",
    baseValue: assumptions.sp500AverageReturn,
    adjustedValue: Math.max(0.02, assumptions.sp500AverageReturn - 0.03),
    buyNetWorth: lowReturnResult.buyPath.finalNetWorth,
    investNetWorth: lowReturnResult.investPath.finalNetWorth,
    winner:
      lowReturnResult.buyPath.finalNetWorth >= lowReturnResult.investPath.finalNetWorth
        ? "buy"
        : "invest",
  });

  // Vary rent inflation +1%
  const highRent = {
    ...city,
    rentInflationRate: city.rentInflationRate + 0.01,
  };
  const highRentResult = _compare(highRent, assumptions, years, downPaymentPct);
  results.push({
    variable: "Rent Inflation (High)",
    baseValue: city.rentInflationRate,
    adjustedValue: city.rentInflationRate + 0.01,
    buyNetWorth: highRentResult.buyPath.finalNetWorth,
    investNetWorth: highRentResult.investPath.finalNetWorth,
    winner:
      highRentResult.buyPath.finalNetWorth >= highRentResult.investPath.finalNetWorth
        ? "buy"
        : "invest",
  });

  return results;
}
