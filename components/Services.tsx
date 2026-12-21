"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import type { Service } from "@/lib/content";

export type ProofLink = { slug: string; name: string; meta: string };

export default function Services({ services, proof }: { services: Service[]; proof: Record<string, ProofLink> }) {
  const [i, setI] = useState(0);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const s = services[i];

  const onKey = (e: React.KeyboardEvent, idx: number) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (idx + d + services.length) % services.length;
    setI(n);
    items.current[n]?.focus();
  };

  return (
    <div className="panel svc">
      <div className="svc__list" role="tablist" aria-label="Services">
        {services.map((x, idx) => (
          <button
            key={x.title}
            ref={(el) => { items.current[idx] = el; }}
            className="svc__item"
            type="button"
            role="tab"
            aria-selected={idx === i}
            tabIndex={idx === i ? 0 : -1}
            onClick={() => setI(idx)}
            onKeyDown={(e) => onKey(e, idx)}
          >
            <span>0{idx + 1}</span>
            <b>
              {x.title}
              <small>{x.tagline}</small>
            </b>
            <i>→</i>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={s.title}
          className="pane"
          role="tabpanel"
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -8 }}
          transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <div>
            <span className="pane__k">0{i + 1} / 0{services.length}</span>
            <h3 style={{ fontSize: "clamp(2rem,3.6vw,3.2rem)" }}>{s.title}</h3>
            <p className="hand">{s.tagline}</p>
          </div>
          <p className="pane__d">{s.description}</p>
          <div>
            <p className="label">How it works</p>
            <div className="flow">
              {s.flow.map(([a, b], j) => (
                <div className="flow__n" key={a}>
                  <i>{j + 1}</i>
                  <b>{a}</b>
                  <small>{b}</small>
                </div>
              ))}
              <span className="flow__dot" />
            </div>
          </div>
          <p className="good-for"><b>Good for: </b>{s.goodFor}</p>
          <div className="pane__grid">
            <div>
              <p className="label">What you get</p>
              <ul className="dash-list">{s.get.map((g) => <li key={g}>{g}</li>)}</ul>
            </div>
            <div>
              <p className="label">Proof</p>
              {s.proof.map((slug) => {
                const p = proof[slug];
                return (
                  <Link className="proof-btn" key={slug} href={`/work/${slug}`}>
                    <b>{p.name}</b>
                    <small>{p.meta}</small>
                  </Link>
                );
              })}
              <p className="label" style={{ marginTop: 16 }}>Tools</p>
              <div className="chips-row">{s.tools.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
            </div>
          </div>
          <div>
            <a className="btn" href="#contact">Talk to me about this <span className="ar">→</span></a>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
