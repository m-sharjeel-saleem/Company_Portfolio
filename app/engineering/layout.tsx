import "./engineering.css";

/** Engineering pages load their own styles, scoped under .e-root and e- prefixed classes, so they never touch the business pages. */
export default function EngineeringLayout({ children }: { children: React.ReactNode }) {
  return children;
}
