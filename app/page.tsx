import Header from "@/components/Header";
import Roles from "@/components/Roles";
import Services from "@/components/Services";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Reveal from "@/components/Reveal";
import { faqGroups, needs, projects, roles, services, site } from "@/lib/content";

const proof = Object.fromEntries(projects.map((p) => [p.slug, { slug: p.slug, name: p.name, meta: `${p.place.split(",")[0]} · ${p.kind}` }]));
import { About, CertBand, Engage, Fit, Footer, Hero, Impact, Logos, Process, RiskFree, SectionHead, WorkWall, Words } from "@/components/Sections";
import Image from "next/image";

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqGroups.flatMap((g) => g.items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } }))),
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Logos />
        <Impact />

        <section className="sec" id="roles">
          <div className="wrap">
            <SectionHead no="00" name="Hire me as" title="One engineer. Seven ways to hire me." text="Embed me in your team as a forward deployed engineer, or pick the single role you need." />
            <Reveal><Roles roles={roles} /></Reveal>
          </div>
        </section>

        <section className="sec" id="services" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <SectionHead no="01" name="Services" title="AI automation first. Everything around it too." text="AI agents and automation are the core. Dashboards, websites and apps are how they reach your team and your customers." />
            <Reveal><Services services={services} proof={proof} /></Reveal>
          </div>
        </section>

        <CertBand />
        <WorkWall />
        <About />
        <Words />
        <Engage />
        <RiskFree />
        <Process />
        <Fit />

        <section className="sec" id="faq" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <SectionHead no="07" name="FAQ" title="The questions owners ask before they hire me." text="Straight answers on cost, risk, data and how we’d work together." />
            <div className="faq">
              <aside className="faq__aside">
                <div className="ask">
                  <span className="ask__pic"><Image src="/sharjeel.jpg" alt="" fill sizes="72px" style={{ objectFit: "cover", objectPosition: "50% 18%" }} /></span>
                  <p className="ask__t">Still have a question?</p>
                  <p>Ask me directly. I read and answer every message myself.</p>
                  <a className="btn" href="#contact">Ask me <span className="ar">→</span></a>
                  <a className="link" href={site.linkedin} target="_blank" rel="noopener noreferrer">Or message me on LinkedIn ↗</a>
                </div>
              </aside>
              <Faq groups={faqGroups} />
              <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
            </div>
          </div>
        </section>

        <Contact needs={needs} linkedin={site.linkedin} booking={site.booking || undefined} email={site.email || undefined} />
      </main>
      <Footer />
    </>
  );
}
