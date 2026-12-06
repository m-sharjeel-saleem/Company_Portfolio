"use client";

import { useEffect, useState } from "react";

/** The current time in Islamabad, so visitors can see when I’m working. */
export default function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-AU", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Karachi" });
    const tick = () => setT(f.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{t ? `It’s ${t} in Islamabad` : "Islamabad, UTC+5"}</span>;
}
