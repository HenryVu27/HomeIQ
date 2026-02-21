import { z } from "zod";

export const incomeSchema = z.object({
  annualSalary: z.number().min(0).max(10000000),
  sideIncome: z.number().min(0).default(0),
  expectedRaisePct: z.number().min(0).max(0.50).default(0.03),
  filingStatus: z.enum(["single", "married_joint", "married_separate", "head_of_household"]).default("single"),
});

export const savingsSchema = z.object({
  savingsBalance: z.number().min(0).default(0),
  savingsApy: z.number().min(0).max(0.20).default(0.045),
  rothIraBalance: z.number().min(0).default(0),
  rothIraAnnualContribution: z.number().min(0).default(0),
  four01kBalance: z.number().min(0).default(0),
  four01kContributionPct: z.number().min(0).max(1).default(0),
  employerMatchPct: z.number().min(0).max(1).default(0),
  employerMatchLimitPct: z.number().min(0).max(1).default(0),
  brokerageBalance: z.number().min(0).default(0),
  brokerageMonthlyContribution: z.number().min(0).default(0),
  cryptoBalance: z.number().min(0).default(0),
});

export const debtsSchema = z.object({
  studentLoanBalance: z.number().min(0).default(0),
  studentLoanPayment: z.number().min(0).default(0),
  studentLoanRate: z.number().min(0).max(0.30).default(0),
  carLoanBalance: z.number().min(0).default(0),
  carLoanPayment: z.number().min(0).default(0),
  creditCardBalance: z.number().min(0).default(0),
  creditCardPayment: z.number().min(0).default(0),
  otherDebtPayment: z.number().min(0).default(0),
  monthlyExpenses: z.number().min(0),
  currentRent: z.number().min(0).default(0),
});

export const citySelectionSchema = z.object({
  selectedCities: z.array(z.string()).min(1).max(5),
});

export type IncomeData = z.infer<typeof incomeSchema>;
export type SavingsData = z.infer<typeof savingsSchema>;
export type DebtsData = z.infer<typeof debtsSchema>;
export type CitySelectionData = z.infer<typeof citySelectionSchema>;
