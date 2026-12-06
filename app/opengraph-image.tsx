import { ImageResponse } from "next/og";

export const alt = "Sharjeel Saleem, AI automation and agentic AI engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#FBFAF7", padding: 72, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 64, height: 64, background: "#0B0B0A", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, fontWeight: 900 }}>SS</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 30, fontWeight: 800, color: "#0B0B0A" }}>Sharjeel Saleem</div>
            <div style={{ fontSize: 22, color: "#6B6A65" }}>AI automation · Claude Certified Architect</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 108, fontWeight: 900, lineHeight: 0.92, letterSpacing: -4, color: "#0B0B0A" }}>
          <span>Less admin.</span>
          <span>More leads.</span>
          <span style={{ color: "#D7301F" }}>Numbers you trust.</span>
        </div>
        <div style={{ display: "flex", borderTop: "3px solid #0B0B0A", paddingTop: 18, fontSize: 24, color: "#2E2D2A" }}>AI agents · Automation · Dashboards · Websites · Apps</div>
      </div>
    ),
    size,
  );
}
