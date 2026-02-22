"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";
import type { CityData } from "@/lib/calc/types";

interface PriceHistoryChartProps {
  city: CityData;
}

interface PricePoint {
  year: string;
  price: number;
}

function generatePriceHistory(
  currentPrice: number,
  appreciationRate: number
): PricePoint[] {
  const currentYear = new Date().getFullYear();
  const points: PricePoint[] = [];

  // Generate 6 data points: 5 years ago through current
  for (let i = 5; i >= 0; i--) {
    const yearsBack = i;
    const price = currentPrice / Math.pow(1 + appreciationRate, yearsBack);
    points.push({
      year: String(currentYear - yearsBack),
      price: Math.round(price),
    });
  }

  return points;
}

function formatCurrencyCompact(value: number): string {
  if (value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(2)}M`;
  }
  return `$${(value / 1_000).toFixed(0)}K`;
}

function formatCurrencyFull(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-border bg-popover px-3 py-2 shadow-lg">
      <p className="text-xs font-medium text-muted-foreground mb-0.5">{label}</p>
      <p className="text-sm font-semibold text-foreground">
        {formatCurrencyFull(payload[0].value)}
      </p>
    </div>
  );
}

export function PriceHistoryChart({ city }: PriceHistoryChartProps) {
  const data = generatePriceHistory(city.medianHomePrice, city.homeAppreciationRate);
  const appreciationPct = (city.homeAppreciationRate * 100).toFixed(1);

  const minPrice = Math.min(...data.map((d) => d.price));
  const maxPrice = Math.max(...data.map((d) => d.price));
  const domainMin = Math.floor((minPrice * 0.95) / 10000) * 10000;
  const domainMax = Math.ceil((maxPrice * 1.05) / 10000) * 10000;

  return (
    <section>
      <Card className="shadow-sm">
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between gap-4">
            <div>
              <CardTitle className="text-lg font-semibold tracking-tight">
                5-Year Price Trend
              </CardTitle>
              <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                Estimated historical median home prices in {city.name} based on{" "}
                <span className="font-medium text-foreground">
                  {appreciationPct}% annual appreciation
                </span>
                .
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1.5 rounded-md bg-success/10 px-2.5 py-1.5">
              <TrendingUp className="h-3.5 w-3.5 text-success" />
              <span className="text-xs font-semibold text-success">
                +{appreciationPct}%/yr
              </span>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-2 pb-4">
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={data}
                margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--color-border)"
                  vertical={false}
                />
                <XAxis
                  dataKey="year"
                  tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tickFormatter={formatCurrencyCompact}
                  tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }}
                  axisLine={false}
                  tickLine={false}
                  width={60}
                  domain={[domainMin, domainMax]}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="price"
                  stroke="var(--color-primary)"
                  strokeWidth={2.5}
                  fill="url(#priceGradient)"
                  dot={{ fill: "var(--color-primary)", strokeWidth: 0, r: 3 }}
                  activeDot={{
                    fill: "var(--color-primary)",
                    stroke: "var(--color-background)",
                    strokeWidth: 2,
                    r: 5,
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <p className="mt-3 text-xs text-muted-foreground text-center">
            Synthetic data generated from current median price and historical appreciation rate.
            Actual values may vary.
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
