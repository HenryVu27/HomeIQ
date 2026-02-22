import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Home,
  Building2,
  Receipt,
  TrendingUp,
  Percent,
  Shield,
} from "lucide-react";
import type { CityData } from "@/lib/calc/types";

interface MarketSnapshotProps {
  city: CityData;
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatPct(value: number, decimals = 2): string {
  return `${(value * 100).toFixed(decimals)}%`;
}

interface StatCardProps {
  icon: React.ElementType;
  label: string;
  value: string;
  trend?: "positive" | "negative" | "neutral";
  trendLabel?: string;
  iconColor?: string;
  iconBg?: string;
}

function StatCard({
  icon: Icon,
  label,
  value,
  trend,
  trendLabel,
  iconColor = "text-primary",
  iconBg = "bg-primary/10",
}: StatCardProps) {
  const trendColors = {
    positive: "bg-success/10 text-success border-success/20",
    negative: "bg-destructive/10 text-destructive border-destructive/20",
    neutral: "bg-muted text-muted-foreground border-border",
  };

  return (
    <Card className="shadow-sm transition-shadow duration-200 hover:shadow">
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${iconBg}`}
            >
              <Icon className={`h-4 w-4 ${iconColor}`} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-muted-foreground leading-tight">
                {label}
              </p>
              <p className="mt-1 text-lg font-semibold tracking-tight text-foreground">
                {value}
              </p>
            </div>
          </div>
          {trend && trendLabel && (
            <Badge
              variant="outline"
              className={`shrink-0 text-xs ${trendColors[trend]}`}
            >
              {trendLabel}
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export function MarketSnapshot({ city }: MarketSnapshotProps) {
  const appreciationPct = city.homeAppreciationRate * 100;
  const appreciationTrend: "positive" | "negative" | "neutral" =
    appreciationPct >= 4 ? "positive" : appreciationPct >= 2 ? "neutral" : "negative";

  const taxBurden = city.propertyTaxRate + city.stateIncomeTaxRate;
  const taxTrend: "positive" | "negative" | "neutral" =
    taxBurden < 0.05 ? "positive" : taxBurden < 0.09 ? "neutral" : "negative";

  const colTrend: "positive" | "negative" | "neutral" =
    city.costOfLivingIndex < 100 ? "positive" :
    city.costOfLivingIndex < 115 ? "neutral" : "negative";

  const stats: StatCardProps[] = [
    {
      icon: Home,
      label: "Median Home Price",
      value: formatCurrency(city.medianHomePrice),
      iconColor: "text-primary",
      iconBg: "bg-primary/10",
    },
    {
      icon: Building2,
      label: "Median Monthly Rent",
      value: formatCurrency(city.medianRent),
      iconColor: "text-accent",
      iconBg: "bg-accent/10",
    },
    {
      icon: Receipt,
      label: "Property Tax Rate",
      value: formatPct(city.propertyTaxRate),
      trend: taxTrend,
      trendLabel: taxBurden < 0.05 ? "Low burden" : taxBurden < 0.09 ? "Moderate" : "High burden",
      iconColor: "text-warning",
      iconBg: "bg-warning/10",
    },
    {
      icon: TrendingUp,
      label: "Home Appreciation Rate",
      value: formatPct(city.homeAppreciationRate),
      trend: appreciationTrend,
      trendLabel:
        appreciationPct >= 4 ? "Strong growth" :
        appreciationPct >= 2 ? "Steady growth" : "Slow growth",
      iconColor: "text-success",
      iconBg: "bg-success/10",
    },
    {
      icon: Percent,
      label: "State Income Tax Rate",
      value: formatPct(city.stateIncomeTaxRate),
      trend:
        city.stateIncomeTaxRate === 0 ? "positive" :
        city.stateIncomeTaxRate < 0.05 ? "neutral" : "negative",
      trendLabel:
        city.stateIncomeTaxRate === 0 ? "No state tax" :
        city.stateIncomeTaxRate < 0.05 ? "Below avg" : "Above avg",
      iconColor: "text-muted-foreground",
      iconBg: "bg-muted",
    },
    {
      icon: Shield,
      label: "Homeowner's Insurance Rate",
      value: formatPct(city.insuranceRate, 3),
      trend: city.insuranceRate < 0.004 ? "positive" : city.insuranceRate < 0.006 ? "neutral" : "negative",
      trendLabel:
        city.insuranceRate < 0.004 ? "Below avg" :
        city.insuranceRate < 0.006 ? "Average" : "Above avg",
      iconColor: "text-chart-4",
      iconBg: "bg-chart-4/10",
    },
  ];

  return (
    <section>
      <div className="mb-4">
        <h2 className="text-xl font-semibold tracking-tight text-foreground">
          Market Snapshot
        </h2>
        <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
          Key housing and tax metrics for {city.name}, {city.state}.
          Cost of living index:{" "}
          <span
            className={
              colTrend === "positive"
                ? "font-medium text-success"
                : colTrend === "negative"
                ? "font-medium text-destructive"
                : "font-medium text-foreground"
            }
          >
            {city.costOfLivingIndex.toFixed(1)}
          </span>{" "}
          vs. 100 national average.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>
    </section>
  );
}
