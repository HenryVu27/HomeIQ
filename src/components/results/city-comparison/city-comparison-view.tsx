"use client";

import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { CityCard } from "./city-card";
import { CityRankingChart } from "./city-ranking-chart";
import type { CityComparisonResult } from "@/lib/calc/types";

interface CityComparisonViewProps {
  comparison: CityComparisonResult;
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" as const },
  },
};

export function CityComparisonView({ comparison }: CityComparisonViewProps) {
  const { rankings, bestOverall, bestAffordability, bestInvestment } = comparison;

  const bestOverallCity = rankings.find((r) => r.city.id === bestOverall);

  return (
    <section className="flex flex-col gap-8">
      {/* Section header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-semibold tracking-tight">City Comparison</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Side-by-side analysis of affordability, investment potential, and readiness across
            your selected cities.
          </p>
        </div>

        {bestOverallCity && (
          <div className="flex items-center gap-2 shrink-0">
            <Trophy className="size-4 text-amber-500" />
            <span className="text-sm text-muted-foreground">Best overall:</span>
            <Badge className="bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400 border-0">
              {bestOverallCity.city.name}, {bestOverallCity.city.state}
            </Badge>
          </div>
        )}
      </div>

      {/* City cards grid */}
      <motion.div
        className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {[...rankings]
          .sort((a, b) => a.rank - b.rank)
          .map((ranking) => (
            <motion.div key={ranking.city.id} variants={cardVariants}>
              <CityCard
                ranking={ranking}
                bestAffordability={bestAffordability}
                bestInvestment={bestInvestment}
              />
            </motion.div>
          ))}
      </motion.div>

      {/* Composite score chart */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut", delay: rankings.length * 0.1 + 0.1 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Composite Score Comparison</CardTitle>
          </CardHeader>
          <CardContent className="pt-2">
            <CityRankingChart rankings={rankings} />
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
}
