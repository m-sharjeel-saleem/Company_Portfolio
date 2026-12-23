import { ImageResponse } from "next/og";
import { ogFonts } from "./ogFonts";

export const ogSize = { width: 1200, height: 630 };

/** Link preview card for the engineering section: white, black type, red rule, matching the site. */
export function engOg({ title, line, tag }: { title: string; line: string; tag: string }) {
  const big = title.length > 22 ? 104 : 140;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#FFFFFF", padding: 72, fontFamily: "Archivo" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 26, color: "#62666D" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 52, height: 52, borderRadius: 12, background: "#0C0D10", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, fontFamily: "Archivo Black", fontWeight: 800 }}>S<span style={{ color: "#C8281A" }}>.</span></div>
            <span style={{ color: "#0C0D10", fontFamily: "Archivo Black", fontWeight: 800 }}>Sharjeel Saleem</span>
          </div>
          <span>{tag}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: big, fontFamily: "Archivo Black", fontWeight: 800, letterSpacing: -2, lineHeight: 0.95, color: "#0C0D10" }}>{title}</div>
          <div style={{ marginTop: 28, fontSize: 34, lineHeight: 1.3, color: "#2A2C31", maxWidth: 980 }}>{line}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "4px solid #C8281A", paddingTop: 18, fontSize: 24, color: "#2A2C31" }}>
          <span>Architecture, decisions and stack</span>
          <span style={{ fontFamily: "Archivo Black", fontWeight: 800, color: "#0C0D10" }}>heysharry.dev/engineering</span>
        </div>
      </div>
    ),
    { ...ogSize, fonts: ogFonts() },
  );
}
