import type {
  FinancialProfile,
  CityData,
  AffordabilityResult,
  TimelinePoint,
  Accelerator,
  MarketAssumptions,
} from "./types";
import {
  CLOSING_COST_PCT,
  DEFAULT_DOWN_PAYMENT_PCT,
  DEFAULT_ASSUMPTIONS,
} from "./constants";
import { calculateTakeHomePay } from "./tax";

interface CoreTimelineResult {
  monthsToAfford: number;
  targetDownPayment: number;
  targetClosingCosts: number;
  monthlyTimeline: TimelinePoint[];
}

function computeTimeline(
  profile: FinancialProfile,
  city: CityData,
  downPaymentPct: number
): CoreTimelineResult {
  const maxMonths = 360;
  const monthlyTimeline: TimelinePoint[] = [];

  let savings = profile.savingsBalance;
  let salary = profile.annualSalary + profile.sideIncome;
  const homePrice = city.medianHomePrice;

  const initialTarget =
    homePrice * downPaymentPct + homePrice * CLOSING_COST_PCT;
  if (savings >= initialTarget) {
    return {
      monthsToAfford: 0,
      targetDownPayment: homePrice * downPaymentPct,
      targetClosingCosts: homePrice * CLOSING_COST_PCT,
      monthlyTimeline: [
        {
          month: 0,
          totalSaved: savings,
          targetAmount: initialTarget,
          progressPct: savings / initialTarget,
          salary,
          homePrice,
        },
      ],
    };
  }

  const preTax401k = salary * profile.four01kContributionPct;
  let monthlyTakeHome = calculateTakeHomePay(
    salary,
    profile.filingStatus,
    preTax401k,
    city.stateIncomeTaxRate
  ).monthlyTakeHome;

  const monthlyDebtPayments =
    profile.studentLoanPayment +
    profile.carLoanPayment +
    profile.creditCardPayment +
    profile.otherDebtPayment;
  const monthlyInvestments =
    profile.rothIraAnnualContribution / 12 +
    profile.brokerageMonthlyContribution;

  let monthsToAfford = maxMonths;

  for (let month = 1; month <= maxMonths; month++) {
    if (month > 1 && month % 12 === 1) {
      salary *= 1 + profile.expectedRaisePct;
      const newPreTax401k = salary * profile.four01kContributionPct;
      monthlyTakeHome = calculateTakeHomePay(
        salary,
        profile.filingStatus,
        newPreTax401k,
        city.stateIncomeTaxRate
      ).monthlyTakeHome;
    }

    const currentHomePrice =
      city.medianHomePrice *
      Math.pow(1 + city.homeAppreciationRate, month / 12);
    const targetAmount =
      currentHomePrice * downPaymentPct + currentHomePrice * CLOSING_COST_PCT;

    const monthlySavings =
      monthlyTakeHome -
      profile.monthlyExpenses -
      profile.currentRent -
      monthlyDebtPayments -
      monthlyInvestments;
    const interestEarned = savings * (profile.savingsApy / 12);
    savings += Math.max(0, monthlySavings) + interestEarned;

    const progressPct = savings / targetAmount;

    monthlyTimeline.push({
      month,
      totalSaved: savings,
      targetAmount,
      progressPct,
      salary,
      homePrice: currentHomePrice,
    });

    if (savings >= targetAmount && monthsToAfford === maxMonths) {
      monthsToAfford = month;
      break;
    }
  }

  const finalHomePrice =
    city.medianHomePrice *
    Math.pow(1 + city.homeAppreciationRate, monthsToAfford / 12);

  return {
    monthsToAfford,
    targetDownPayment: finalHomePrice * downPaymentPct,
    targetClosingCosts: finalHomePrice * CLOSING_COST_PCT,
    monthlyTimeline,
  };
}

export function calculateAffordabilityTimeline(
  profile: FinancialProfile,
  city: CityData,
  assumptions: MarketAssumptions = DEFAULT_ASSUMPTIONS,
  downPaymentPct: number = DEFAULT_DOWN_PAYMENT_PCT
): AffordabilityResult {
  const core = computeTimeline(profile, city, downPaymentPct);

  const accelerators =
    core.monthsToAfford > 0
      ? findAccelerators(profile, city, core.monthsToAfford, downPaymentPct)
      : [];

  return { ...core, accelerators };
}

function findAccelerators(
  profile: FinancialProfile,
  city: CityData,
  baselineMonths: number,
  downPaymentPct: number
): Accelerator[] {
  const accelerators: Accelerator[] = [];

  // Try saving $200 more per month
  const frugalProfile = {
    ...profile,
    monthlyExpenses: profile.monthlyExpenses - 200,
  };
  const frugalResult = computeTimeline(frugalProfile, city, downPaymentPct);
  const frugalSaved = baselineMonths - frugalResult.monthsToAfford;
  if (frugalSaved > 0) {
    accelerators.push({
      description: "Cut $200/mo from expenses",
      monthsSaved: frugalSaved,
      action:
        "Review subscriptions, dining out, and discretionary spending",
    });
  }

  // Try 10% down payment
  if (downPaymentPct > 0.1) {
    const lowDownResult = computeTimeline(profile, city, 0.1);
    const lowDownSaved = baselineMonths - lowDownResult.monthsToAfford;
    if (lowDownSaved > 0) {
      accelerators.push({
        description: `Put 10% down instead of ${(downPaymentPct * 100).toFixed(0)}%`,
        monthsSaved: lowDownSaved,
        action: "Accept PMI payments (~$100-200/mo) to buy sooner",
      });
    }
  }

  // Try 5% cheaper home
  const cheaperCity = {
    ...city,
    medianHomePrice: city.medianHomePrice * 0.95,
  };
  const cheaperResult = computeTimeline(profile, cheaperCity, downPaymentPct);
  const cheaperSaved = baselineMonths - cheaperResult.monthsToAfford;
  if (cheaperSaved > 0) {
    accelerators.push({
      description: "Target a home 5% below median price",
      monthsSaved: cheaperSaved,
      action: "Look at homes priced below the city median",
    });
  }

  return accelerators.sort((a, b) => b.monthsSaved - a.monthsSaved);
}
