"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { CaseStudy, GroupId } from "@/lib/engineering";
import Cover, { coverNote } from "./Covers";
import Pipeline from "./Pipeline";
import Status from "./Status";

type Group = { id: GroupId; name: string; line: string };
const TABS = ["Overview", "Architecture", "Decisions", "Stack and links"] as const;
type Tab = (typeof TABS)[number];

export default function Explorer({ cases, groups, wa }: { cases: CaseStudy[]; groups: Group[]; wa: Record<string, string> }) {
  const [filter, setFilter] = useState<GroupId | "all">("all");
  const [active, setActive] = useState(cases[0].slug);
  const [tab, setTab] = useState<Tab>("Overview");
  const paneRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const shown = useMemo(() => (filter === "all" ? cases : cases.filter((c) => c.group === filter)), [cases, filter]);
  const c = cases.find((x) => x.slug === active) ?? cases[0];

  // Open a project named in the address, such as /#casara
  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.slice(1);
      if (cases.some((x) => x.slug === h)) {
        setActive(h);
        setFilter("all");
        setTab("Overview");
        document.getElementById("projects")?.scrollIntoView();
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [cases]);

  const choose = useCallback((slug: string, focusPane = false) => {
    setActive(slug);
    setTab("Overview");
    try { history.replaceState(null, "", `#${slug}`); } catch { /* address bar is optional */ }
    if (focusPane && window.matchMedia("(max-width: 960px)").matches) paneRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const pickFilter = (f: GroupId | "all") => {
    setFilter(f);
    const list = f === "all" ? cases : cases.filter((x) => x.group === f);
    if (!list.some((x) => x.slug === active)) choose(list[0].slug);
  };

  // Arrow keys move through a list of tabs, as in any tab control
  const onKeys = (e: React.KeyboardEvent, ids: string[], current: string, go: (id: string) => void) => {
    const i = ids.indexOf(current);
    let n = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") n = (i + 1) % ids.length;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") n = (i - 1 + ids.length) % ids.length;
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = ids.length - 1;
    if (n < 0) return;
    e.preventDefault();
    go(ids[n]);
    const el = (e.currentTarget as HTMLElement).querySelectorAll<HTMLElement>("[role=tab]")[n];
    el?.focus();
  };

  return (
    <div className="ex">
      <div className="e-ex__filters" role="group" aria-label="Show projects by area">
        <button type="button" aria-pressed={filter === "all"} onClick={() => pickFilter("all")}>All work</button>
        {groups.map((g) => (
          <button type="button" key={g.id} aria-pressed={filter === g.id} onClick={() => pickFilter(g.id)}>{g.name}</button>
        ))}
      </div>

      <div className="e-ex__body">
        <div
          className="e-ex__list"
          role="tablist"
          aria-orientation="vertical"
          aria-label="Projects"
          ref={listRef}
          onKeyDown={(e) => onKeys(e, shown.map((x) => x.slug), active, (s) => choose(s))}
        >
          {shown.map((x) => (
            <button
              type="button"
              role="tab"
              key={x.slug}
              id={`tab-${x.slug}`}
              aria-selected={x.slug === active}
              aria-controls="ex-pane"
              tabIndex={x.slug === active ? 0 : -1}
              className="e-ex__item"
              onClick={() => choose(x.slug, true)}
            >
              <span className="e-ex__name">{x.name}</span>
              <span className="e-ex__short">{x.short}</span>
            </button>
          ))}
        </div>

        <div className="e-ex__pane" id="ex-pane" role="tabpanel" aria-labelledby={`tab-${c.slug}`} ref={paneRef}>
          <figure className="e-ex__fig">
            <div className="e-stage" key={`stage-${c.slug}`}>
              <Cover c={c} />
            </div>
            {coverNote[c.slug] && <figcaption>{coverNote[c.slug]}</figcaption>}
          </figure>

          <div className="e-ex__head">
            <div className="e-ex__titlerow">
              <h3 className="e-ex__title">{c.name}</h3>
              <Status status={c.status} />
            </div>
            <p className="e-ex__lead">{c.lead}</p>
            <dl className="e-facts">
              {c.facts.map(([n, l]) => (<div key={l}><dt>{n}</dt><dd>{l}</dd></div>))}
            </dl>
          </div>

          <div
            className="e-ex__tabs"
            role="tablist"
            aria-label={`${c.name} details`}
            onKeyDown={(e) => onKeys(e, [...TABS], tab, (t) => setTab(t as Tab))}
          >
            {TABS.map((t) => (
              <button type="button" role="tab" key={t} id={`dt-${t}`} aria-selected={tab === t} aria-controls="ex-detail" tabIndex={tab === t ? 0 : -1} onClick={() => setTab(t)}>
                {t}
              </button>
            ))}
          </div>

          <div className="e-ex__detail" id="ex-detail" role="tabpanel" aria-labelledby={`dt-${tab}`} key={`${c.slug}-${tab}`}>
            {tab === "Overview" && (
              <div className="e-ex__ov">
                <div><h4>The problem</h4><p>{c.problem}</p></div>
                <div><h4>What I built</h4><p>{c.solution}</p></div>
              </div>
            )}
            {tab === "Architecture" && (
              <div className="e-ex__arch">
                <h4>{c.flowTitle}</h4>
                <Pipeline steps={c.flow} label={c.flowTitle} play />
              </div>
            )}
            {tab === "Decisions" && (
              <ol className="e-ex__dec">
                {c.decisions.map((d) => (<li key={d.t}><h4>{d.t}</h4><p>{d.d}</p></li>))}
              </ol>
            )}
            {tab === "Stack and links" && (
              <div className="ex__stack">
                <ul className="e-chips">{c.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                <dl className="e-ex__meta"><div><dt>Platform</dt><dd>{c.platform}</dd></div><div><dt>Year</dt><dd>{c.year}</dd></div></dl>
                <div className="e-ex__links">
                  {c.links.map((l) => (<a key={l.href} className="btn btn--ghost" href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>))}
                  {wa[c.slug] && <a className="btn btn--ghost" href={wa[c.slug]} target="_blank" rel="noopener noreferrer">{c.status.tone === "request" ? "Ask for a TestFlight invite" : "Ask for a walkthrough"}</a>}
                </div>
              </div>
            )}
          </div>

          <Link className="e-ex__more" href={`/engineering/${c.slug}`}>Read the full {c.name} case study</Link>
        </div>
      </div>
    </div>
  );
}
