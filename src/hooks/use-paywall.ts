"use client";
import { useSubscription, type Tier } from "./use-subscription";

const TIER_LEVELS: Record<Tier, number> = {
  free: 0,
  plus: 1,
  pro: 2,
  lifetime: 3,
};

interface FeatureGate {
  allowed: boolean;
  requiredTier: Tier;
  upgradePrompt: string;
}

const FEATURE_REQUIREMENTS: Record<string, { tier: Tier; prompt: string }> = {
  "extra-cities": { tier: "plus", prompt: "Upgrade to Plus to compare up to 5 cities" },
  "pdf-report": { tier: "plus", prompt: "Upgrade to Plus to download PDF reports" },
  "scenarios": { tier: "pro", prompt: "Upgrade to Pro for unlimited what-if scenarios" },
  "compare-friend": { tier: "pro", prompt: "Upgrade to Pro to compare with friends" },
  "priority-data": { tier: "pro", prompt: "Upgrade to Pro for real-time market data" },
};

export function usePaywall(feature: string): FeatureGate {
  const { tier } = useSubscription();
  const requirement = FEATURE_REQUIREMENTS[feature];

  if (!requirement) {
    return { allowed: true, requiredTier: "free", upgradePrompt: "" };
  }

  const userLevel = TIER_LEVELS[tier];
  const requiredLevel = TIER_LEVELS[requirement.tier];

  return {
    allowed: userLevel >= requiredLevel,
    requiredTier: requirement.tier,
    upgradePrompt: requirement.prompt,
  };
}
