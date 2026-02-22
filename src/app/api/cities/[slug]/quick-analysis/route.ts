import { NextRequest, NextResponse } from "next/server";
import { loadCityData } from "@/lib/data/loaders/city-loader";
import { calculateMortgage } from "@/lib/calc/mortgage";
import { DEFAULT_ASSUMPTIONS, DEFAULT_DOWN_PAYMENT_PCT, CLOSING_COST_PCT } from "@/lib/calc/constants";

// ---------------------------------------------------------------------------
// Lightweight helpers — avoid importing the heavy affordability engine here
// ---------------------------------------------------------------------------

function getGrade(score: number): "A" | "B" | "C" | "D" | "F" {
  if (score >= 80) return "A";
  if (score >= 60) return "B";
  if (score >= 40) return "C";
  if (score >= 20) return "D";
  return "F";
}

/**
 * Compute a simple readiness score from just a salary + city.
 * We use the same 100-point scale as calculateReadinessScore but
 * with minimal inputs so we can keep this endpoint fast.
 */
function quickReadinessScore(
  salary: number,
  savingsBalance: number,
  medianHomePrice: number,
  propertyTaxRate: number,
  insuranceRate: number
): number {
  const monthlyIncome = salary / 12;
  const monthlyExpenses = monthlyIncome * 0.4;

  // Emergency fund score (max 15) — treat savings as 30% of salary
  const monthsCovered = monthlyExpenses > 0 ? savingsBalance / monthlyExpenses : 0;
  const emergencyScore =
    monthsCovered >= 6 ? 15 :
    monthsCovered >= 3 ? 10 :
    monthsCovered >= 1 ? 5 : 0;

  // Down payment score (max 25)
  const targetDown = medianHomePrice * DEFAULT_DOWN_PAYMENT_PCT;
  const downPct = targetDown > 0 ? savingsBalance / targetDown : 0;
  const downScore =
    downPct >= 1.0 ? 25 :
    downPct >= 0.75 ? 18 :
    downPct >= 0.5 ? 12 :
    downPct >= 0.25 ? 6 : 2;

  // DTI score (max 20) — mortgage only, no other debts
  const rate = DEFAULT_ASSUMPTIONS.mortgageRate30yr;
  const loanAmount = medianHomePrice * (1 - DEFAULT_DOWN_PAYMENT_PCT);
  const r = rate / 12;
  const monthlyPI =
    loanAmount * (r * Math.pow(1 + r, 360)) / (Math.pow(1 + r, 360) - 1);
  const monthlyTax = (medianHomePrice * propertyTaxRate) / 12;
  const monthlyIns = (medianHomePrice * insuranceRate) / 12;
  const estimatedMortgage = monthlyPI + monthlyTax + monthlyIns;
  const dti = monthlyIncome > 0 ? estimatedMortgage / monthlyIncome : 1;
  const dtiScore =
    dti < 0.28 ? 20 :
    dti < 0.36 ? 15 :
    dti < 0.43 ? 8 : 0;

  // Debt level score (max 10) — no debts assumed
  const debtScore = 10;

  // Savings rate (max 15) — assume 10% of salary going to retirement/investments
  const savingsRateScore = 8; // "on track" tier

  // Diversification (max 15) — savings only = 1 account type
  const divScore = 5;

  return Math.min(
    100,
    emergencyScore + downScore + dtiScore + debtScore + savingsRateScore + divScore
  );
}

// ---------------------------------------------------------------------------
// Route handler
// ---------------------------------------------------------------------------

interface RouteParams {
  params: Promise<{ slug: string }>;
}

export async function GET(
  request: NextRequest,
  { params }: RouteParams
): Promise<NextResponse> {
  const { slug } = await params;
  const { searchParams } = new URL(request.url);
  const salaryParam = searchParams.get("salary");

  // Validate salary
  const salary = salaryParam ? parseFloat(salaryParam) : 0;
  if (!salaryParam || isNaN(salary) || salary <= 0) {
    return NextResponse.json(
      { error: "Missing or invalid `salary` query parameter." },
      { status: 400 }
    );
  }

  // Load city
  const city = loadCityData(slug);
  if (!city) {
    return NextResponse.json({ error: "City not found." }, { status: 404 });
  }

  // Derive reasonable defaults from salary
  const savingsBalance = salary * 0.3;           // 30% of annual salary saved
  const monthlyExpenses = (salary / 12) * 0.4;  // 40% of monthly income on expenses
  const currentRent = city.medianRent;

  // Estimated down payment (20% of median home price)
  const estimatedDownPayment = city.medianHomePrice * DEFAULT_DOWN_PAYMENT_PCT;
  const closingCosts = city.medianHomePrice * CLOSING_COST_PCT;
  const totalNeeded = estimatedDownPayment + closingCosts;

  // Estimate months to save the down payment
  const monthlyIncome = salary / 12;
  const monthlySavingsCapacity =
    monthlyIncome - monthlyExpenses - currentRent;
  const currentGap = Math.max(0, totalNeeded - savingsBalance);

  let monthsToAfford: number;
  if (savingsBalance >= totalNeeded) {
    monthsToAfford = 0;
  } else if (monthlySavingsCapacity <= 0) {
    monthsToAfford = 360; // cap at 30 years
  } else {
    // Simple linear estimate (ignoring appreciation for speed)
    monthsToAfford = Math.ceil(currentGap / monthlySavingsCapacity);
    monthsToAfford = Math.min(monthsToAfford, 360);
  }

  // Mortgage calculation (30yr fixed, 20% down)
  const mortgage = calculateMortgage(
    city.medianHomePrice,
    DEFAULT_DOWN_PAYMENT_PCT,
    DEFAULT_ASSUMPTIONS.mortgageRate30yr,
    30,
    city.propertyTaxRate,
    city.insuranceRate
  );

  // Quick readiness score
  const readinessScore = quickReadinessScore(
    salary,
    savingsBalance,
    city.medianHomePrice,
    city.propertyTaxRate,
    city.insuranceRate
  );

  const readinessGrade = getGrade(readinessScore);

  return NextResponse.json({
    monthsToAfford,
    monthlyPayment: Math.round(mortgage.totalMonthly),
    readinessScore,
    readinessGrade,
    estimatedDownPayment: Math.round(estimatedDownPayment),
  });
}
