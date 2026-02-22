export const PRODUCTS = {
  plus: {
    name: "Plus",
    description: "Compare up to 5 cities, PDF reports",
    priceMonthly: 299, // $2.99 in cents
  },
  pro: {
    name: "Pro",
    description: "Unlimited scenarios, friend comparison, priority data",
    priceMonthly: 499, // $4.99
  },
  lifetime: {
    name: "Lifetime",
    description: "All Pro features, forever",
    priceOnetime: 2999, // $29.99
  },
} as const;

export const MICRO_PURCHASES = {
  "pdf-report": { name: "PDF Report", price: 199, description: "Downloadable PDF of your analysis" },
  "extra-cities": { name: "Extra Cities Pack", price: 99, description: "Add 3 more cities to compare" },
  "gift-analysis": { name: "Gift Analysis", price: 299, description: "Send a free analysis to a friend" },
  "scenario-pack": { name: "Scenario Pack", price: 99, description: "10 additional what-if scenarios" },
} as const;

export type ProductId = keyof typeof PRODUCTS;
export type MicroPurchaseId = keyof typeof MICRO_PURCHASES;
