"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";

const KEY = "analytics-consent";

/** Loads Google Tag Manager only after the visitor accepts analytics. */
export default function Consent({ gtmId }: { gtmId: string }) {
  const [choice, setChoice] = useState<"yes" | "no" | null | "unknown">("unknown");
  useEffect(() => {
    try {
      const v = localStorage.getItem(KEY);
      setChoice(v === "yes" || v === "no" ? v : null);
    } catch {
      setChoice(null);
    }
  }, []);
  const save = (v: "yes" | "no") => {
    setChoice(v);
    try {
      localStorage.setItem(KEY, v);
    } catch {}
  };
  return (
    <>
      {choice === "yes" && (
        <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}</Script>
      )}
      {choice === null && (
        <div className="consent" role="dialog" aria-label="Cookie choice">
          <p>I use analytics cookies to see which pages help people. Nothing else. <Link href="/privacy">Privacy</Link></p>
          <div>
            <button className="btn btn--ghost" type="button" onClick={() => save("no")}>No thanks</button>
            <button className="btn" type="button" onClick={() => save("yes")}>Accept</button>
          </div>
        </div>
      )}
    </>
  );
}
