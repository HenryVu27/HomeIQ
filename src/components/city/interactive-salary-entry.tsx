"use client";

import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Calculator,
  Clock,
  DollarSign,
  ArrowRight,
  Loader2,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { CityData } from "@/lib/calc/types";

interface InteractiveSalaryEntryProps {
  city: CityData;
}

interface QuickAnalysisResult {
  monthsToAfford: number;
  monthlyPayment: number;
  readinessScore: number;
  readinessGrade: "A" | "B" | "C" | "D" | "F";
  estimatedDownPayment: number;
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatMonths(months: number): string {
  if (months <= 0) return "Ready now";
  if (months < 12) return `${months} mo`;
  const years = Math.floor(months / 12);
  const remaining = months % 12;
  return remaining > 0 ? `${years} yr ${remaining} mo` : `${years} yr`;
}

function gradeColor(grade: string): string {
  switch (grade) {
    case "A": return "bg-success/10 text-success border-success/20";
    case "B": return "bg-primary/10 text-primary border-primary/20";
    case "C": return "bg-warning/10 text-warning border-warning/20";
    case "D": return "bg-orange-100 text-orange-700 border-orange-200";
    case "F": return "bg-destructive/10 text-destructive border-destructive/20";
    default:  return "bg-muted text-muted-foreground";
  }
}

function scoreBarColor(score: number): string {
  if (score >= 80) return "bg-success";
  if (score >= 60) return "bg-primary";
  if (score >= 40) return "bg-warning";
  return "bg-destructive";
}

function parseSalaryInput(raw: string): number {
  const digits = raw.replace(/[^0-9]/g, "");
  return digits ? parseInt(digits, 10) : 0;
}

function formatSalaryDisplay(value: number): string {
  if (!value) return "";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function InteractiveSalaryEntry({ city }: InteractiveSalaryEntryProps) {
  const router = useRouter();
  const [salaryDisplay, setSalaryDisplay] = useState("");
  const [salaryValue, setSalaryValue] = useState(0);
  const [result, setResult] = useState<QuickAnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fetchAnalysis = useCallback(
    async (salary: number) => {
      if (salary < 10000) {
        setResult(null);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const res = await fetch(
          `/api/cities/${city.slug}/quick-analysis?salary=${salary}`
        );
        if (!res.ok) {
          throw new Error("Failed to fetch analysis");
        }
        const data: QuickAnalysisResult = await res.json();
        setResult(data);
      } catch {
        setError("Unable to calculate — please try again.");
      } finally {
        setLoading(false);
      }
    },
    [city.slug]
  );

  const handleSalaryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const numeric = parseSalaryInput(raw);
    setSalaryValue(numeric);
    setSalaryDisplay(formatSalaryDisplay(numeric));

    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      fetchAnalysis(numeric);
    }, 500);
  };

  const handleGetFullAnalysis = () => {
    router.push("/wizard");
  };

  const hasResult = result !== null && !loading;

  return (
    <section>
      <Card className="shadow-sm border-primary/20 overflow-hidden">
        {/* Top accent bar */}
        <div className="h-1 w-full bg-gradient-to-r from-primary to-accent" />

        <CardHeader className="pb-2">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <Calculator className="h-4 w-4 text-primary" />
            </div>
            <CardTitle className="text-lg font-semibold tracking-tight">
              How does your salary stack up?
            </CardTitle>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Enter your annual salary to get an instant affordability estimate for{" "}
            {city.name}.
          </p>
        </CardHeader>

        <CardContent className="space-y-5">
          {/* Salary input */}
          <div className="space-y-1.5">
            <label
              htmlFor="salary-input"
              className="text-xs font-medium text-muted-foreground uppercase tracking-wide"
            >
              Annual Salary
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
              <Input
                id="salary-input"
                inputMode="numeric"
                placeholder="$85,000"
                value={salaryDisplay}
                onChange={handleSalaryChange}
                className="pl-9 text-base font-medium h-11 focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Annual salary"
              />
              {loading && (
                <Loader2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-muted-foreground" />
              )}
            </div>
          </div>

          {/* Error state */}
          {error && !loading && (
            <p className="text-sm text-destructive">{error}</p>
          )}

          {/* Empty placeholder guidance */}
          {!salaryValue && !loading && !result && (
            <div className="rounded-lg border border-dashed border-border bg-muted/40 px-4 py-5 text-center">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Type your salary above to see an instant estimate for{" "}
                <span className="font-medium text-foreground">{city.name}</span>.
              </p>
            </div>
          )}

          {/* Loading skeleton */}
          {loading && (
            <div className="space-y-3 animate-pulse">
              <div className="h-4 w-3/5 rounded bg-muted" />
              <div className="h-10 w-full rounded bg-muted" />
              <div className="h-4 w-2/5 rounded bg-muted" />
            </div>
          )}

          {/* Results */}
          {hasResult && result && (
            <div className="space-y-4">
              <Separator />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {/* Months to afford */}
                <div className="rounded-lg bg-muted/50 border border-border p-3 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" />
                    <span>Time to afford</span>
                  </div>
                  <p className="text-xl font-semibold tracking-tight text-foreground">
                    {formatMonths(result.monthsToAfford)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    20% down + closing costs
                  </p>
                </div>

                {/* Monthly payment */}
                <div className="rounded-lg bg-muted/50 border border-border p-3 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <DollarSign className="h-3.5 w-3.5" />
                    <span>Est. monthly payment</span>
                  </div>
                  <p className="text-xl font-semibold tracking-tight text-foreground">
                    {formatCurrency(result.monthlyPayment)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    P&I + tax + insurance
                  </p>
                </div>

                {/* Readiness score */}
                <div className="rounded-lg bg-muted/50 border border-border p-3 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <TrendingUp className="h-3.5 w-3.5" />
                    <span>Readiness score</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <p className="text-xl font-semibold tracking-tight text-foreground">
                      {result.readinessScore}
                      <span className="text-sm text-muted-foreground">/100</span>
                    </p>
                    <Badge
                      variant="outline"
                      className={cn("text-xs font-semibold", gradeColor(result.readinessGrade))}
                    >
                      {result.readinessGrade}
                    </Badge>
                  </div>
                  <Progress
                    value={result.readinessScore}
                    className={cn("h-1.5 mt-1", scoreBarColor(result.readinessScore))}
                  />
                </div>
              </div>

              {/* Down payment callout */}
              <div className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3">
                <div>
                  <p className="text-xs text-muted-foreground">
                    Estimated 20% down payment needed
                  </p>
                  <p className="text-base font-semibold text-foreground">
                    {formatCurrency(result.estimatedDownPayment)}
                  </p>
                </div>
                <Badge variant="secondary" className="text-xs">
                  {city.name}
                </Badge>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed">
                Estimates assume 30% savings rate, standard expenses, and a 30-year
                fixed mortgage at current rates. For a precise analysis based on
                your full financial picture, use the free wizard below.
              </p>
            </div>
          )}

          {/* CTA */}
          <Button
            onClick={handleGetFullAnalysis}
            className="w-full h-11 font-semibold transition-all duration-150 active:scale-[0.98]"
            size="lg"
          >
            Get Full Analysis
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            Free — takes about 3 minutes
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
