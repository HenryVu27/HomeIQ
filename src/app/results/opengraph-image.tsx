import { ImageResponse } from "next/og";

export const runtime = "edge";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Generic HomeIQ branded OG image for the /results route.
// For per-analysis OG images with real data, use the dynamic share route at /share/[slug]/opengraph-image.tsx
// once Supabase persistence is in place and share data can be retrieved by slug.
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: "flex",
          flexDirection: "column",
          background: "linear-gradient(135deg, #1a2744 0%, #0f1a2e 100%)",
          color: "white",
          fontFamily: "sans-serif",
          padding: 48,
        }}
      >
        {/* Logo row */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 10,
              background: "#22c55e",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ fontSize: 24, fontWeight: 800, color: "#0f1a2e" }}>H</div>
          </div>
          <div style={{ fontSize: 32, fontWeight: 700, color: "#22c55e" }}>HomeIQ</div>
        </div>

        {/* Center content */}
        <div
          style={{
            display: "flex",
            flex: 1,
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
          }}
        >
          {/* Main headline */}
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              color: "white",
              letterSpacing: "-2px",
              lineHeight: 1.1,
              marginBottom: 24,
            }}
          >
            Your Housing Finance
            <br />
            <span style={{ color: "#22c55e" }}>Intelligence</span>
          </div>

          {/* Sub-headline */}
          <div
            style={{
              fontSize: 24,
              color: "rgba(255,255,255,0.65)",
              maxWidth: 700,
              lineHeight: 1.5,
              marginBottom: 40,
            }}
          >
            Readiness scores, city comparisons, and buy vs. invest analysis — tailored to your finances.
          </div>

          {/* Feature pills */}
          <div style={{ display: "flex", gap: 16 }}>
            {["Readiness Score", "City Comparison", "Buy vs Invest"].map((label) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  padding: "10px 22px",
                  borderRadius: 999,
                  background: "rgba(34,197,94,0.15)",
                  border: "1px solid rgba(34,197,94,0.4)",
                  fontSize: 16,
                  fontWeight: 600,
                  color: "#22c55e",
                }}
              >
                {label}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.15)",
            paddingTop: 20,
          }}
        >
          <div style={{ fontSize: 18, color: "rgba(255,255,255,0.6)" }}>
            Free. No account required.
          </div>
          <div style={{ fontSize: 20, fontWeight: 600, color: "#22c55e" }}>homeiq.com</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
