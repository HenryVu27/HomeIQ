export const TAX_BRACKETS_2026 = {
  single: [
    { min: 0, max: 11925, rate: 0.10 },
    { min: 11925, max: 48475, rate: 0.12 },
    { min: 48475, max: 103350, rate: 0.22 },
    { min: 103350, max: 197300, rate: 0.24 },
    { min: 197300, max: 250525, rate: 0.32 },
    { min: 250525, max: 626350, rate: 0.35 },
    { min: 626350, max: Infinity, rate: 0.37 },
  ],
  married_joint: [
    { min: 0, max: 23850, rate: 0.10 },
    { min: 23850, max: 96950, rate: 0.12 },
    { min: 96950, max: 206700, rate: 0.22 },
    { min: 206700, max: 394600, rate: 0.24 },
    { min: 394600, max: 501050, rate: 0.32 },
    { min: 501050, max: 751600, rate: 0.35 },
    { min: 751600, max: Infinity, rate: 0.37 },
  ],
  married_separate: [
    { min: 0, max: 11925, rate: 0.10 },
    { min: 11925, max: 48475, rate: 0.12 },
    { min: 48475, max: 103350, rate: 0.22 },
    { min: 103350, max: 197300, rate: 0.24 },
    { min: 197300, max: 250525, rate: 0.32 },
    { min: 250525, max: 375800, rate: 0.35 },
    { min: 375800, max: Infinity, rate: 0.37 },
  ],
  head_of_household: [
    { min: 0, max: 17000, rate: 0.10 },
    { min: 17000, max: 64850, rate: 0.12 },
    { min: 64850, max: 103350, rate: 0.22 },
    { min: 103350, max: 197300, rate: 0.24 },
    { min: 197300, max: 250500, rate: 0.32 },
    { min: 250500, max: 626350, rate: 0.35 },
    { min: 626350, max: Infinity, rate: 0.37 },
  ],
} as const;

export const STANDARD_DEDUCTION_2026 = {
  single: 15000,
  married_joint: 30000,
  married_separate: 15000,
  head_of_household: 22500,
} as const;

export const SOCIAL_SECURITY_RATE = 0.062;
export const SOCIAL_SECURITY_WAGE_BASE_2026 = 176100;
export const MEDICARE_RATE = 0.0145;

export const ROTH_IRA_LIMIT_2026 = 7500;
export const ROTH_IRA_CATCHUP_2026 = 8600;
export const FOUR01K_LIMIT_2026 = 23500;
export const FOUR01K_CATCHUP_2026 = 7500;

export const LONG_TERM_CAPITAL_GAINS_RATE = 0.15;
export const CLOSING_COST_PCT = 0.03;
export const MAINTENANCE_PCT = 0.01;
export const HOMEOWNERS_INSURANCE_PCT = 0.0035;
export const DEFAULT_DOWN_PAYMENT_PCT = 0.20;

export const PMI_RATES: Record<number, number> = {
  95: 0.0103,
  90: 0.00875,
  85: 0.00625,
  80: 0.00375,
};

export const DEFAULT_ASSUMPTIONS: import("./types").MarketAssumptions = {
  mortgageRate30yr: 0.06875,
  mortgageRate15yr: 0.06125,
  inflationRate: 0.025,
  sp500AverageReturn: 0.10,
  sp500StdDev: 0.15,
  rothIraLimit: ROTH_IRA_LIMIT_2026,
  rothIraCatchUpLimit: ROTH_IRA_CATCHUP_2026,
  four01kLimit: FOUR01K_LIMIT_2026,
  capitalGainsRate: LONG_TERM_CAPITAL_GAINS_RATE,
};
