// Satori-compatible JSX - flexbox only, no Tailwind, no grid
// Used by @vercel/og ImageResponse, NOT rendered in browser

import type { CityRanking } from "@/lib/calc/types";
import { ShareCardBase } from "./share-card-base";

interface ShareCardComparisonProps {
  rankings: CityRanking[];
  bestCity: string;
}

const RANK_COLORS = ["#22c55e", "#84cc16", "#f59e0b", "#f97316", "#ef4444"];
const RANK_MEDALS = ["1st", "2nd", "3rd", "4th", "5th"];

function formatScore(score: number): string {
  return score.toFixed(1);
}

export function ShareCardComparison({ rankings, bestCity }: ShareCardComparisonProps) {
  // Show up to 5 cities
  const displayRankings = rankings.slice(0, 5);
  const maxScore = Math.max(...displayRankings.map((r) => r.overallScore));

  return (
    <ShareCardBase>
      {/* Title row */}
      <div style={{ display: "flex", flexDirection: "column", marginBottom: 28 }}>
        <div style={{ fontSize: 20, color: "rgba(255,255,255,0.6)", marginBottom: 6 }}>
          I compared
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
          <div style={{ fontSize: 44, fontWeight: 800, color: "white", letterSpacing: "-1px" }}>
            {rankings.length}
          </div>
          <div style={{ fontSize: 36, fontWeight: 700, color: "white", letterSpacing: "-0.5px" }}>
            {rankings.length === 1 ? "city" : "cities"}
          </div>
        </div>
      </div>

      {/* Rankings list */}
      <div style={{ display: "flex", flexDirection: "column", flex: 1, gap: 12 }}>
        {displayRankings.map((ranking, idx) => {
          const fillPct = maxScore > 0 ? Math.round((ranking.overallScore / maxScore) * 100) : 0;
          const barColor = RANK_COLORS[idx] ?? "#94a3b8";
          const medal = RANK_MEDALS[idx] ?? `${ranking.rank}th`;
          const isWinner = ranking.city.name === bestCity;

          return (
            <div
              key={ranking.city.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "10px 16px",
                borderRadius: 10,
                background: isWinner ? "rgba(34,197,94,0.12)" : "rgba(255,255,255,0.05)",
                border: isWinner ? "1px solid rgba(34,197,94,0.4)" : "1px solid transparent",
              }}
            >
              {/* Rank badge */}
              <div
                style={{
                  width: 44,
                  fontSize: 14,
                  fontWeight: 700,
                  color: barColor,
                  flexShrink: 0,
                }}
              >
                {medal}
              </div>

              {/* City name */}
              <div
                style={{
                  fontSize: 17,
                  fontWeight: 600,
                  color: isWinner ? "#22c55e" : "white",
                  width: 220,
                  flexShrink: 0,
                }}
              >
                {ranking.city.name}, {ranking.city.state}
              </div>

              {/* Score bar */}
              <div
                style={{
                  display: "flex",
                  flex: 1,
                  height: 10,
                  borderRadius: 5,
                  background: "rgba(255,255,255,0.1)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${fillPct}%`,
                    height: "100%",
                    background: barColor,
                    borderRadius: 5,
                  }}
                />
              </div>

              {/* Score number */}
              <div
                style={{
                  width: 52,
                  fontSize: 16,
                  fontWeight: 700,
                  color: barColor,
                  textAlign: "right",
                  flexShrink: 0,
                }}
              >
                {formatScore(ranking.overallScore)}
              </div>
            </div>
          );
        })}
      </div>

      {/* Best overall callout */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginTop: 24,
          padding: "14px 20px",
          borderRadius: 10,
          background: "rgba(34,197,94,0.15)",
          border: "1px solid rgba(34,197,94,0.35)",
        }}
      >
        <div style={{ fontSize: 16, color: "rgba(255,255,255,0.7)" }}>Best overall:</div>
        <div style={{ fontSize: 20, fontWeight: 700, color: "#22c55e" }}>{bestCity}</div>
      </div>
    </ShareCardBase>
  );
}
