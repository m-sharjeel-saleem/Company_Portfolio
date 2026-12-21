"use client";

import Link from "next/link";
import Mark from "./Mark";
import { motion, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";

const NAV = [
  ["services", "Services"],
  ["work", "Work"],
  ["about", "About"],
  ["engage", "Work with me"],
  ["faq", "FAQ"],
] as const;

export default function Header({ home = true, page }: { home?: boolean; page?: "hire" }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const href = (id: string) => (home ? `#${id}` : `/#${id}`);
  // On the home page sections are in-page anchors; elsewhere, navigate in the app instead of reloading it.
  const nav = (id: string, children: React.ReactNode, className?: string, isCurrent = false) => {
    const key = id + (className ?? "");
    const props = { className, "aria-current": isCurrent ? ("true" as const) : undefined, onClick: () => setOpen(false) };
    return home ? <a key={key} href={href(id)} {...props}>{children}</a> : <Link key={key} href={href(id)} {...props}>{children}</Link>;
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      (document.querySelector(".menu-btn") as HTMLButtonElement | null)?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    if (!home) return () => window.removeEventListener("scroll", onScroll);
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [home]);

  return (
    <header className={`hdr${scrolled ? " is-scrolled" : ""}`}>
      <div className="wrap hdr__in">
        <Link className="brand" href="/">
          <Mark />
          <span>
            <b>Sharjeel Saleem</b>
            <small>Forward Deployed AI Engineer</small>
          </span>
        </Link>
        <nav className={`nav${open ? " is-open" : ""}`} id="site-nav" aria-label="Sections">
          <Link href="/hire" aria-current={page === "hire" ? "page" : undefined} onClick={() => setOpen(false)}>Hire me</Link>
          {NAV.map(([id, label]) => nav(id, label, undefined, current === id))}
          {nav("contact", "Book a free audit →", "nav__cta")}
        </nav>
        <div className="hdr__right">
          {nav("contact", <>Book a free audit <span className="ar">→</span></>, "btn btn--ghost hdr__cta")}
          <button className="menu-btn" type="button" aria-expanded={open} aria-controls="site-nav" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
            <i />
            <i />
          </button>
        </div>
      </div>
      <motion.div className="progress" style={{ scaleX }} />
    </header>
  );
}
