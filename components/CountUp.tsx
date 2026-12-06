"use client";

import { animate } from "motion/react";
import { useEffect, useRef, useState } from "react";

type Props = { value: number; prefix?: string; suffix?: string };

/**
 * Renders the real number on the server (good for SEO and no-JS). If the number
 * starts off-screen it resets to zero and counts up the first time it appears.
 */
export default function CountUp({ value, prefix = "", suffix = "" }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [n, setN] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let first = true;
    let stop: (() => void) | undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (first) {
          first = false;
          if (e.isIntersecting) return io.disconnect(); // visible on load: keep the final number
          setN(0);
          return;
        }
        if (!e.isIntersecting) return;
        io.disconnect();
        const c = animate(0, value, { duration: 1.4, ease: [0.2, 0.7, 0.2, 1], onUpdate: (v) => setN(value >= 100 ? Math.round(v / 10) * 10 : Math.round(v)) });
        stop = () => c.stop();
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      stop?.();
    };
  }, [value]);

  return (
    <b ref={ref}>
      {prefix}
      {n.toLocaleString("en-AU")}
      {suffix}
    </b>
  );
}
