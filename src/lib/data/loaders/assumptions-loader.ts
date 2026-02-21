import type { MarketAssumptions } from "@/lib/calc/types";
import { DEFAULT_ASSUMPTIONS } from "@/lib/calc/constants";

// For now returns defaults. Will query Supabase for live mortgage rates later.
export function buildMarketAssumptions(): MarketAssumptions {
  return { ...DEFAULT_ASSUMPTIONS };
}
