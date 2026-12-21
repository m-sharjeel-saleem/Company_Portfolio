import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <Header home={false} />
      <main id="main" className="wrap" style={{ minHeight: "70vh", display: "grid", alignContent: "center", gap: 24, paddingBlock: 80 }}>
        <p className="eyebrow">404</p>
        <h1 style={{ fontSize: "clamp(3rem,9vw,8rem)" }}>This page isn’t here.</h1>
        <p className="hand" style={{ fontSize: "1.8rem" }}>but the work is</p>
        <div><Link className="btn" href="/">Back to the homepage <span className="ar">→</span></Link></div>
      </main>
    </>
  );
}
