import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import { Footer } from "@/components/Sections";
import Cover, { coverNote } from "@/components/engineering/Covers";
import Pipeline from "@/components/engineering/Pipeline";
import Status from "@/components/engineering/Status";
import EngContact from "@/components/engineering/EngContact";
import { bySlug, cases, groups, seoTitle, wa } from "@/lib/engineering";
import { site } from "@/lib/content";
import { breadcrumbLd, clampDescription, og } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = bySlug((await params).slug);
  if (!c) return {};
  return {
    title: seoTitle[c.slug] ?? c.name,
    description: clampDescription(`${c.short}. How it works, the design decisions and the stack.`),
    alternates: { canonical: `/engineering/${c.slug}` },
    openGraph: og(`/engineering/${c.slug}`, `${c.name}: ${c.short}`, c.short, "article", true),
  };
}

export default async function EngineeringCase({ params }: { params: Promise<{ slug: string }> }) {
  const c = bySlug((await params).slug);
  if (!c) notFound();
  const g = groups.find((x) => x.id === c.group)!;
  const next = cases[(cases.indexOf(c) + 1) % cases.length];
  const ask = c.status.tone === "private" || c.status.tone === "request";
  const used: Record<string, string[]> = { casara: ["/engineering/casara-dashboard.webp", "/engineering/casara-pr.webp"] };
  const extra = c.shots.filter((sh, k) => (used[c.slug] ? !used[c.slug].includes(sh.src) : k > 0));
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareSourceCode",
      name: c.name,
      description: c.lead,
      programmingLanguage: c.stack.slice(0, 4),
      url: `${site.url}/engineering/${c.slug}`,
      author: { "@type": "Person", name: "Sharjeel Saleem", url: site.url },
      ...(c.links[0] ? { codeRepository: c.links[0].href } : {}),
    },
    breadcrumbLd([["Home", "/"], ["Engineering", "/engineering"], [c.name, `/engineering/${c.slug}`]]),
  ];

  return (
    <>
      <Header home={false} />
      <main id="main" className="e-root">
        <section className="e-cs-hero">
          <div className="wrap">
            <nav className="e-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href={`/engineering#${c.slug}`}>Engineering</Link><span aria-hidden="true">/</span><span>{c.name}</span></nav>
            <div className="e-cs-hero__top">
              <h1>{c.name}</h1>
              <Status status={c.status} />
            </div>
            <p className="e-cs-hero__lead">{c.lead}</p>
            <dl className="e-cs-spec">
              <div><dt>Area</dt><dd>{g.name}</dd></div>
              <div><dt>Platform</dt><dd>{c.platform}</dd></div>
              <div><dt>Year</dt><dd>{c.year}</dd></div>
            </dl>
            {(c.links.length > 0 || ask) && (
              <div className="e-cs-hero__btns">
                {c.links.map((l, k) => (
                  <a key={l.href} className={`btn ${k === 0 ? "" : "btn--ghost"}`} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
                ))}
                {ask && (
                  <a className="btn" href={wa(`Hi Sharjeel, I'd like a walkthrough of ${c.name}.`)} target="_blank" rel="noopener noreferrer">
                    {c.status.tone === "request" ? "Ask for a TestFlight invite" : "Ask for a walkthrough"}
                  </a>
                )}
              </div>
            )}
          </div>
        </section>

        <section className="e-cs-stage" aria-label="Screens">
          <div className="wrap">
            <figure className="e-ex__fig">
              <div className="e-stage e-stage--wide"><Cover c={c} /></div>
              {coverNote[c.slug] && <figcaption>{coverNote[c.slug]}</figcaption>}
            </figure>
            {extra.length > 0 && (
              <div className={`e-cs-more e-cs-more--${Math.min(extra.length, 2)}`}>
                {extra.map((sh) => (
                  <figure key={sh.src} className="e-cs-more__f">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={sh.src} alt={sh.alt} width={sh.w} height={sh.h} loading="lazy" decoding="async" />
                  </figure>
                ))}
              </div>
            )}
            <dl className="e-facts">
              {c.facts.map(([n, l]) => (<div key={l}><dt>{n}</dt><dd>{l}</dd></div>))}
            </dl>
          </div>
        </section>

        <section className="e-sec">
          <div className="wrap e-cs-two">
            <div><h2 className="e-h-sm">The problem</h2><p className="e-cs-p">{c.problem}</p></div>
            <div><h2 className="e-h-sm">What I built</h2><p className="e-cs-p">{c.solution}</p></div>
          </div>
        </section>

        <section className="e-sec e-sec--wash" aria-labelledby="flow-h">
          <div className="wrap e-cs-two e-cs-two--arch">
            <div>
              <h2 id="flow-h" className="e-h-md">How it works</h2>
              <p className="e-cs-sub">{c.flowTitle}</p>
            </div>
            <Pipeline steps={c.flow} label={c.flowTitle} />
          </div>
        </section>

        <section className="e-sec" aria-labelledby="dec-h">
          <div className="wrap">
            <h2 id="dec-h" className="e-h-md">Why it’s built this way</h2>
            <ul className="e-dec">
              {c.decisions.map((d) => (
                <li key={d.t}><h3>{d.t}</h3><p>{d.d}</p></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="e-sec e-sec--wash">
          <div className="wrap e-cs-two">
            <div><h2 className="e-h-sm">What it does</h2><ul className="e-ticks">{c.features.map((f) => <li key={f}>{f}</li>)}</ul></div>
            <div><h2 className="e-h-sm">Stack</h2><ul className="e-chips">{c.stack.map((s) => <li key={s}>{s}</li>)}</ul></div>
          </div>
        </section>

        <section className="e-cs-next" aria-label="Next case study">
          <div className="wrap">
            <Link href={`/engineering/${next.slug}`} className="e-cs-next__a">
              <span className="e-cs-next__k">Next case study</span>
              <b>{next.name}</b>
              <span className="e-cs-next__s">{next.short}</span>
            </Link>
          </div>
        </section>

        <EngContact />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </main>
      <Footer />
    </>
  );
}
