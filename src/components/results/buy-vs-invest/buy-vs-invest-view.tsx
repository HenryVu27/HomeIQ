"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home, TrendingUp, ArrowLeftRight, CalendarClock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import type { BuyVsInvestResult } from "@/lib/calc/types";
import { ComparisonChart } from "./comparison-chart";
import { PathBreakdown } from "./path-breakdown";
import { SensitivityChart } from "./sensitivity-chart";
import { cn } from "@/lib/utils";

interface BuyVsInvestViewProps {
  results: Record<string, BuyVsInvestResult>;
  cityNames: Record<string, string>;
  className?: string;
}

const SUMMARY_YEARS = 10;

function formatDollar(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

interface SummaryCardProps {
  result: BuyVsInvestResult;
}

function SummaryCard({ result }: SummaryCardProps) {
  const winner10yr = result.winnerAtYear[SUMMARY_YEARS] ?? "invest";
  const comparison10yr = result.yearlyComparison.find((y) => y.year === SUMMARY_YEARS);
  const netDifference = comparison10yr ? Math.abs(comparison10yr.difference) : 0;

  const isBuyWinner = winner10yr === "buy";

  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          {/* Winner badge */}
          <div className="flex items-center gap-3 flex-1">
            <div
              className={cn(
                "size-10 rounded-full flex items-center justify-center shrink-0",
                isBuyWinner
                  ? "bg-blue-100 dark:bg-blue-900/40"
                  : "bg-emerald-100 dark:bg-emerald-900/40"
              )}
            >
              {isBuyWinner ? (
                <Home className="size-5 text-blue-600 dark:text-blue-400" />
              ) : (
                <TrendingUp className="size-5 text-emerald-600 dark:text-emerald-400" />
              )}
            </div>
            <div>
              <p className="text-xs text-muted-foreground leading-relaxed">Winner at 10 years</p>
              <p className="text-base font-semibold text-foreground">
                {isBuyWinner ? "Buying" : "Investing"}
              </p>
            </div>
          </div>

          <Separator orientation="vertical" className="hidden sm:block h-10" />

          {/* Net difference */}
          <div className="flex-1">
            <p className="text-xs text-muted-foreground leading-relaxed flex items-center gap-1.5">
              <ArrowLeftRight className="size-3" />
              Net difference
            </p>
            <p
              className={cn(
                "text-base font-semibold tabular-nums",
                isBuyWinner
                  ? "text-blue-600 dark:text-blue-400"
                  : "text-emerald-600 dark:text-emerald-400"
              )}
            >
              {formatDollar(netDifference)} ahead
            </p>
          </div>

          <Separator orientation="vertical" className="hidden sm:block h-10" />

          {/* Crossover */}
          <div className="flex-1">
            <p className="text-xs text-muted-foreground leading-relaxed flex items-center gap-1.5">
              <CalendarClock className="size-3" />
              Crossover year
            </p>
            {result.crossoverYear !== null ? (
              <p className="text-base font-semibold text-foreground">
                Year {result.crossoverYear}
              </p>
            ) : (
              <p className="text-base font-semibold text-muted-foreground">None (20yr)</p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

const tabContentVariants = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25, ease: "easeOut" as const } },
  exit: { opacity: 0, y: -4, transition: { duration: 0.15, ease: "easeIn" as const } },
};

export function BuyVsInvestView({ results, cityNames, className }: BuyVsInvestViewProps) {
  const cityKeys = Object.keys(results);
  const [activeCity, setActiveCity] = useState<string>(cityKeys[0] ?? "");

  if (cityKeys.length === 0) {
    return (
      <div className="flex items-center justify-center h-40 text-sm text-muted-foreground">
        No results available.
      </div>
    );
  }

  const activeResult = results[activeCity];

  return (
    <div className={cn("space-y-6", className)}>
      {/* City selector */}
      {cityKeys.length > 1 && (
        <Tabs value={activeCity} onValueChange={setActiveCity}>
          <TabsList className="w-full justify-start overflow-x-auto">
            {cityKeys.map((key) => (
              <TabsTrigger key={key} value={key} className="shrink-0">
                {cityNames[key] ?? key}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      )}

      <AnimatePresence mode="wait">
        {activeResult && (
          <motion.div
            key={activeCity}
            variants={tabContentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="space-y-6"
          >
            {/* Summary */}
            <SummaryCard result={activeResult} />

            {/* Comparison chart */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Net Worth Comparison</CardTitle>
              </CardHeader>
              <CardContent>
                <ComparisonChart comparison={activeResult.yearlyComparison} />
              </CardContent>
            </Card>

            {/* Path breakdown */}
            <PathBreakdown
              buyPath={activeResult.buyPath}
              investPath={activeResult.investPath}
              years={SUMMARY_YEARS}
            />

            <Separator />

            {/* Sensitivity */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Scenario Sensitivity</CardTitle>
              </CardHeader>
              <CardContent>
                <SensitivityChart sensitivity={activeResult.sensitivityAnalysis} />
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
