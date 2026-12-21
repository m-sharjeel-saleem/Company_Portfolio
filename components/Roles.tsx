"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import type { Role } from "@/lib/content";
import { prefillBrief } from "./prefill";

export default function Roles({ roles }: { roles: Role[] }) {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const r = roles[i];
  const article = /^[AEIOU]/.test(r.title) ? "an" : "a";

  const onKey = (e: React.KeyboardEvent, idx: number) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (idx + d + roles.length) % roles.length;
    setI(n);
    tabs.current[n]?.focus();
  };

  return (
    <div className="panel">
      <div className="roles__tabs" role="tablist" aria-label="Roles">
        {roles.map((x, idx) => (
          <button
            key={x.title}
            ref={(el) => { tabs.current[idx] = el; }}
            className="roles__tab"
            role="tab"
            type="button"
            aria-selected={idx === i}
            tabIndex={idx === i ? 0 : -1}
            onClick={() => setI(idx)}
            onKeyDown={(e) => onKey(e, idx)}
          >
            {x.certified && <i className="badge">Certified</i>}
            <b>{x.title}</b>
            <small>{x.sub}</small>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={r.title}
          className="pane"
          role="tabpanel"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <div>
            <span className="pane__k">0{i + 1} / 0{roles.length}</span>
            <h2 className="pane__t">{r.title}</h2>
            <p className="hand">{r.sub}</p>
          </div>
          <p className="pane__d">{r.description}</p>
          <div className="pane__grid">
            <div>
              <p className="label">What you’d hire me for</p>
              <ul className="dash-list">{r.hire.map((h) => <li key={h}>{h}</li>)}</ul>
            </div>
            <div>
              <p className="label">A typical first job</p>
              <p className="first-job">{r.firstJob}</p>
              <p className="label" style={{ marginTop: 18 }}>Tools</p>
              <div className="chips-row">{r.tools.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
            </div>
          </div>
          <div>
            <button className="btn" type="button" onClick={() => prefillBrief({ need: r.need, pain: `Looking for help as ${article} ${r.title}.` })}>
              Hire me as {article} {r.title} <span className="ar">→</span>
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
