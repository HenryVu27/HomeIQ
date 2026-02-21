"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { AlertCircle, BarChart3, Loader2 } from "lucide-react";
import { useAnalysis } from "@/hooks/use-analysis";
import { useWizardStore } from "@/stores/wizard-store";
import { PageContainer } from "@/components/layout/page-container";
import { ResultsHeader } from "@/components/results/results-header";
import { ReadinessOverview } from "@/components/results/readiness-overview";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { FinancialProfile } from "@/lib/calc/types";

// ─── Loading skeleton ──────────────────────────────────────────────────────────

function LoadingSkeleton() {
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-24">
      <div className="relative flex size-16 items-center justify-center rounded-full bg-primary/10">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
      <div className="flex flex-col items-center gap-2 text-center">
        <p className="text-base font-semibold text-foreground">
          Analyzing your financial profile&hellip;
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
          Crunching numbers across cities, timelines, and investment scenarios.
          This takes just a moment.
        </p>
      </div>
      {/* Shimmer cards */}
      <div className="mt-4 grid w-full max-w-3xl grid-cols-1 gap-4 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-32 rounded-xl border bg-muted animate-pulse"
          />
        ))}
      </div>
    </div>
  );
}

// ─── Error state ───────────────────────────────────────────────────────────────

function ErrorState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-destructive/10">
        <AlertCircle className="size-7 text-destructive" />
      </div>
      <div className="flex flex-col gap-1.5">
        <p className="text-base font-semibold text-foreground">
          Analysis failed
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
          {message}
        </p>
      </div>
    </div>
  );
}

// ─── Placeholder tab content ───────────────────────────────────────────────────

function PlaceholderTab({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-20 text-center gap-3">
      <BarChart3 className="size-8 text-muted-foreground/50" />
      <p className="text-sm font-medium text-muted-foreground">
        {label} &mdash; coming soon
      </p>
    </div>
  );
}

// ─── Main page ─────────────────────────────────────────────────────────────────

export default function ResultsPage() {
  const { result, isLoading, error, runAnalysis } = useAnalysis();
  const { profile, selectedCityIds } = useWizardStore();

  // Auto-run analysis if wizard data is available and no result yet
  useEffect(() => {
    if (result || isLoading) return;
    const hasProfile =
      profile && Object.keys(profile).length > 0 && profile.annualSalary;
    const hasCities = selectedCityIds.length > 0;
    if (hasProfile && hasCities) {
      runAnalysis(profile as FinancialProfile, selectedCityIds);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cityCount = result
    ? Object.keys(result.readinessScores).length
    : selectedCityIds.length;

  return (
    <PageContainer className="py-8 sm:py-12">
      {isLoading ? (
        <LoadingSkeleton />
      ) : error ? (
        <ErrorState message={error} />
      ) : !result ? (
        <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
          <p className="text-base font-medium text-muted-foreground">
            No analysis data yet. Complete the wizard to get started.
          </p>
        </div>
      ) : (
        <motion.div
          className="flex flex-col gap-8"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          {/* Header */}
          <ResultsHeader
            profile={profile as FinancialProfile}
            cityCount={cityCount}
          />

          {/* Tabbed content */}
          <Tabs defaultValue="overview" className="flex flex-col gap-6">
            <TabsList className="w-full sm:w-auto">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="comparison">
                City Comparison
                {cityCount > 1 && (
                  <Badge
                    variant="secondary"
                    className="ml-1.5 h-4 px-1.5 text-[10px]"
                  >
                    {cityCount}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="timeline">Timeline</TabsTrigger>
              <TabsTrigger value="buyvsInvest">Buy vs Invest</TabsTrigger>
            </TabsList>

            {/* Overview tab */}
            <TabsContent value="overview">
              <motion.div
                className="flex flex-col gap-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25 }}
              >
                {/* Best city callout */}
                {result.cityComparison.bestOverall && (
                  <Card className="border-accent/30 bg-accent/5">
                    <CardContent className="flex flex-col gap-1 pt-0">
                      <p className="text-xs font-medium text-accent uppercase tracking-wide">
                        Best overall city
                      </p>
                      <p className="text-sm text-foreground leading-relaxed">
                        Based on affordability, investment potential, and your
                        financial profile,{" "}
                        <span className="font-semibold capitalize">
                          {result.cityComparison.bestOverall
                            .split("-")
                            .map(
                              (w) => w.charAt(0).toUpperCase() + w.slice(1)
                            )
                            .join(" ")}
                        </span>{" "}
                        ranks highest for you.
                      </p>
                    </CardContent>
                  </Card>
                )}

                {/* Readiness scores */}
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-0.5">
                    <h2 className="text-lg font-semibold tracking-tight text-foreground">
                      Financial Readiness
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      How ready are you to buy a home in each city?
                    </p>
                  </div>
                  <ReadinessOverview scores={result.readinessScores} />
                </div>
              </motion.div>
            </TabsContent>

            {/* City Comparison tab */}
            <TabsContent value="comparison">
              <PlaceholderTab label="City Comparison" />
            </TabsContent>

            {/* Timeline tab */}
            <TabsContent value="timeline">
              <PlaceholderTab label="Affordability Timeline" />
            </TabsContent>

            {/* Buy vs Invest tab */}
            <TabsContent value="buyvsInvest">
              <PlaceholderTab label="Buy vs Invest Analysis" />
            </TabsContent>
          </Tabs>
        </motion.div>
      )}
    </PageContainer>
  );
}
