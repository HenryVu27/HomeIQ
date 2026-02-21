"use client";

import { Home, TrendingUp, DollarSign, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { PathProjection } from "@/lib/calc/types";
import { cn } from "@/lib/utils";

interface PathBreakdownProps {
  buyPath: PathProjection;
  investPath: PathProjection;
  years: number;
  className?: string;
}

function formatDollar(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

interface PathCardProps {
  title: string;
  icon: React.ReactNode;
  path: PathProjection;
  years: number;
  isWinner: boolean;
  color: "blue" | "emerald";
}

function PathCard({ title, icon, path, years, isWinner, color }: PathCardProps) {
  const netWorthAtYear = path.netWorthByYear.find((y) => y.year === years)?.netWorth ?? path.finalNetWorth;
  const totalCostAtYear = path.totalCostByYear.find((y) => y.year === years)?.totalCost ?? 0;

  const colorMap = {
    blue: {
      badge: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
      icon: "text-blue-500",
      value: "text-blue-600 dark:text-blue-400",
      border: "border-blue-200 dark:border-blue-800",
      ring: "ring-2 ring-blue-500/30",
    },
    emerald: {
      badge: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
      icon: "text-emerald-500",
      value: "text-emerald-600 dark:text-emerald-400",
      border: "border-emerald-200 dark:border-emerald-800",
      ring: "ring-2 ring-emerald-500/30",
    },
  };

  const styles = colorMap[color];

  return (
    <Card className={cn("flex-1 transition-shadow duration-200", isWinner && styles.ring)}>
      <CardContent className="p-5 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className={cn("size-4 flex items-center justify-center", styles.icon)}>
              {icon}
            </span>
            <span className="font-semibold text-sm text-foreground">{title}</span>
          </div>
          {isWinner && (
            <Badge className={cn("gap-1 text-xs font-medium border-0", styles.badge)}>
              <Award className="size-3" />
              Winner
            </Badge>
          )}
        </div>

        {/* Primary metric */}
        <div>
          <p className="text-xs text-muted-foreground leading-relaxed mb-0.5">
            Net Worth at Year {years}
          </p>
          <p className={cn("text-2xl font-semibold tracking-tight tabular-nums", styles.value)}>
            {formatDollar(netWorthAtYear)}
          </p>
        </div>

        {/* Secondary metrics */}
        <div className="space-y-2 border-t pt-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <DollarSign className="size-3" />
              Total Cost
            </span>
            <span className="text-xs font-medium tabular-nums text-foreground">
              {formatDollar(totalCostAtYear)}
            </span>
          </div>

          {color === "blue" ? (
            <>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Includes equity</span>
                <span className="text-xs text-muted-foreground">+ appreciation</span>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Includes market</span>
                <span className="text-xs text-muted-foreground">returns compounded</span>
              </div>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export function PathBreakdown({ buyPath, investPath, years, className }: PathBreakdownProps) {
  const buyWins = buyPath.finalNetWorth >= investPath.finalNetWorth;

  return (
    <div className={cn("space-y-2", className)}>
      <p className="text-sm font-medium text-foreground">Path Breakdown</p>
      <div className="flex flex-col sm:flex-row gap-4">
        <PathCard
          title="Buy Path"
          icon={<Home className="size-4" />}
          path={buyPath}
          years={years}
          isWinner={buyWins}
          color="blue"
        />
        <PathCard
          title="Invest Path"
          icon={<TrendingUp className="size-4" />}
          path={investPath}
          years={years}
          isWinner={!buyWins}
          color="emerald"
        />
      </div>
    </div>
  );
}
