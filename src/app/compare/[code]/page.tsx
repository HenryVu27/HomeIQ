"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams } from "next/navigation";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { Copy, Check, Clock, Users, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FullAnalysisResult, ReadinessScore } from "@/lib/calc/types";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface ComparisonData {
  code: string;
  hasJoiner: boolean;
  creatorAnalysis: FullAnalysisResult;
  joinerAnalysis: FullAnalysisResult | null;
}

type PageState =
  | { status: "loading" }
  | { status: "not_found" }
  | { status: "waiting"; code: string; shareUrl: string }
  | { status: "ready"; data: ComparisonData };

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function gradeColor(grade: ReadinessScore["grade"]): string {
  switch (grade) {
    case "A":
      return "bg-emerald-100 text-emerald-800 border-emerald-200";
    case "B":
      return "bg-blue-100 text-blue-800 border-blue-200";
    case "C":
      return "bg-yellow-100 text-yellow-800 border-yellow-200";
    case "D":
      return "bg-orange-100 text-orange-800 border-orange-200";
    case "F":
      return "bg-red-100 text-red-800 border-red-200";
    default:
      return "bg-muted text-muted-foreground";
  }
}

function scoreColor(score: number): string {
  if (score >= 80) return "text-emerald-600";
  if (score >= 60) return "text-blue-600";
  if (score >= 40) return "text-yellow-600";
  return "text-red-600";
}

