"use client";

import { motion } from "motion/react";

/** Headline lines rise out of a mask one after another on load. */
export default function HeroTitle() {
  const lines: { text: string; red?: boolean }[] = [{ text: "Less admin." }, { text: "More leads." }, { text: "Numbers you trust.", red: true }];
  return (
    <h1 aria-label="Less admin. More leads. Numbers you trust.">
      {lines.map((l, i) => (
        <span className="ln" key={l.text} aria-hidden="true">
          <motion.span
            initial={{ y: "105%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1, delay: 0.15 + i * 0.12, ease: [0.2, 0.7, 0.2, 1] }}
          >
            {l.red ? <em>{l.text}</em> : l.text}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}
