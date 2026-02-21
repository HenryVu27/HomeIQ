"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Legend,
  Cell,
} from "recharts";
import type { SensitivityResult } from "@/lib/calc/types";
import { cn } from "@/lib/utils";

interface SensitivityChartProps {
  sensitivity: SensitivityResult[];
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

function formatPct(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}

function buildLabel(result: SensitivityResult): string {
  return `${result.variable} (${formatPct(result.adjustedValue)})`;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; dataKey: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;

  const buyEntry = payload.find((p) => p.dataKey === "buyNetWorth");
  const investEntry = payload.find((p) => p.dataKey === "investNetWorth");

  return (
    <div className="rounded-lg border bg-background px-4 py-3 shadow-lg text-sm space-y-1.5 min-w-[220px]">
      <p className="font-semibold text-foreground text-xs leading-snug">{label}</p>
      {buyEntry && (
        <div className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5 text-muted-foreground text-xs">
            <span className="inline-block size-2.5 rounded-full bg-blue-500" />
            Buy
          </span>
          <span className="font-medium tabular-nums text-xs">{formatDollar(buyEntry.value)}</span>
        </div>
      )}
      {investEntry && (
        <div className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5 text-muted-foreground text-xs">
            <span className="inline-block size-2.5 rounded-full bg-emerald-500" />
            Invest
          </span>
          <span className="font-medium tabular-nums text-xs">{formatDollar(investEntry.value)}</span>
        </div>
      )}
    </div>
  );
}

export function SensitivityChart({ sensitivity, className }: SensitivityChartProps) {
  const chartData = sensitivity.map((s) => ({
    name: buildLabel(s),
    buyNetWorth: s.buyNetWorth,
    investNetWorth: s.investNetWorth,
    winner: s.winner,
  }));

  return (
    <div className={cn("space-y-3", className)}>
      <p className="text-sm font-medium text-foreground">Sensitivity Analysis</p>
      <p className="text-xs text-muted-foreground leading-relaxed">
        How each variable shift affects buy vs. invest outcomes at the 10-year mark.
      </p>

      <ResponsiveContainer width="100%" height={chartData.length * 68 + 40}>
        <BarChart
          data={chartData}
          layout="vertical"
          margin={{ top: 4, right: 16, left: 8, bottom: 4 }}
          barCategoryGap="28%"
          barGap={4}
        >
          <CartesianGrid strokeDasharray="3 3" className="stroke-border" opacity={0.4} horizontal={false} />

          <XAxis
            type="number"
            tickFormatter={formatDollar}
            tick={{ fontSize: 11 }}
            className="fill-muted-foreground"
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            type="category"
            dataKey="name"
            tick={{ fontSize: 11 }}
            className="fill-muted-foreground"
            tickLine={false}
            axisLine={false}
            width={160}
          />

          <RechartsTooltip content={<CustomTooltip />} />

          <Legend
            wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
            formatter={(value) => (
              <span className="text-muted-foreground text-xs">{value}</span>
            )}
          />

          <Bar dataKey="buyNetWorth" name="Buy Net Worth" radius={[0, 3, 3, 0]}>
            {chartData.map((entry, index) => (
              <Cell
                key={`buy-${index}`}
                fill={entry.winner === "buy" ? "#3b82f6" : "#93c5fd"}
              />
            ))}
          </Bar>

          <Bar dataKey="investNetWorth" name="Invest Net Worth" radius={[0, 3, 3, 0]}>
            {chartData.map((entry, index) => (
              <Cell
                key={`invest-${index}`}
                fill={entry.winner === "invest" ? "#10b981" : "#6ee7b7"}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Legend for winner coding */}
      <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="inline-block size-2.5 rounded-sm bg-blue-500" />
          Buy wins scenario
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block size-2.5 rounded-sm bg-blue-300" />
          Buy (non-winner)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block size-2.5 rounded-sm bg-emerald-500" />
          Invest wins scenario
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block size-2.5 rounded-sm bg-emerald-300" />
          Invest (non-winner)
        </span>
      </div>
    </div>
  );
}
