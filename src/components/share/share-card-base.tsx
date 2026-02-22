// Satori-compatible JSX - flexbox only, no Tailwind, no grid
// This is used by @vercel/og ImageResponse, NOT rendered in browser

export function ShareCardBase({ children }: { children: React.ReactNode }) {
  return (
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
      {/* Logo area */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 8,
            background: "#22c55e",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ fontSize: 20, fontWeight: 800, color: "#0f1a2e" }}>H</div>
        </div>
        <div style={{ fontSize: 28, fontWeight: 700, color: "#22c55e" }}>HomeIQ</div>
      </div>

      {/* Content */}
      <div style={{ display: "flex", flex: 1, flexDirection: "column", justifyContent: "center" }}>
        {children}
      </div>

      {/* CTA footer */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 32,
          borderTop: "1px solid rgba(255,255,255,0.15)",
          paddingTop: 20,
        }}
      >
        <div style={{ fontSize: 18, color: "rgba(255,255,255,0.7)" }}>Check yours free</div>
        <div style={{ fontSize: 20, fontWeight: 600, color: "#22c55e" }}>homeiq.com</div>
      </div>
    </div>
  );
}
