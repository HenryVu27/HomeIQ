"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { matchAffiliates } from "@/lib/affiliates/matcher";
import type { ReadinessScore, BuyVsInvestResult } from "@/lib/calc/types";
import type { AffiliateLink } from "@/lib/affiliates/config";

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface AffiliateRecommendationsProps {
  readinessScore: ReadinessScore;
  buyVsInvestResult?: BuyVsInvestResult;
  savingsApy?: number;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const CATEGORY_STYLES: Record<
  AffiliateLink["category"],
  { label: string; className: string }
> = {
  hysa: {
    label: "Savings",
    className: "bg-emerald-100 text-emerald-800 border-emerald-200",
  },
  mortgage: {
    label: "Mortgage",
    className: "bg-blue-100 text-blue-800 border-blue-200",
  },
  investment: {
    label: "Investing",
    className: "bg-violet-100 text-violet-800 border-violet-200",
  },
  insurance: {
    label: "Insurance",
    className: "bg-orange-100 text-orange-800 border-orange-200",
  },
  credit: {
    label: "Credit",
    className: "bg-yellow-100 text-yellow-800 border-yellow-200",
  },
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function AffiliateRecommendations({
  readinessScore,
  buyVsInvestResult,
  savingsApy,
}: AffiliateRecommendationsProps) {
  const matches = matchAffiliates({
    readinessScore,
    buyVsInvestResult,
    savingsApy,
  }).slice(0, 3);

  if (matches.length === 0) return null;

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold tracking-tight">
          Personalized Recommendations
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Based on your financial profile and readiness score.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {matches.map((affiliate) => {
          const categoryStyle =
            CATEGORY_STYLES[affiliate.category] ?? CATEGORY_STYLES.credit;

          return (
            <Card
              key={affiliate.id}
              className="shadow-sm transition-shadow duration-200 hover:shadow-md"
            >
              <CardContent className="p-5 flex flex-col gap-3 h-full">
                {/* Header row */}
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-semibold leading-tight">
                    {affiliate.name}
                  </h3>
                  <Badge
                    variant="outline"
                    className={cn(
                      "shrink-0 text-xs",
                      categoryStyle.className
                    )}
                  >
                    {categoryStyle.label}
                  </Badge>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  {affiliate.description}
                </p>

                {/* CTA */}
                <Button
                  asChild
                  size="sm"
                  className="w-full transition-colors duration-150 active:scale-[0.98]"
                >
                  <a
                    href={affiliate.url}
                    rel="noopener noreferrer sponsored"
                    className="flex items-center gap-1.5"
                  >
                    {affiliate.cta}
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Disclaimer */}
      <p className="text-xs text-muted-foreground">
        These are affiliate links. We may earn a commission if you sign up
        through them, at no extra cost to you.
      </p>
    </section>
  );
}
