"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Legend,
} from "recharts";
import type { TimelinePoint } from "@/lib/calc/types";

interface TimelineChartProps {
  timeline: TimelinePoint[];
}

function formatMonth(month: number): string {
  if (month === 0) return "Now";
  if (month % 12 === 0) return `Yr ${month / 12}`;
  return `Mo ${month}`;
}

function formatCurrency(value: number): string {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(0)}K`;
  return `$${value.toFixed(0)}`;
}

interface TooltipPayloadEntry {
  dataKey: string;
  value: number;
  color: string;
  name: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadEntry[];
  label?: number;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length || label === undefined) return null;

  const savings = payload.find((p) => p.dataKey === "totalSaved");
  const target = payload.find((p) => p.dataKey === "targetAmount");
  const progressPct =
    savings && target && target.value > 0
      ? Math.min(100, (savings.value / target.value) * 100)
      : 0;

  return (
    <div className="rounded-lg border bg-background px-3 py-2.5 shadow-lg text-xs min-w-[180px]">
      <p className="font-semibold text-foreground mb-1.5">
        {label === 0 ? "Today" : `Month ${label}`}
        {label > 0 && label % 12 === 0 && (
          <span className="text-muted-foreground font-normal ml-1">
            (Year {label / 12})
          </span>
        )}
      </p>
      {savings && (
        <div className="flex justify-between gap-4">
          <span className="text-muted-foreground">Saved</span>
          <span className="font-medium text-blue-600 dark:text-blue-400 tabular-nums">
            {formatCurrency(savings.value)}
          </span>
        </div>
      )}
      {target && (
        <div className="flex justify-between gap-4">
          <span className="text-muted-foreground">Target</span>
          <span className="font-medium text-red-500 tabular-nums">
            {formatCurrency(target.value)}
          </span>
        </div>
      )}
      <div className="flex justify-between gap-4 mt-1 pt-1 border-t border-border/60">
        <span className="text-muted-foreground">Progress</span>
        <span
          className={`font-semibold tabular-nums ${
            progressPct >= 100
              ? "text-emerald-600 dark:text-emerald-400"
              : "text-foreground"
          }`}
        >
          {progressPct.toFixed(1)}%
        </span>
      </div>
    </div>
  );
}

export function TimelineChart({ timeline }: TimelineChartProps) {
  if (!timeline.length) {
    return (
      <div className="flex items-center justify-center h-48 text-sm text-muted-foreground">
        No timeline data available.
      </div>
    );
  }

  // Find the intersection month (first month where savings >= target)
  const intersectionMonth = timeline.find(
    (p) => p.totalSaved >= p.targetAmount
  )?.month;

  // Thin out data for large timelines to avoid visual clutter
  const maxPoints = 60;
  const step = Math.max(1, Math.ceil(timeline.length / maxPoints));
  const data = timeline.filter((_, i) => i % step === 0 || i === timeline.length - 1);

  // Determine reasonable Y-axis max
  const maxTarget = Math.max(...data.map((p) => p.targetAmount));
  const maxSaved = Math.max(...data.map((p) => p.totalSaved));
  const yMax = Math.max(maxTarget, maxSaved) * 1.05;

  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart
        data={data}
        margin={{ top: 8, right: 16, left: 8, bottom: 8 }}
      >
        <defs>
          <linearGradient id="gradSaved" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.25} />
            <stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.02} />
          </linearGradient>
        </defs>

        <CartesianGrid
          strokeDasharray="3 3"
          stroke="hsl(var(--border))"
          opacity={0.5}
        />

        <XAxis
          dataKey="month"
          tickFormatter={formatMonth}
          tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
          tickLine={false}
          axisLine={{ stroke: "hsl(var(--border))" }}
          interval="preserveStartEnd"
        />

        <YAxis
          tickFormatter={formatCurrency}
          tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
          tickLine={false}
          axisLine={false}
          domain={[0, yMax]}
          width={56}
        />

        <Tooltip content={<CustomTooltip />} />

        <Legend
          iconType="line"
          wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
          formatter={(value: string) =>
            value === "totalSaved" ? "Savings" : "Target Amount"
          }
        />

        {/* Target amount — dashed red line with no fill */}
        <Area
          type="monotone"
          dataKey="targetAmount"
          name="targetAmount"
          stroke="hsl(0, 72%, 51%)"
          strokeWidth={1.5}
          strokeDasharray="5 3"
          fill="transparent"
          dot={false}
          activeDot={false}
          legendType="line"
        />

        {/* Total saved — solid blue with gradient fill */}
        <Area
          type="monotone"
          dataKey="totalSaved"
          name="totalSaved"
          stroke="hsl(217, 91%, 60%)"
          strokeWidth={2}
          fill="url(#gradSaved)"
          dot={false}
          activeDot={{ r: 4, fill: "hsl(217, 91%, 60%)", strokeWidth: 0 }}
          legendType="line"
        />

        {/* Intersection reference line */}
        {intersectionMonth !== undefined && (
          <ReferenceLine
            x={intersectionMonth}
            stroke="hsl(142, 71%, 45%)"
            strokeWidth={1.5}
            strokeDasharray="4 2"
            label={{
              value: "Goal reached",
              position: "top",
              fontSize: 10,
              fill: "hsl(142, 71%, 45%)",
            }}
          />
        )}
      </AreaChart>
    </ResponsiveContainer>
  );
}
