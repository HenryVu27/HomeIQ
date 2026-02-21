"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ScoreRing } from "@/components/charts/score-ring";
import { CategoryBar } from "@/components/charts/category-bar";
import type { ReadinessScore } from "@/lib/calc/types";

interface ReadinessOverviewProps {
  scores: Record<string, ReadinessScore>;
}

const GRADE_STYLES: Record<
  string,
  { badge: string; label: string }
> = {
  A: {
    badge: "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-700",
    label: "Excellent",
  },
  B: {
    badge: "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-700",
    label: "Good",
  },
  C: {
    badge: "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-700",
    label: "Fair",
  },
  D: {
    badge: "bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/30 dark:text-orange-300 dark:border-orange-700",
    label: "Needs Work",
  },
  F: {
    badge: "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-700",
    label: "Poor",
  },
};

const CATEGORY_ORDER = [
  "emergencyFund",
  "downPayment",
  "debtToIncome",
  "debtLevel",
  "savingsRate",
  "investmentDiversification",
] as const;

interface CityReadinessCardProps {
  citySlug: string;
  score: ReadinessScore;
  index: number;
}

function CityReadinessCard({ citySlug, score, index }: CityReadinessCardProps) {
  const gradeStyle = GRADE_STYLES[score.grade] ?? GRADE_STYLES["F"];
  const cityName = citySlug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.08, ease: "easeOut" }}
    >
      <Card className="hover:shadow-md transition-shadow duration-200">
        <CardHeader className="pb-0">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-0.5">
              <CardTitle className="text-base">{cityName}</CardTitle>
              <CardDescription className="text-xs">
                Home Buying Readiness
              </CardDescription>
            </div>
            <Badge
              className={cn(
                "border text-xs font-semibold tracking-wide px-2 py-0.5 shrink-0",
                gradeStyle.badge
              )}
            >
              {score.grade} &ndash; {gradeStyle.label}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="flex flex-col gap-6">
          {/* Score ring + summary */}
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
            <div className="shrink-0">
              <ScoreRing
                score={score.overall}
                size={140}
                strokeWidth={11}
                label="Overall Score"
              />
            </div>
            <div className="flex flex-col gap-2 flex-1">
              <p className="text-sm text-muted-foreground leading-relaxed">
                {score.summary}
              </p>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="text-xs text-muted-foreground">
                  Score:&nbsp;
                </span>
                <span className="text-xs font-semibold text-foreground">
                  {score.overall} / 100
                </span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Category bars */}
          <div className="flex flex-col gap-3.5">
            {CATEGORY_ORDER.map((key) => {
              const cat = score.categories[key];
              if (!cat) return null;
              return (
                <CategoryBar
                  key={key}
                  name={cat.name}
                  score={cat.score}
                  maxScore={cat.maxScore}
                  status={cat.status}
                />
              );
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function ReadinessOverview({ scores }: ReadinessOverviewProps) {
  const entries = Object.entries(scores);

  if (entries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-16 text-center gap-3">
        <p className="text-base font-medium text-foreground">No readiness scores available</p>
        <p className="text-sm text-muted-foreground">
          Run an analysis to see your home-buying readiness scores.
        </p>
      </div>
    );
  }

  const gridClass =
    entries.length === 1
      ? "grid grid-cols-1 max-w-xl"
      : entries.length === 2
      ? "grid grid-cols-1 md:grid-cols-2"
      : "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3";

  return (
    <div className={cn(gridClass, "gap-6")}>
      {entries.map(([slug, score], i) => (
        <CityReadinessCard key={slug} citySlug={slug} score={score} index={i} />
      ))}
    </div>
  );
}
