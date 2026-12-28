import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import Reveal from "@/components/Reveal";
import { Footer, SectionHead } from "@/components/Sections";
import { europeFaq, faqGroups, needs, projects, site, whatsappLink } from "@/lib/content";
import { breadcrumbLd, og } from "@/lib/seo";

const description = "AI agents, automation and Android apps for European businesses, with live work for Dutch sports clubs, full-day time overlap and GDPR in mind.";

export const metadata: Metadata = {
  title: "AI Automation and Apps for European Businesses",
  description,
  alternates: { canonical: "/ai-automation-europe" },
  openGraph: og("/ai-automation-europe", "AI Automation and Apps for European Businesses · Sharjeel Saleem", description),
};

const jobs: [string, string][] = [
  ["Apps for members and customers", "Native Android apps with chat, schedules, video and notifications, like the ones Dutch hockey clubs and tennis teachers use today."],
  ["Assistants in your languages", "An assistant that answers from your own documents, in the languages your customers write in, and shows where each answer came from."],
  ["Documents and shared inboxes", "Emails, forms and PDFs in a shared Microsoft 365 or Google Workspace inbox read, sorted and filed, with odd ones held for a person."],
  ["An extra engineer in your team", "I join your development team as a contractor, in your repositories and stand-ups, for AI, Android or full-stack work."],
];

const gdpr: [string, string][] = [
  ["Only what the job needs", "Least access, read-only where possible, and test data while I build."],
  ["EU regions where needed", "Your database and files can stay in an EU region, in your own accounts."],
  ["In writing first", "I can sign your data processing agreement and an NDA before you share anything."],
  ["Clear about AI", "You know which AI service reads what, and where, before any personal data is used."],
];

const shared = ["How do you price a project?", "What happens when the AI gets something wrong?"];

export default function EuropePage() {
  const nl = projects.filter((p) => p.place.includes("Netherlands"));
  const items = [...europeFaq, ...faqGroups.flatMap((g) => g.items).filter(([q]) => shared.includes(q))];
  const ld = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI automation and app development for European businesses",
    serviceType: "AI automation, AI agents and Android app development",
    areaServed: ["Netherlands", "Belgium", "Germany", "Ireland", "United Kingdom"].map((name) => ({ "@type": "Country", name })),
    provider: { "@id": `${site.url}/#business` },
    url: `${site.url}/ai-automation-europe`,
  };

  return (
    <>
      <Header home={false} />
      <main id="main">
        <section className="sec sec--page">
          <div className="wrap">
            <nav className="crumbs crumbs--dark" aria-label="Breadcrumb"><Link href="/">← Home</Link><span>/</span><span>AI automation in Europe</span></nav>
            <div className="au-hero">
              <h1>AI automation and apps for European businesses.</h1>
              <p className="au-hero__lead">I was the main Android developer on four live apps for Dutch sports clubs and coaches. I also build AI agents and automations that take over repeated admin. I work your hours, in your own accounts, and you own everything I build.</p>
              <div className="au-hero__cta">
                <a className="btn btn--acc" href="#contact">Book a free automation audit <span className="ar">→</span></a>
                <Link className="btn btn--ghost" href="/hire">Hiring for a role?</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <SectionHead no="01" name="Dutch work" title="Apps people in the Netherlands use." text="Built with the team at Sideline, a software studio from The Hague." />
            <div className="au-work">
              {nl.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.05}>
                  <Link href={`/work/${p.slug}`}>
                    <small>{p.kind}</small>
                    <b>{p.name}</b>
                    <span>{p.lead}</span>
                    <i aria-hidden="true">→</i>
                  </Link>
                </Reveal>
              ))}
              <Reveal delay={0.15}>
                <a href="https://play.google.com/store/apps/details?id=nl.trainingsmanager.app" target="_blank" rel="noopener noreferrer">
                  <small>Schedule app for trainers, Android</small>
                  <b>Trainingsmanager</b>
                  <span>Trainers see their planning and record who turned up.</span>
                  <i aria-hidden="true">↗</i>
                </a>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <SectionHead no="02" name="What I build" title="Four ways I can help." />
            <div className="au-jobs au-jobs--two">
              {jobs.map(([t, d], i) => <Reveal key={t} delay={i * 0.04}><b>{t}</b><p>{d}</p></Reveal>)}
            </div>
          </div>
        </section>

        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <SectionHead no="03" name="Your data" title="Built with GDPR in mind." />
            <div className="au-jobs au-jobs--two">
              {gdpr.map(([t, d], i) => <Reveal key={t} delay={i * 0.04}><b>{t}</b><p>{d}</p></Reveal>)}
            </div>
          </div>
        </section>

        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <SectionHead no="04" name="FAQ" title="What European clients ask first." />
            <Faq groups={[{ group: "Working with me from Europe", items }]} />
          </div>
        </section>

        <Contact needs={needs} linkedin={site.linkedin} booking={site.booking || undefined} email={site.email || undefined} whatsapp={whatsappLink() || undefined} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd([["Home", "/"], ["AI automation in Europe", "/ai-automation-europe"]])) }} />
      </main>
      <Footer />
    </>
  );
}
