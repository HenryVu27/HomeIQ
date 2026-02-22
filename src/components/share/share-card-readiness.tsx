// Satori-compatible JSX - flexbox only, no Tailwind, no grid
// Used by @vercel/og ImageResponse, NOT rendered in browser

import type { ReadinessScore } from "@/lib/calc/types";
import { ShareCardBase } from "./share-card-base";

interface ShareCardReadinessProps {
  score: ReadinessScore;
  cityName: string;
}

const STATUS_COLORS: Record<string, string> = {
  excellent: "#22c55e",
  good: "#84cc16",
  fair: "#f59e0b",
  poor: "#ef4444",
};

const GRADE_COLORS: Record<string, string> = {
  A: "#22c55e",
  B: "#84cc16",
  C: "#f59e0b",
  D: "#f97316",
  F: "#ef4444",
};

export function ShareCardReadiness({ score, cityName }: ShareCardReadinessProps) {
  const categories = Object.values(score.categories);

  return (
    <ShareCardBase>
      {/* Title */}
      <div style={{ display: "flex", flexDirection: "column", marginBottom: 32 }}>
        <div style={{ fontSize: 20, color: "rgba(255,255,255,0.6)", marginBottom: 8 }}>
          My Housing Readiness for
        </div>
        <div style={{ fontSize: 36, fontWeight: 700, color: "white", letterSpacing: "-0.5px" }}>
          {cityName}
        </div>
      </div>

      {/* Score + Categories row */}
      <div style={{ display: "flex", gap: 48, alignItems: "flex-start" }}>
        {/* Large score + grade */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: 200,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              fontSize: 96,
              fontWeight: 800,
              color: GRADE_COLORS[score.grade] ?? "#22c55e",
              lineHeight: 1,
            }}
          >
            {score.grade}
          </div>
          <div style={{ fontSize: 48, fontWeight: 700, color: "white", lineHeight: 1, marginTop: 8 }}>
            {score.overall}
          </div>
          <div style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", marginTop: 4 }}>
            out of 100
          </div>
        </div>

        {/* Category bars */}
        <div style={{ display: "flex", flexDirection: "column", flex: 1, gap: 14 }}>
          {categories.map((cat) => {
            const fillPct = Math.round((cat.score / cat.maxScore) * 100);
            const barColor = STATUS_COLORS[cat.status] ?? "#22c55e";

            return (
              <div key={cat.name} style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontSize: 15, color: "rgba(255,255,255,0.85)", fontWeight: 500 }}>
                    {cat.name}
                  </div>
                  <div style={{ fontSize: 15, color: barColor, fontWeight: 600 }}>
                    {cat.score}/{cat.maxScore}
                  </div>
                </div>
                {/* Bar track */}
                <div
                  style={{
                    display: "flex",
                    height: 8,
                    borderRadius: 4,
                    background: "rgba(255,255,255,0.12)",
                    overflow: "hidden",
                  }}
                >
                  {/* Bar fill */}
                  <div
                    style={{
                      width: `${fillPct}%`,
                      height: "100%",
                      background: barColor,
                      borderRadius: 4,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Summary text */}
      <div
        style={{
          marginTop: 28,
          fontSize: 16,
          color: "rgba(255,255,255,0.65)",
          lineHeight: 1.5,
          maxWidth: 860,
        }}
      >
        {score.summary}
      </div>
    </ShareCardBase>
  );
}
