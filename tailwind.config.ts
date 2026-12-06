import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FBFAF7",
        ink: "#0B0B0A",
        body: "#2E2D2A",
        mute: "#6B6A65",
        line: "#DEDBD3",
        soft: "#F3F1EC",
        wall: "#EEE9DF",
        red: { DEFAULT: "#D7301F", dark: "#B02414" },
        pen: "#2B4BD8",
        ok: "#1FA463",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        hand: ["var(--font-hand)", "Bradley Hand", "cursive"],
      },
      maxWidth: { site: "1240px" },
    },
  },
  plugins: [],
} satisfies Config;
