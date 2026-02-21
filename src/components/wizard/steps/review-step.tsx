"use client";

import { useWizardStore } from "@/stores/wizard-store";
import { loadAllCities } from "@/lib/data/loaders/city-loader";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Pencil, MapPin } from "lucide-react";
import { useMemo } from "react";

function fmt(value: number | undefined, prefix = "$"): string {
  if (value === undefined || value === 0) return `${prefix}0`;
  return `${prefix}${value.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
}

function pct(value: number | undefined): string {
  if (value === undefined) return "0%";
  return `${(value * 100).toFixed(1)}%`;
}

function ReviewSection({ title, step, children }: { title: string; step: number; children: React.ReactNode }) {
  const setStep = useWizardStore((s) => s.setStep);
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">{title}</h3>
        <Button variant="ghost" size="sm" onClick={() => setStep(step)} className="gap-1.5 text-xs h-7">
          <Pencil className="h-3 w-3" /> Edit
        </Button>
      </div>
      <div className="grid gap-1.5 text-sm">{children}</div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between py-0.5">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

export function ReviewStep() {
  const { profile, selectedCityIds } = useWizardStore();
  const allCities = useMemo(() => loadAllCities(), []);
  const selectedCities = allCities.filter((c) => selectedCityIds.includes(c.slug));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">Review Your Profile</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Double-check everything looks right before we crunch the numbers.
        </p>
      </div>

      <ReviewSection title="Income" step={1}>
        <Row label="Annual Salary" value={fmt(profile.annualSalary)} />
        <Row label="Side Income" value={fmt(profile.sideIncome)} />
        <Row label="Expected Raise" value={pct(profile.expectedRaisePct)} />
        <Row label="Filing Status" value={profile.filingStatus?.replace(/_/g, " ") ?? "Single"} />
      </ReviewSection>

      <Separator />

      <ReviewSection title="Savings & Investments" step={2}>
        <Row label="Savings" value={fmt(profile.savingsBalance)} />
        <Row label="Roth IRA" value={fmt(profile.rothIraBalance)} />
        <Row label="401(k)" value={fmt(profile.four01kBalance)} />
        <Row label="Brokerage" value={fmt(profile.brokerageBalance)} />
        <Row label="Crypto" value={fmt(profile.cryptoBalance)} />
      </ReviewSection>

      <Separator />

      <ReviewSection title="Debts & Expenses" step={3}>
        <Row label="Student Loans" value={fmt(profile.studentLoanBalance)} />
        <Row label="Car Loan" value={fmt(profile.carLoanBalance)} />
        <Row label="Credit Cards" value={fmt(profile.creditCardBalance)} />
        <Row label="Monthly Expenses" value={fmt(profile.monthlyExpenses)} />
        <Row label="Current Rent" value={fmt(profile.currentRent)} />
      </ReviewSection>

      <Separator />

      <ReviewSection title="Cities" step={4}>
        <div className="flex flex-wrap gap-2">
          {selectedCities.map((city) => (
            <Badge key={city.slug} variant="secondary" className="gap-1 py-1">
              <MapPin className="h-3 w-3" />
              {city.name}, {city.state}
            </Badge>
          ))}
          {selectedCities.length === 0 && (
            <p className="text-muted-foreground text-sm">No cities selected</p>
          )}
        </div>
      </ReviewSection>
    </div>
  );
}