function formatMonths(months: number): string {
  if (months <= 0) return "Ready now";
  if (months < 12) return `${months}mo`;
  const years = Math.floor(months / 12);
  const remaining = months % 12;
  return remaining > 0 ? `${years}yr ${remaining}mo` : `${years}yr`;
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function WaitingState({
  code,
  shareUrl,
}: {
  code: string;
  shareUrl: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for browsers without clipboard API
      const el = document.createElement("textarea");
      el.value = shareUrl;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
        <Clock className="h-8 w-8 text-primary" />
      </div>
      <div className="text-center">
        <h1 className="text-2xl font-semibold tracking-tight">
          Waiting for your friend
        </h1>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-sm">
          Share the link below with a friend. Once they complete their analysis
          and join, you'll both see a side-by-side comparison.
        </p>
      </div>

      <Card className="w-full max-w-md">
        <CardContent className="p-6 space-y-4">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
              Your comparison code
            </p>
            <p className="text-3xl font-bold tracking-widest text-center py-2 font-mono">
              {code}
            </p>
          </div>
          <Separator />
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
              Or share this link
            </p>
            <div className="flex gap-2">
              <div className="flex-1 rounded-md border bg-muted px-3 py-2 text-sm text-muted-foreground truncate">
                {shareUrl}
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={handleCopy}
                className="shrink-0 transition-colors duration-150"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                <span className="ml-1.5">{copied ? "Copied!" : "Copy"}</span>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <p className="text-xs text-muted-foreground text-center">
        This page will update automatically when your friend joins.
      </p>
    </div>
  );
}

function ScoreColumn({
  label,
  analysis,
  cityIds,
}: {
  label: "You" | "Friend";
  analysis: FullAnalysisResult;
  cityIds: string[];
}) {
  return (
    <div className="flex-1 min-w-0 space-y-4">
      <div className="flex items-center gap-2">
        <div
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold",
            label === "You"
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-secondary-foreground border"
          )}
        >
          {label === "You" ? "Y" : "F"}
        </div>
        <span className="font-semibold">{label}</span>
      </div>

      {cityIds.map((cityId) => {
        const readiness = analysis.readinessScores[cityId];
        const affordability = analysis.affordabilityTimelines[cityId];

        if (!readiness || !affordability) return null;

        return (
          <Card key={cityId} className="shadow-sm">
            <CardContent className="p-4 space-y-3">
              {/* Overall score */}
              <div className="flex items-center justify-between gap-2">
                <span
                  className={cn(
                    "text-2xl font-bold tabular-nums",
                    scoreColor(readiness.overall)
                  )}
                >
                  {readiness.overall}
                </span>
                <Badge
                  variant="outline"
                  className={cn("text-sm font-semibold", gradeColor(readiness.grade))}
                >
                  {readiness.grade}
                </Badge>
              </div>

              {/* Score bar */}
              <Progress value={readiness.overall} className="h-1.5" />

              {/* Timeline */}
              <div className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">
                  {formatMonths(affordability.monthsToAfford)}
                </span>{" "}
                to afford
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

function ComparisonReady({ data }: { data: ComparisonData }) {
  const { creatorAnalysis, joinerAnalysis } = data;

  if (!joinerAnalysis) return null;

  // Determine the shared cities (intersection of both analyses)
  const creatorCities = Object.keys(creatorAnalysis.readinessScores);
  const joinerCities = Object.keys(joinerAnalysis.readinessScores);
  const sharedCities = creatorCities.filter((id) => joinerCities.includes(id));

  // City display names from the cityComparison rankings
  const cityNameMap: Record<string, string> = {};
  for (const ranking of creatorAnalysis.cityComparison.rankings) {
    cityNameMap[ranking.city.id] = `${ranking.city.name}, ${ranking.city.state}`;
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2">
          <Users className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-semibold tracking-tight">
            Comparison Results
          </h1>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Side-by-side readiness comparison. No personal financial data is
          shown.
        </p>
      </div>

      {/* Per-city comparisons */}
      {sharedCities.map((cityId) => {
        const creatorReadiness = creatorAnalysis.readinessScores[cityId];
        const joinerReadiness = joinerAnalysis.readinessScores[cityId];
        const creatorAffordability =
          creatorAnalysis.affordabilityTimelines[cityId];
        const joinerAffordability =
          joinerAnalysis.affordabilityTimelines[cityId];

        if (
          !creatorReadiness ||
          !joinerReadiness ||
          !creatorAffordability ||
          !joinerAffordability
        )
          return null;

        // Determine who can buy sooner
        const creatorMonths = creatorAffordability.monthsToAfford;
        const joinerMonths = joinerAffordability.monthsToAfford;
        const soonerLabel =
          creatorMonths < joinerMonths
            ? "You"
            : joinerMonths < creatorMonths
            ? "Friend"
            : null;

        return (
          <Card key={cityId} className="shadow-sm">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-base font-semibold">
                  {cityNameMap[cityId] ?? cityId}
                </CardTitle>
                {soonerLabel && (
                  <Badge
                    variant="secondary"
                    className="flex items-center gap-1 text-xs"
                  >
                    <Trophy className="h-3 w-3" />
                    {soonerLabel} buys sooner
                  </Badge>
                )}
                {!soonerLabel && (
                  <Badge variant="secondary" className="text-xs">
                    Tied
                  </Badge>
                )}
              </div>
            </CardHeader>

            <CardContent className="pt-0">
              {/* Column headers + score cards */}
              <div className="flex gap-4 sm:gap-6">
                {/* You column */}
                <div className="flex-1 min-w-0 space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                      Y
                    </div>
                    <span className="text-sm font-semibold">You</span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-baseline justify-between">
                      <span
                        className={cn(
                          "text-2xl font-bold tabular-nums",
                          scoreColor(creatorReadiness.overall)
                        )}
                      >
                        {creatorReadiness.overall}
                      </span>
                      <Badge
                        variant="outline"
                        className={cn(
                          "text-sm font-semibold",
                          gradeColor(creatorReadiness.grade)
                        )}
                      >
                        {creatorReadiness.grade}
                      </Badge>
                    </div>
                    <Progress value={creatorReadiness.overall} className="h-1.5" />
                    <p className="text-xs text-muted-foreground pt-1">
                      <span className="font-medium text-foreground">
                        {formatMonths(creatorMonths)}
                      </span>{" "}
                      to afford
                    </p>
                  </div>
                </div>

                {/* Divider */}
                <Separator orientation="vertical" className="h-auto self-stretch" />

                {/* Friend column */}
                <div className="flex-1 min-w-0 space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary border text-secondary-foreground text-xs font-semibold">
                      F
                    </div>
                    <span className="text-sm font-semibold">Friend</span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-baseline justify-between">
                      <span
                        className={cn(
                          "text-2xl font-bold tabular-nums",
                          scoreColor(joinerReadiness.overall)
                        )}
                      >
                        {joinerReadiness.overall}
                      </span>
                      <Badge
                        variant="outline"
                        className={cn(
                          "text-sm font-semibold",
                          gradeColor(joinerReadiness.grade)
                        )}
                      >
                        {joinerReadiness.grade}
                      </Badge>
                    </div>
                    <Progress value={joinerReadiness.overall} className="h-1.5" />
                    <p className="text-xs text-muted-foreground pt-1">
                      <span className="font-medium text-foreground">
                        {formatMonths(joinerMonths)}
                      </span>{" "}
                      to afford
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}

      {sharedCities.length === 0 && (
        <Card>
          <CardContent className="p-6 text-center text-muted-foreground text-sm">
            No cities in common to compare. Both participants analyzed
            different cities.
          </CardContent>
        </Card>
      )}

      <p className="text-center text-xs text-muted-foreground">
        Only anonymized readiness scores and timelines are shown. No raw
        financial data is shared.
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Page component
// ---------------------------------------------------------------------------

export default function ComparePage() {
  const params = useParams();
  const code = (params?.code as string ?? "").toUpperCase();
  const [state, setState] = useState<PageState>({ status: "loading" });

  const fetchComparison = useCallback(async () => {
    if (!code) {
      setState({ status: "not_found" });
      return;
    }

    try {
      const res = await fetch(`/api/compare/status?code=${code}`);
      if (res.status === 404) {
        setState({ status: "not_found" });
        return;
      }

      const data: ComparisonData = await res.json();

      if (!data.hasJoiner) {
        const shareUrl =
          typeof window !== "undefined"
            ? `${window.location.origin}/compare/${code}`
            : `/compare/${code}`;
        setState({ status: "waiting", code, shareUrl });
      } else {
        setState({ status: "ready", data });
      }
    } catch {
      setState({ status: "not_found" });
    }
  }, [code]);

  useEffect(() => {
    fetchComparison();
  }, [fetchComparison]);

  // Poll every 5 seconds while waiting for a friend to join
  useEffect(() => {
    if (state.status !== "waiting") return;
    const interval = setInterval(fetchComparison, 5000);
    return () => clearInterval(interval);
  }, [state.status, fetchComparison]);

  if (state.status === "loading") {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="text-sm text-muted-foreground">
            Loading comparison...
          </p>
        </div>
      </div>
    );
  }

  if (state.status === "not_found") {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">
            Comparison Not Found
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
            This comparison code doesn't exist or may have expired. Double-check
            the link and try again.
          </p>
        </div>
        <Button variant="outline" onClick={() => (window.location.href = "/")}>
          Go Home
        </Button>
      </div>
    );
  }

  if (state.status === "waiting") {
    return <WaitingState code={state.code} shareUrl={state.shareUrl} />;
  }

  return <ComparisonReady data={state.data} />;
}
