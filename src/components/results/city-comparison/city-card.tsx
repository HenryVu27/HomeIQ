"use client";

import { Trophy, MapPin, DollarSign, Home, Clock, TrendingUp } from "lucide-react";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { MetricRow } from "./metric-row";
import { cn } from "@/lib/utils";
import type { CityRanking } from "@/lib/calc/types";

interface CityCardProps {
  ranking: CityRanking;
  bestAffordability: string;
  bestInvestment: string;
}

const RANK_STYLES: Record<number, { bg: string; text: string; ring: string; label: string }> = {
  1: {
    bg: "bg-amber-100 dark:bg-amber-900/30",
    text: "text-amber-700 dark:text-amber-400",
    ring: "ring-amber-300 dark:ring-amber-700",
    label: "Gold",
  },
  2: {
    bg: "bg-slate-100 dark:bg-slate-800/50",
    text: "text-slate-600 dark:text-slate-300",
    ring: "ring-slate-300 dark:ring-slate-600",
    label: "Silver",
  },
  3: {
    bg: "bg-orange-100 dark:bg-orange-900/30",
    text: "text-orange-700 dark:text-orange-400",
    ring: "ring-orange-300 dark:ring-orange-700",
    label: "Bronze",
  },
};

function formatCurrency(amount: number): string {
  if (amount >= 1_000_000) {
    return `$${(amount / 1_000_000).toFixed(2)}M`;
  }
  if (amount >= 1_000) {
    return `$${(amount / 1_000).toFixed(0)}K`;
  }
  return `$${amount.toFixed(0)}`;
}

function formatMonthly(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

function gradeColor(grade: string): string {
  switch (grade) {
    case "A":
      return "text-emerald-600 dark:text-emerald-400";
    case "B":
      return "text-green-600 dark:text-green-400";
    case "C":
      return "text-amber-600 dark:text-amber-400";
    case "D":
      return "text-orange-600 dark:text-orange-400";
    case "F":
      return "text-red-600 dark:text-red-400";
    default:
      return "text-muted-foreground";
  }
}

export function CityCard({ ranking, bestAffordability, bestInvestment }: CityCardProps) {
  const { city, rank, mortgageDetails, monthlyCostOwning, monthlyCostRenting,
    affordabilityTimeline, netWorthAt10yr, readinessScore, overallScore } = ranking;

  const rankStyle = RANK_STYLES[rank] ?? {
    bg: "bg-muted",
    text: "text-muted-foreground",
    ring: "ring-border",
    label: `#${rank}`,
  };

  const isBestAffordability = city.id === bestAffordability;
  const isBestInvestment = city.id === bestInvestment;

  const timelineYears = (affordabilityTimeline.monthsToAfford / 12).toFixed(1);
  const netWorthDiff = netWorthAt10yr.buy - netWorthAt10yr.invest;
  const netWorthWinner = netWorthDiff > 0 ? "buy" : "invest";

  return (
    <Card
      className={cn(
        "flex flex-col gap-0 py-0 overflow-hidden transition-shadow duration-200 hover:shadow-md",
        rank === 1 && "ring-2 ring-amber-300 dark:ring-amber-700"
      )}
    >
      {/* Header */}
      <CardHeader className="px-5 pt-5 pb-0 gap-3">
        <div className="flex items-start justify-between gap-2">
          {/* Rank badge */}
          <div
            className={cn(
              "flex items-center justify-center size-9 rounded-full shrink-0 ring-2 font-bold text-sm",
              rankStyle.bg,
              rankStyle.text,
              rankStyle.ring
            )}
          >
            {rank <= 3 ? (
              <Trophy className="size-4" />
            ) : (
              <span>#{rank}</span>
            )}
          </div>

          {/* City name */}
          <div className="flex-1 min-w-0">
            <h3 className="text-base font-semibold tracking-tight leading-tight truncate">
              {city.name}
            </h3>
            <div className="flex items-center gap-1 mt-0.5">
              <MapPin className="size-3 text-muted-foreground shrink-0" />
              <span className="text-xs text-muted-foreground">{city.state}</span>
            </div>
          </div>

          {/* Rank label */}
          <span
            className={cn("text-xs font-semibold tabular-nums shrink-0", rankStyle.text)}
          >
            #{rank}
          </span>
        </div>

        {/* Special badges */}
        {(isBestAffordability || isBestInvestment) && (
          <div className="flex flex-wrap gap-1.5">
            {isBestAffordability && (
              <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400 border-0 text-xs">
                Best Affordability
              </Badge>
            )}
            {isBestInvestment && (
              <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400 border-0 text-xs">
                Best Investment
              </Badge>
            )}
          </div>
        )}
      </CardHeader>

      <CardContent className="px-5 pt-4 pb-5 flex flex-col gap-0">
        <Separator className="mb-2" />

        {/* Metric rows */}
        <div className="flex flex-col">
          <MetricRow
            icon={<Home className="size-3.5" />}
            label="Median Home Price"
            value={formatCurrency(city.medianHomePrice)}
          />
          <MetricRow
            icon={<DollarSign className="size-3.5" />}
            label="Monthly (Owning)"
            value={formatMonthly(monthlyCostOwning)}
            subValue={`${formatCurrency(mortgageDetails.downPayment)} down`}
          />
          <MetricRow
            icon={<DollarSign className="size-3.5" />}
            label="Monthly (Renting)"
            value={formatMonthly(monthlyCostRenting)}
          />
          <MetricRow
            icon={<Clock className="size-3.5" />}
            label="Affordability Timeline"
            value={`${timelineYears} yrs`}
            subValue={`${affordabilityTimeline.monthsToAfford} months`}
          />
          <MetricRow
            icon={<TrendingUp className="size-3.5" />}
            label="10yr Net Worth (Buy)"
            value={formatCurrency(netWorthAt10yr.buy)}
            subValue={
              netWorthWinner === "buy"
                ? `+${formatCurrency(Math.abs(netWorthDiff))} vs invest`
                : `-${formatCurrency(Math.abs(netWorthDiff))} vs invest`
            }
          />
        </div>

        <Separator className="my-2" />

        {/* Readiness score */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs text-muted-foreground">Readiness Score</span>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground tabular-nums">
              {readinessScore.overall}/100
            </span>
            <span
              className={cn(
                "text-sm font-bold leading-none",
                gradeColor(readinessScore.grade)
              )}
            >
              {readinessScore.grade}
            </span>
          </div>
        </div>

        <Separator className="my-2" />

        {/* Composite score progress bar */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Overall Score</span>
            <span className="text-xs font-semibold tabular-nums text-foreground">
              {overallScore.toFixed(1)} / 100
            </span>
          </div>
          <Progress
            value={overallScore}
            className="h-1.5"
          />
        </div>
      </CardContent>
    </Card>
  );
}
