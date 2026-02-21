"use client";

import { useState, useMemo } from "react";
import {
  Area,
  AreaChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
} from "recharts";
import type { YearlyComparison } from "@/lib/calc/types";
import { YearSelector } from "./year-selector";
import { cn } from "@/lib/utils";

interface ComparisonChartProps {
  comparison: YearlyComparison[];
  className?: string;
}

function formatDollar(value: number): string {
  if (Math.abs(value) >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(2)}M`;
  }
  if (Math.abs(value) >= 1_000) {
    return `$${(value / 1_000).toFixed(0)}K`;
  }
  return `$${value.toFixed(0)}`;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: number;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;

  const buyEntry = payload.find((p) => p.name === "Buy Net Worth");
  const investEntry = payload.find((p) => p.name === "Invest Net Worth");
  const buyNW = buyEntry?.value ?? 0;
  const investNW = investEntry?.value ?? 0;
  const diff = buyNW - investNW;

  return (
    <div className="rounded-lg border bg-background px-4 py-3 shadow-lg text-sm space-y-1.5 min-w-[200px]">
      <p className="font-semibold text-foreground">Year {label}</p>
      <div className="flex items-center justify-between gap-6">
        <span className="flex items-center gap-1.5 text-muted-foreground">
          <span className="inline-block size-2.5 rounded-full bg-blue-500" />
          Buy
        </span>
        <span className="font-medium tabular-nums text-foreground">{formatDollar(buyNW)}</span>
      </div>
      <div className="flex items-center justify-between gap-6">
        <span className="flex items-center gap-1.5 text-muted-foreground">
          <span className="inline-block size-2.5 rounded-full bg-emerald-500" />
          Invest
        </span>
        <span className="font-medium tabular-nums text-foreground">{formatDollar(investNW)}</span>
      </div>
      <div className="border-t pt-1.5 flex items-center justify-between gap-6">
        <span className="text-muted-foreground">Difference</span>
        <span
          className={cn(
            "font-semibold tabular-nums",
            diff >= 0 ? "text-blue-600 dark:text-blue-400" : "text-emerald-600 dark:text-emerald-400"
          )}
        >
          {diff >= 0 ? "+" : ""}
          {formatDollar(diff)}
        </span>
      </div>
    </div>
  );
}

export function ComparisonChart({ comparison, className }: ComparisonChartProps) {
  const [selectedYears, setSelectedYears] = useState(10);

  const filtered = useMemo(
    () => comparison.filter((d) => d.year <= selectedYears),
    [comparison, selectedYears]
  );

  const crossoverYear = useMemo(() => {
    for (let i = 1; i < filtered.length; i++) {
      const prev = filtered[i - 1];
      const curr = filtered[i];
      const prevWinsBuy = prev.buyNetWorth >= prev.investNetWorth;
      const currWinsBuy = curr.buyNetWorth >= curr.investNetWorth;
      if (prevWinsBuy !== currWinsBuy) return curr.year;
    }
    return null;
  }, [filtered]);

  const allValues = filtered.flatMap((d) => [d.buyNetWorth, d.investNetWorth]);
  const minVal = Math.min(...allValues, 0);
  const maxVal = Math.max(...allValues);

  const chartData = filtered.map((d) => ({
    year: d.year,
    buyNetWorth: d.buyNetWorth,
    investNetWorth: d.investNetWorth,
    difference: d.difference,
  }));

  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-foreground">Net Worth Over Time</span>
        <YearSelector selected={selectedYears} onChange={setSelectedYears} />
      </div>

      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={chartData} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
          <defs>
            <linearGradient id="buyGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="investGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" className="stroke-border" opacity={0.5} />

          <XAxis
            dataKey="year"
            tick={{ fontSize: 12 }}
            className="fill-muted-foreground"
            tickLine={false}
            axisLine={false}
            label={{ value: "Year", position: "insideBottom", offset: -2, fontSize: 12 }}
          />
          <YAxis
            tickFormatter={formatDollar}
            tick={{ fontSize: 11 }}
            className="fill-muted-foreground"
            tickLine={false}
            axisLine={false}
            width={64}
            domain={[minVal * 0.95, maxVal * 1.05]}
          />

          <RechartsTooltip content={<CustomTooltip />} />

          <Legend
            wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
            formatter={(value) => (
              <span className="text-muted-foreground text-xs">{value}</span>
            )}
          />

          {minVal < 0 && <ReferenceLine y={0} stroke="hsl(var(--border))" strokeDasharray="4 4" />}

          {crossoverYear !== null && (
            <ReferenceLine
              x={crossoverYear}
              stroke="hsl(var(--muted-foreground))"
              strokeDasharray="4 4"
              label={{
                value: `Crossover yr ${crossoverYear}`,
                position: "insideTopRight",
                fontSize: 11,
                fill: "hsl(var(--muted-foreground))",
              }}
            />
          )}

          <Area
            type="monotone"
            dataKey="buyNetWorth"
            name="Buy Net Worth"
            stroke="#3b82f6"
            strokeWidth={2}
            fill="url(#buyGradient)"
            dot={false}
            activeDot={{ r: 4, strokeWidth: 0 }}
          />
          <Area
            type="monotone"
            dataKey="investNetWorth"
            name="Invest Net Worth"
            stroke="#10b981"
            strokeWidth={2}
            fill="url(#investGradient)"
            dot={false}
            activeDot={{ r: 4, strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
