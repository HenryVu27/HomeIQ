// Satori-compatible JSX - flexbox only, no Tailwind, no grid
// Used by @vercel/og ImageResponse, NOT rendered in browser

import type { BuyVsInvestResult } from "@/lib/calc/types";
import { ShareCardBase } from "./share-card-base";

interface ShareCardBuyVsInvestProps {
  result: BuyVsInvestResult;
  cityName: string;
  years: number;
}

function formatCurrency(value: number): string {
  if (Math.abs(value) >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(2)}M`;
  }
  if (Math.abs(value) >= 1_000) {
    return `$${(value / 1_000).toFixed(0)}K`;
  }
  return `$${Math.round(value).toLocaleString()}`;
}

function formatDiff(diff: number): string {
  const abs = Math.abs(diff);
  if (abs >= 1_000_000) return `$${(abs / 1_000_000).toFixed(2)}M`;
  if (abs >= 1_000) return `$${(abs / 1_000).toFixed(0)}K`;
  return `$${Math.round(abs).toLocaleString()}`;
}

export function ShareCardBuyVsInvest({ result, cityName, years }: ShareCardBuyVsInvestProps) {
  const buyFinal = result.buyPath.finalNetWorth;
  const investFinal = result.investPath.finalNetWorth;
  const diff = buyFinal - investFinal;
  const winner: "buy" | "invest" = diff >= 0 ? "buy" : "invest";
  const winnerLabel = winner === "buy" ? "Buying wins" : "Investing wins";
  const winnerColor = "#22c55e";

  const comparison = result.yearlyComparison.find((y) => y.year === years);
  const netDiff = comparison ? Math.abs(comparison.difference) : Math.abs(diff);

  return (
    <ShareCardBase>
      {/* Title */}
      <div style={{ display: "flex", flexDirection: "column", marginBottom: 28 }}>
        <div style={{ fontSize: 20, color: "rgba(255,255,255,0.6)", marginBottom: 6 }}>
          Buy vs Invest in
        </div>
        <div style={{ fontSize: 40, fontWeight: 800, color: "white", letterSpacing: "-1px" }}>
          {cityName}
        </div>
      </div>

      {/* Winner callout */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "20px 28px",
          borderRadius: 12,
          background: "rgba(34,197,94,0.15)",
          border: "1px solid rgba(34,197,94,0.4)",
          marginBottom: 28,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <div style={{ fontSize: 15, color: "rgba(255,255,255,0.6)" }}>
            After {years} {years === 1 ? "year" : "years"}
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, color: winnerColor }}>
            {winnerLabel}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
          <div style={{ fontSize: 15, color: "rgba(255,255,255,0.6)" }}>Net difference</div>
          <div style={{ fontSize: 32, fontWeight: 800, color: "white" }}>
            {formatDiff(netDiff)} ahead
          </div>
        </div>
      </div>

      {/* Two path net worths side by side */}
      <div style={{ display: "flex", gap: 20 }}>
        {/* Buy path */}
        <div
          style={{
            display: "flex",
            flex: 1,
            flexDirection: "column",
            padding: "18px 22px",
            borderRadius: 10,
            background: winner === "buy" ? "rgba(34,197,94,0.1)" : "rgba(255,255,255,0.06)",
            border: winner === "buy" ? "1px solid rgba(34,197,94,0.3)" : "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: winner === "buy" ? "#22c55e" : "rgba(255,255,255,0.4)",
              }}
            />
            <div style={{ fontSize: 14, color: "rgba(255,255,255,0.65)", fontWeight: 600 }}>
              BUY PATH
            </div>
            {winner === "buy" && (
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#0f1a2e",
                  background: "#22c55e",
                  padding: "2px 8px",
                  borderRadius: 20,
                }}
              >
                WINNER
              </div>
            )}
          </div>
          <div style={{ fontSize: 30, fontWeight: 800, color: winner === "buy" ? "#22c55e" : "white" }}>
            {formatCurrency(buyFinal)}
          </div>
          <div style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", marginTop: 4 }}>
            net worth at {years}yr
          </div>
        </div>

        {/* Invest path */}
        <div
          style={{
            display: "flex",
            flex: 1,
            flexDirection: "column",
            padding: "18px 22px",
            borderRadius: 10,
            background: winner === "invest" ? "rgba(34,197,94,0.1)" : "rgba(255,255,255,0.06)",
            border: winner === "invest" ? "1px solid rgba(34,197,94,0.3)" : "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: winner === "invest" ? "#22c55e" : "rgba(255,255,255,0.4)",
              }}
            />
            <div style={{ fontSize: 14, color: "rgba(255,255,255,0.65)", fontWeight: 600 }}>
              INVEST PATH
            </div>
            {winner === "invest" && (
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#0f1a2e",
                  background: "#22c55e",
                  padding: "2px 8px",
                  borderRadius: 20,
                }}
              >
                WINNER
              </div>
            )}
          </div>
          <div style={{ fontSize: 30, fontWeight: 800, color: winner === "invest" ? "#22c55e" : "white" }}>
            {formatCurrency(investFinal)}
          </div>
          <div style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", marginTop: 4 }}>
            net worth at {years}yr
          </div>
        </div>
      </div>

      {/* Crossover year note */}
      {result.crossoverYear !== null && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginTop: 20,
            fontSize: 15,
            color: "rgba(255,255,255,0.6)",
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#f59e0b",
              flexShrink: 0,
            }}
          />
          Crossover point: buying becomes better after year {result.crossoverYear}
        </div>
      )}
    </ShareCardBase>
  );
}
