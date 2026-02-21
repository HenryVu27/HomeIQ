"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import type { CityRanking } from "@/lib/calc/types";

interface CityRankingChartProps {
  rankings: CityRanking[];
}

function scoreToColor(score: number): string {
  // Interpolate from red (low) to green (high) through yellow (mid)
  // score: 0–100
  if (score >= 70) {
    // green range: hsl(142, 71%, 45%) at 100 down to hsl(60, 80%, 42%) at 70
    const t = (score - 70) / 30;
    const h = Math.round(60 + t * (142 - 60));
    return `hsl(${h}, 72%, 45%)`;
  } else if (score >= 40) {
    // yellow-orange range: hsl(30, 90%, 50%) at 40 to hsl(60, 80%, 42%) at 70
    const t = (score - 40) / 30;
    const h = Math.round(30 + t * (60 - 30));
    return `hsl(${h}, 82%, 48%)`;
  } else {
    // red range: hsl(0, 72%, 50%) at 0 to hsl(30, 90%, 50%) at 40
    const t = score / 40;
    const h = Math.round(0 + t * 30);
    return `hsl(${h}, 78%, 50%)`;
  }
}

interface TooltipPayloadEntry {
  value: number;
  payload: { city: string; score: number };
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadEntry[];
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  const score = payload[0].value;
  return (
    <div className="rounded-lg border bg-background px-3 py-2 shadow-lg text-xs">
      <p className="font-semibold text-foreground mb-0.5">{label}</p>
      <p className="text-muted-foreground">
        Composite score:{" "}
        <span className="font-medium text-foreground tabular-nums">
          {score.toFixed(1)}
        </span>
      </p>
    </div>
  );
}

export function CityRankingChart({ rankings }: CityRankingChartProps) {
  // Recharts horizontal bar: layout="vertical" puts cities on Y-axis
  const data = [...rankings]
    .sort((a, b) => a.overallScore - b.overallScore) // ascending so #1 appears at top
    .map((r) => ({
      city: `${r.city.name}, ${r.city.state}`,
      score: parseFloat(r.overallScore.toFixed(1)),
    }));

  const barHeight = 40;
  const chartHeight = Math.max(180, data.length * barHeight + 60);

  return (
    <ResponsiveContainer width="100%" height={chartHeight}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 8, right: 48, left: 8, bottom: 8 }}
        barCategoryGap="30%"
      >
        <CartesianGrid
          horizontal={false}
          strokeDasharray="3 3"
          stroke="hsl(var(--border))"
          opacity={0.6}
        />
        <XAxis
          type="number"
          domain={[0, 100]}
          tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
          tickLine={false}
          axisLine={{ stroke: "hsl(var(--border))" }}
          tickFormatter={(v) => `${v}`}
        />
        <YAxis
          type="category"
          dataKey="city"
          width={130}
          tick={{ fontSize: 11, fill: "hsl(var(--foreground))" }}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: "hsl(var(--muted))", opacity: 0.5 }} />
        <Bar dataKey="score" radius={[0, 4, 4, 0]} maxBarSize={28}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={scoreToColor(entry.score)} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
