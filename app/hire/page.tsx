import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Roles from "@/components/Roles";
import Contact from "@/components/Contact";
import { Footer, SectionHead } from "@/components/Sections";
import { needs, roles, site, whatsappLink } from "@/lib/content";
import { breadcrumbLd, og } from "@/lib/seo";
import { eng, experience } from "@/lib/engineering";

const description = "Hire a remote forward deployed AI engineer, Android or full-stack developer. Full-day overlap with Europe, afternoons with Australia.";

const facts: [string, string][] = [
  ["Based in", "Islamabad, Pakistan (UTC+5). I work remotely."],
  ["Hours with Europe", "Your whole working day. Nine to five in Amsterdam is early afternoon to evening here."],
  ["Hours with Australia", "Your afternoon, from about 2 or 3 pm in Sydney."],
  ["How I’m hired", "As an independent contractor: part-time, month by month, or for a fixed project."],
  ["Main stack", "Python, TypeScript, Kotlin, Next.js, FastAPI, Claude API, LangGraph, MCP, PostgreSQL."],
  ["Qualifications", "Bachelor of Software Engineering, 2025. Claude Certified Architect, Foundations, 2026."],
];

/** What the forward deployed role asks for, each with a real client example. */
const deployed: { t: string; d: string; href: string; name: string }[] = [
  { t: "Find the real problem", d: "Climate Master ran its sales on an Excel job book. Moving it into a live dashboard also uncovered rebate claims that had never been invoiced.", href: "/work/climate-master", name: "Climate Master" },
  { t: "Connect to live systems", d: "At Hilltop Caring, care documents go from a Microsoft 365 mailbox to the right SharePoint folder, with a row in the register.", href: "/work/hilltop-caring", name: "Hilltop Caring" },
  { t: "Check the AI", d: "At Yale Migration, every legal deadline is worked out two ways. If the answers disagree, it stops and asks a person.", href: "/work/yale-migration", name: "Yale Migration" },
  { t: "Hand it over properly", d: "Zap It got a fixed 45-hour delivery, a report they own and written guides for their technical lead.", href: "/work/zap-it-pest-control", name: "Zap It Pest Control" },
];

export const metadata: Metadata = {
  title: "Hire a Forward Deployed AI Engineer",
  description,
  alternates: { canonical: "/hire" },
  openGraph: og("/hire", "Hire a Forward Deployed AI Engineer · Sharjeel Saleem", description),
};

export default function HirePage() {
  return (
    <>
      <Header home={false} page="hire" />
      <main id="main">
        <section className="sec sec--page" id="roles">
          <div className="wrap">
            <nav className="crumbs crumbs--dark" aria-label="Breadcrumb"><Link href="/">← Home</Link><span>/</span><span>Hire me</span></nav>
            <SectionHead as="h1" still no="—" name="Hire me as" title="Hire me for the role you need." text="Bring me into your team as a forward deployed AI engineer, or in one of the other roles below. You own the work, and you can check all of it before we talk." />
            <div className="hire-facts">
              <dl>{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              <div className="hire-facts__cta">
                <a className="btn btn--acc" href={eng.cv} download>Download my CV <span className="ar">↓</span></a>
                <Link className="btn btn--ghost" href="/engineering">Engineering case studies</Link>
                <a className="link" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
                <a className="link" href={site.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                <a className="link" href={site.credly} target="_blank" rel="noopener noreferrer">Claude certificate ↗</a>
              </div>
            </div>
            <Roles roles={roles} />
          </div>
        </section>
        <section className="sec" style={{ paddingTop: 0 }} aria-labelledby="fde-h">
          <div className="wrap">
            <div className="sh sh--solo"><div className="sh__k"><span className="nm">Forward deployed</span></div><div className="sh__h"><h2 id="fde-h">What it looks like in real client work.</h2></div></div>
            <ul className="hire-proof">
              {deployed.map((x) => (
                <li key={x.t}><h3>{x.t}</h3><p>{x.d}</p><Link className="link" href={x.href}>See {x.name} →</Link></li>
              ))}
            </ul>
          </div>
        </section>
        <section className="sec" style={{ paddingTop: 0 }} aria-labelledby="proof-h">
          <div className="wrap">
            <div className="sh sh--solo"><div className="sh__k"><span className="nm">Proof</span></div><div className="sh__h"><h2 id="proof-h">The work behind each role.</h2></div></div>
            <ul className="hire-proof">
              {roles.map((r) => (
                <li key={r.title}>
                  <h3>{r.title}</h3>
                  <p>{r.hire.join(". ")}.</p>
                  {r.proof ? <Link className="link" href={r.proof.href}>See {r.proof.label} →</Link> : <a className="link" href="#contact">Ask me for a walkthrough →</a>}
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="sec" style={{ paddingTop: 0 }} aria-labelledby="xp-h">
          <div className="wrap">
            <div className="sh sh--solo"><div className="sh__k"><span className="nm">Experience</span></div><div className="sh__h"><h2 id="xp-h">Where I’ve worked.</h2></div></div>
            <ol className="hire-xp">
              {experience.map((x) => (
                <li key={x.org}>
                  <p className="hire-xp__when">{x.when}</p>
                  <div>
                    <h3>{x.role}</h3>
                    <p className="hire-xp__org">{x.org}, {x.where}</p>
                    <p>{x.points[0]}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="hire-facts__cta" style={{ marginTop: 24 }}>
              <a className="btn btn--acc" href={eng.cv} download>Download my CV <span className="ar">↓</span></a>
              <Link className="link" href="/engineering#experience">Full experience and toolbox →</Link>
            </div>
          </div>
        </section>
        <Contact needs={needs} linkedin={site.linkedin} booking={site.booking || undefined} email={site.email || undefined} whatsapp={whatsappLink() || undefined} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd([["Home", "/"], ["Hire me", "/hire"]])) }} />
      </main>
      <Footer />
    </>
  );
}
