"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

/** Height of the fixed header, so anchored sections don't end up underneath it. */
const HEADER = 76;
const STORE = "scroll-positions";

type W = Window & { __lenis?: Lenis };
const lenis = () => (window as W).__lenis;

/** Jump without animation, through Lenis when it is running so its state stays in sync. */
function jump(y: number) {
  const l = lenis();
  if (l) {
    l.resize(); // the page just changed; Lenis would otherwise clamp to the old page's height
    l.scrollTo(y, { immediate: true, force: true });
  }
  else window.scrollTo({ top: y, left: 0, behavior: "instant" });
}

function hashTarget() {
  const id = decodeURIComponent(location.hash.slice(1));
  return id ? document.getElementById(id) : null;
}

const topOf = (el: Element) => el.getBoundingClientRect().top + window.scrollY - HEADER;

function load(): Record<string, number> {
  try {
    return JSON.parse(sessionStorage.getItem(STORE) || "{}");
  } catch {
    return {};
  }
}

/**
 * Smooth wheel scrolling plus scroll handling across pages:
 * - a new page opens at the top (or at its #section, below the header),
 * - Back and Forward return to where you were on that page,
 * - a reload keeps your place.
 */
export default function SmoothScroll() {
  const pathname = usePathname();
  const current = useRef<string | null>(null); // the page whose position we're tracking
  const leaving = useRef(false); // between leaving one page and the next one taking over
  const popped = useRef(false); // the navigation came from Back or Forward
  const positions = useRef<Record<string, number>>({});

  // Lenis: weighted wheel scrolling. Phones and tablets already scroll smoothly.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    const l = new Lenis({ duration: 0.7, wheelMultiplier: 1.15, easing: (t) => 1 - Math.pow(1 - t, 3), smoothWheel: true });
    let raf = 0;
    const loop = (time: number) => {
      l.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    (window as W).__lenis = l;
    return () => {
      cancelAnimationFrame(raf);
      l.destroy();
      delete (window as W).__lenis;
    };
  }, []);

  // In-page anchors (#contact) glide to the section on every device. Left to the browser, they add
  // history entries the router doesn't recognise, and going Back to one reloads the whole page.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const id = (e.target as HTMLElement).closest?.<HTMLAnchorElement>('a[href^="#"]')?.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.getElementById(decodeURIComponent(id.slice(1)));
      if (!el) return;
      e.preventDefault();
      scrollToId(el.id);
      history.replaceState(history.state, "", id); // keep the router's state, or Back and Forward break
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Remember where each page was scrolled to, and notice when we're about to leave it.
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    positions.current = load();
    const persist = () => {
      try {
        sessionStorage.setItem(STORE, JSON.stringify(positions.current));
      } catch {}
    };
    const record = () => {
      if (current.current && !leaving.current) positions.current[current.current] = Math.round(window.scrollY);
    };
    const leave = () => {
      record();
      persist();
      leaving.current = true; // the next page may clamp the scroll; don't save that against this page
    };

    let raf = 0;
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(() => ((raf = 0), record()));
    };
    // At popstate the URL has already changed, but the old page is still on screen.
    const onPop = () => {
      if (location.pathname === current.current) return;
      popped.current = true;
      leave();
    };
    // Capture phase: runs before the router swaps the page.
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest?.("a");
      if (!a || !a.href || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin === location.origin && url.pathname !== current.current) leave();
    };
    const onHide = () => (record(), persist());

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("popstate", onPop);
    window.addEventListener("pagehide", onHide);
    document.addEventListener("click", onClick, true);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("pagehide", onHide);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  // Put the new page in the right place as soon as it renders.
  useLayoutEffect(() => {
    const prev = current.current;
    current.current = pathname;

    if (prev === null) {
      // First load. A fresh visit to /#section is scrolled by the browser (sections have scroll-margin);
      // a reload or a Back from another site returns to the saved spot.
      const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      const saved = load()[pathname];
      if (saved && (nav?.type === "reload" || nav?.type === "back_forward")) {
        jump(saved);
        requestAnimationFrame(() => jump(saved));
      }
      return;
    }
    if (prev === pathname) return;

    const restore = popped.current ? positions.current[pathname] ?? 0 : null;
    popped.current = false;
    const place = () => {
      const el = restore === null ? hashTarget() : null;
      jump(restore ?? (el ? topOf(el) : 0));
      leaving.current = false;
    };
    place();
    // Again after the router's own scroll handling and the first paint.
    requestAnimationFrame(() => requestAnimationFrame(place));
    const safety = setTimeout(() => (leaving.current = false), 1500);
    return () => clearTimeout(safety);
  }, [pathname]);

  return null;
}

/** Scroll to an element with Lenis if it is running, natively otherwise. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const l = lenis();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (l) l.scrollTo(el); // Lenis applies the section's scroll-margin-top, which clears the header
  else window.scrollTo({ top: topOf(el), behavior: reduce ? "instant" : "smooth" });
}
