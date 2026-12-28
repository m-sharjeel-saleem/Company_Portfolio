import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import ShotTabs from "@/components/ShotTabs";
import { Footer } from "@/components/Sections";
import { bySlug, projects, site } from "@/lib/content";
import { breadcrumbLd, og } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) return {};
  const { title, description } = p.seo;
  return { title, description, alternates: { canonical: `/work/${p.slug}` }, openGraph: og(`/work/${p.slug}`, `${title} · Sharjeel Saleem`, description, "article") };
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) notFound();
  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];
  const m = p.media;

  return (
    <>
      <Header home={false} />
      <main id="main">
        <section className="case-hero" style={{ ["--c" as string]: p.color }}>
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb"><Link href="/#work">← All work</Link><span>/</span><span>{p.name}</span></nav>
            {p.logo ? (
              <Image className="case-hero__logo" src={p.logo} alt={`${p.name} logo`} width={p.logoSize?.[0] ?? 300} height={p.logoSize?.[1] ?? 120} style={{ height: 40, width: "auto" }} priority />
            ) : (
              <p className="case-hero__meta" style={{ marginTop: 34, fontSize: "1.4rem", color: "#fff", fontWeight: 800 }}>{p.name}</p>
            )}
            <h1>{p.lead}</h1>
            <p className="case-hero__meta">{p.place} · {p.kind}</p>
            <div className="case-nums">
              {p.numbers.map(([n, l], i) => (
                <Reveal key={l} delay={0.1 + i * 0.06}><b>{n}</b><span>{l}</span></Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="case-stage">
          <div className="wrap">
            {m.type === "web" && <ShotTabs shots={m.shots} priority />}
            {m.type === "app" && (
              <div className="rail" tabIndex={0} role="region" aria-label={`${p.name} app screens, scroll sideways`}>
                {m.screens.map((s, i) => (
                  <div key={s}><Image src={s} alt={`${p.name}, screen ${i + 1}`} fill sizes="300px" priority={i < 3} /></div>
                ))}
              </div>
            )}
            {m.type === "flow" && (
              <div className="flowcase">
                {m.steps.map(([a, b], i) => <div key={a}><i>{i + 1}</i><div><b>{a}</b><span>{b}</span></div></div>)}
              </div>
            )}
            <p className="hand stage-cap">
              {m.type === "web" ? m.caption ?? "click the screen to see it full size" : m.type === "app" ? "the real app screens. Swipe through them" : m.caption}
            </p>
          </div>
        </section>

        <section className="sec" style={{ paddingTop: "clamp(56px,7vw,96px)" }}>
          <div className="wrap">
            <div className="bda">
              <Reveal><p className="label">Before</p><p>{p.before}</p></Reveal>
              <Reveal delay={0.06}><p className="label">What I did</p><p>{p.did}</p></Reveal>
              <Reveal delay={0.12}><p className="label">After</p><p>{p.after}</p></Reveal>
            </div>
            <div className="built">
              <Reveal>
                <p className="label">What I built</p>
                <dl>{p.built.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
              </Reveal>
              <Reveal delay={0.08}>
                {p.role && <><p className="label">My role</p><p className="case-role">{p.role}</p></>}
                <p className="label">Tools</p>
                <ul>{p.tools.map((t) => <li key={t}>{t}</li>)}</ul>
              </Reveal>
            </div>
            <div className="case-cta">
              <Link className="btn btn--red" href="/#contact">Start a project like this <span className="ar">→</span></Link>
              <a className="link" href={p.url} target="_blank" rel="noopener noreferrer">{p.urlLabel} ↗</a>
              {p.url2 && <a className="link" href={p.url2} target="_blank" rel="noopener noreferrer">{p.url2Label} ↗</a>}
            </div>
          </div>
        </section>

        <Link className="next-case" href={`/work/${next.slug}`} style={{ ["--c" as string]: next.color }}>
          <div className="wrap" style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) auto", alignItems: "center", gap: 20, width: "100%" }}>
            <div><small>Next case study</small><b>{next.name}</b></div>
            <span aria-hidden="true">→</span>
          </div>
        </Link>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              breadcrumbLd([["Home", "/"], ["Work", "/#work"], [p.name, `/work/${p.slug}`]]),
              {
                "@context": "https://schema.org",
                "@type": "CreativeWork",
                name: `${p.name} case study`,
                headline: p.lead,
                description: `${p.lead} ${p.after}`,
                about: p.kind,
                locationCreated: p.place,
                author: { "@type": "Person", "@id": `${site.url}/#sharjeel`, name: "Sharjeel Saleem", url: site.url },
                url: `${site.url}/work/${p.slug}`,
              },
            ]),
          }}
        />
      </main>
      <Footer />
    </>
  );
}
