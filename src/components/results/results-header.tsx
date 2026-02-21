"use client";

import { CalendarDays, MapPin, DollarSign, PiggyBank } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { FinancialProfile } from "@/lib/calc/types";

interface ResultsHeaderProps {
  profile: FinancialProfile;
  cityCount: number;
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: value >= 1_000_000 ? "compact" : "standard",
    maximumFractionDigits: value >= 1_000_000 ? 1 : 0,
  }).format(value);
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function ResultsHeader({ profile, cityCount }: ResultsHeaderProps) {
  const totalIncome =
    profile.annualSalary + (profile.sideIncome ?? 0);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              Your Analysis Results
            </h1>
            <Badge
              variant="secondary"
              className="gap-1 text-xs font-medium"
            >
              <MapPin className="size-3" />
              {cityCount} {cityCount === 1 ? "city" : "cities"} analyzed
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Personalized home-buying readiness and financial comparison based on
            your profile.
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-muted-foreground shrink-0 self-start sm:self-center">
          <CalendarDays className="size-3.5" />
          <span>{formatDate(new Date())}</span>
        </div>
      </div>

      <Separator />

      {/* Profile summary row */}
      <div className="flex flex-wrap gap-6">
        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-md bg-primary/10">
            <DollarSign className="size-4 text-primary" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground">Annual Income</span>
            <span className="text-sm font-semibold text-foreground">
              {formatCurrency(totalIncome)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-md bg-accent/10">
            <PiggyBank className="size-4 text-accent" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground">Savings Balance</span>
            <span className="text-sm font-semibold text-foreground">
              {formatCurrency(profile.savingsBalance ?? 0)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
