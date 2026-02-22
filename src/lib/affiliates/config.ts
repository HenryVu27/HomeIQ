export interface AffiliateLink {
  id: string;
  name: string;
  category: "hysa" | "mortgage" | "investment" | "insurance" | "credit";
  url: string;
  description: string;
  cta: string;
  logo?: string;
  conditions: {
    minReadinessScore?: number;
    maxReadinessScore?: number;
    requiresFeature?: string;
    investPathWins?: boolean;
    buyPathWins?: boolean;
    lowSavingsApy?: boolean;
  };
}

export const AFFILIATE_LINKS: AffiliateLink[] = [
  {
    id: "hysa-1",
    name: "High-Yield Savings",
    category: "hysa",
    url: "/api/affiliate/click?id=hysa-1",
    description: "Earn up to 5.0% APY on your down payment savings",
    cta: "Open HYSA Account",
    conditions: { lowSavingsApy: true },
  },
  {
    id: "mortgage-1",
    name: "Compare Mortgage Rates",
    category: "mortgage",
    url: "/api/affiliate/click?id=mortgage-1",
    description: "Get pre-approved and compare rates from top lenders",
    cta: "Check Your Rate",
    conditions: { minReadinessScore: 60, buyPathWins: true },
  },
  {
    id: "invest-1",
    name: "Start Investing",
    category: "investment",
    url: "/api/affiliate/click?id=invest-1",
    description: "Open a brokerage account and start building wealth",
    cta: "Open Account",
    conditions: { investPathWins: true },
  },
  {
    id: "insurance-1",
    name: "Homeowners Insurance",
    category: "insurance",
    url: "/api/affiliate/click?id=insurance-1",
    description: "Bundle and save on homeowners insurance",
    cta: "Get Quote",
    conditions: { minReadinessScore: 70, buyPathWins: true },
  },
  {
    id: "credit-1",
    name: "Improve Your Credit",
    category: "credit",
    url: "/api/affiliate/click?id=credit-1",
    description: "Free credit monitoring and score improvement tips",
    cta: "Check Score Free",
    conditions: { maxReadinessScore: 50 },
  },
];
