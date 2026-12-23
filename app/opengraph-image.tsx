import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ogFonts } from "@/lib/ogFonts";

export const alt = "Sharjeel Saleem, forward deployed AI engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  const photo = `data:image/jpeg;base64,${readFileSync(join(process.cwd(), "public/sharjeel.jpg")).toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#FFFFFF", padding: 72, fontFamily: "Archivo" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo} width={72} height={72} alt="" style={{ borderRadius: 999, objectFit: "cover", objectPosition: "50% 18%", border: "3px solid #0C0D10" }} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 32, fontFamily: "Archivo Black", fontWeight: 800, color: "#0C0D10" }}>Sharjeel Saleem</div>
            <div style={{ fontSize: 22, color: "#62666D" }}>Forward Deployed AI Engineer · Claude Certified Architect</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 124, fontFamily: "Archivo Black", fontWeight: 800, lineHeight: 0.9, letterSpacing: -3, color: "#0C0D10" }}>
          <span>Less admin.</span>
          <span>More leads.</span>
          <span style={{ color: "#C8281A" }}>Numbers you trust.</span>
        </div>
        <div style={{ display: "flex", borderTop: "2px solid #0C0D10", paddingTop: 18, fontSize: 24, color: "#2A2C31" }}>AI agents · Automation · Dashboards · Websites · Apps</div>
      </div>
    ),
    { ...size, fonts: ogFonts() },
  );
}
