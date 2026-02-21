"use client";
import { useState, useCallback } from "react";
import type { FullAnalysisResult, FinancialProfile } from "@/lib/calc/types";

export function useAnalysis() {
  const [result, setResult] = useState<FullAnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runAnalysis = useCallback(
    async (profile: FinancialProfile, cityIds: string[]) => {
      setIsLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ profile, cityIds }),
        });
        if (!res.ok) throw new Error("Analysis failed");
        const data = await res.json();
        setResult(data);
        return data as FullAnalysisResult;
      } catch (e) {
        setError(e instanceof Error ? e.message : "Unknown error");
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  return { result, isLoading, error, runAnalysis, setResult };
}
