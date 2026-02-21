// ===== INPUT TYPES =====

export interface FinancialProfile {
  annualSalary: number;
  sideIncome: number;
  expectedRaisePct: number;       // 0.03 = 3%
  filingStatus: "single" | "married_joint" | "married_separate" | "head_of_household";
  savingsBalance: number;
  savingsApy: number;             // 0.045 = 4.5%
  rothIraBalance: number;
  rothIraAnnualContribution: number;
  four01kBalance: number;
  four01kContributionPct: number;
  employerMatchPct: number;
  employerMatchLimitPct: number;
  brokerageBalance: number;
  brokerageMonthlyContribution: number;
  cryptoBalance: number;
  studentLoanBalance: number;
  studentLoanPayment: number;
  studentLoanRate: number;
  carLoanBalance: number;
  carLoanPayment: number;
  creditCardBalance: number;
  creditCardPayment: number;
  otherDebtPayment: number;
  monthlyExpenses: number;
  currentRent: number;
}

export interface CityData {
  id: string;
  slug: string;
  name: string;
  state: string;
  medianHomePrice: number;
  medianRent: number;
  propertyTaxRate: number;
  stateIncomeTaxRate: number;
  homeAppreciationRate: number;
  rentInflationRate: number;
  costOfLivingIndex: number;
  insuranceRate: number;
}

export interface MarketAssumptions {
  mortgageRate30yr: number;
  mortgageRate15yr: number;
  inflationRate: number;
  sp500AverageReturn: number;
  sp500StdDev: number;
  rothIraLimit: number;
  rothIraCatchUpLimit: number;
  four01kLimit: number;
  capitalGainsRate: number;
}

// ===== OUTPUT TYPES =====

export interface MortgageResult {
  monthlyPI: number;
  monthlyTax: number;
  monthlyInsurance: number;
  monthlyPMI: number;
  totalMonthly: number;
  loanAmount: number;
  downPayment: number;
  downPaymentPct: number;
  totalInterestPaid: number;
  totalCostOfOwnership: number;
  amortizationSchedule: AmortizationRow[];
  breakEvenMonthVsRenting: number | null;
}

export interface AmortizationRow {
  month: number;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
  totalPrincipalPaid: number;
  totalInterestPaid: number;
  equity: number;
}

export interface InvestmentProjection {
  rothIra: YearlyBalance[];
  four01k: YearlyBalance[];
  brokerage: YearlyBalance[];
  savings: YearlyBalance[];
  totalByYear: YearlyBalance[];
}

export interface YearlyBalance {
  year: number;
  balance: number;
  contributions: number;
  growth: number;
  taxDrag: number;
}

export interface AffordabilityResult {
  monthsToAfford: number;
  targetDownPayment: number;
  targetClosingCosts: number;
  monthlyTimeline: TimelinePoint[];
  accelerators: Accelerator[];
}

export interface TimelinePoint {
  month: number;
  totalSaved: number;
  targetAmount: number;
  progressPct: number;
  salary: number;
  homePrice: number;
}

export interface Accelerator {
  description: string;
  monthsSaved: number;
  action: string;
}

export interface BuyVsInvestResult {
  buyPath: PathProjection;
  investPath: PathProjection;
  yearlyComparison: YearlyComparison[];
  winnerAtYear: Record<number, "buy" | "invest">;
  crossoverYear: number | null;
  sensitivityAnalysis: SensitivityResult[];
}

export interface PathProjection {
  netWorthByYear: { year: number; netWorth: number }[];
  totalCostByYear: { year: number; totalCost: number }[];
  finalNetWorth: number;
}

export interface YearlyComparison {
  year: number;
  buyNetWorth: number;
  investNetWorth: number;
  difference: number;
}

export interface SensitivityResult {
  variable: string;
  baseValue: number;
  adjustedValue: number;
  buyNetWorth: number;
  investNetWorth: number;
  winner: "buy" | "invest";
}

export interface ReadinessScore {
  overall: number;
  categories: {
    emergencyFund: CategoryScore;
    downPayment: CategoryScore;
    debtToIncome: CategoryScore;
    debtLevel: CategoryScore;
    savingsRate: CategoryScore;
    investmentDiversification: CategoryScore;
  };
  grade: "A" | "B" | "C" | "D" | "F";
  summary: string;
}

export interface CategoryScore {
  name: string;
  score: number;
  maxScore: number;
  status: "excellent" | "good" | "fair" | "poor";
  detail: string;
}

export interface CityComparisonResult {
  rankings: CityRanking[];
  bestOverall: string;
  bestAffordability: string;
  bestInvestment: string;
}

export interface CityRanking {
  city: CityData;
  rank: number;
  affordabilityTimeline: AffordabilityResult;
  mortgageDetails: MortgageResult;
  buyVsInvest: BuyVsInvestResult;
  readinessScore: ReadinessScore;
  monthlyCostOwning: number;
  monthlyCostRenting: number;
  netWorthAt10yr: { buy: number; invest: number };
  overallScore: number;
}

export interface FullAnalysisResult {
  cityComparison: CityComparisonResult;
  readinessScores: Record<string, ReadinessScore>;
  affordabilityTimelines: Record<string, AffordabilityResult>;
  buyVsInvestResults: Record<string, BuyVsInvestResult>;
  investmentProjection: InvestmentProjection;
}
