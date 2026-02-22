import { AFFILIATE_LINKS, type AffiliateLink } from "./config";
import type { ReadinessScore, BuyVsInvestResult } from "@/lib/calc/types";

interface MatchContext {
  readinessScore: ReadinessScore;
  buyVsInvestResult?: BuyVsInvestResult;
  savingsApy?: number;
}

export function matchAffiliates(context: MatchContext): AffiliateLink[] {
  return AFFILIATE_LINKS.filter((link) => {
    const c = link.conditions;

    if (
      c.minReadinessScore !== undefined &&
      context.readinessScore.overall < c.minReadinessScore
    )
      return false;

    if (
      c.maxReadinessScore !== undefined &&
      context.readinessScore.overall > c.maxReadinessScore
    )
      return false;

    // Only show HYSA link when the user's current savings APY is below 4% (low rate)
    if (
      c.lowSavingsApy &&
      context.savingsApy !== undefined &&
      context.savingsApy >= 0.04
    )
      return false;

    if (c.buyPathWins && context.buyVsInvestResult) {
      const winner10 = context.buyVsInvestResult.winnerAtYear[10];
      if (winner10 !== "buy") return false;
    }

    if (c.investPathWins && context.buyVsInvestResult) {
      const winner10 = context.buyVsInvestResult.winnerAtYear[10];
      if (winner10 !== "invest") return false;
    }

    return true;
  });
}
