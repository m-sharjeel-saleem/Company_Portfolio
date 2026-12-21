import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import Reveal from "@/components/Reveal";
import { Footer, SectionHead } from "@/components/Sections";
import { faqGroups, needs, pricing, projects, site, whatsappLink } from "@/lib/content";

export const metadata: Metadata = {
  title: "AI Automation for Australian Businesses",
  description:
    "AI agents and business automation for Australian small and mid-size businesses. ServiceM8, Xero, Microsoft 365 and Google Workspace joined up, built in your own accounts, fixed price, with work for clients in Melbourne, Brisbane and Canberra.",
  alternates: { canonical: "/ai-automation-australia" },
  openGraph: { title: "AI Automation for Australian Businesses · Sharjeel Saleem", url: "/ai-automation-australia" },
};

const jobs: [string, string][] = [
  ["Enquiries and quotes", "New enquiries read and sorted, checked against your calendar, and a draft quote sent to you to approve from your phone."],
  ["Job and accounting data", "ServiceM8 and Xero pulled into one dashboard every hour, read-only, so nobody copies jobs into a spreadsheet on Friday."],
  ["Documents and inboxes", "Letters, forms and emails in a shared Microsoft 365 or Google Workspace inbox read by AI, filed, and turned into tasks."],
  ["Deadlines and follow-ups", "Dates tracked across clients and cases, with reminders before anything is missed."],
  ["Leads and tracking", "Calls, forms and ads tracked, so you can see which pages and campaigns bring in work."],
  ["Reports", "The figures you check every week, refreshed for you and checked against the source."],
];

const tools = ["ServiceM8", "Xero", "Microsoft 365", "Google Workspace", "Google Ads", "GA4", "Looker Studio", "n8n", "Make", "Claude"];

const auFaq = ["How do you price a project?", "How does working with someone in Pakistan work day to day?", "Is our data safe? Where does it go?", "Do we have to change the software we already use?", "What happens if you’re unavailable, or we stop working together?", "Will this replace my staff?"];

export default function AustraliaPage() {
  const au = projects.filter((p) => p.place.includes("Australia"));
  const items = faqGroups.flatMap((g) => g.items).filter(([q]) => auFaq.includes(q));
  const ld = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI automation for Australian businesses",
    serviceType: "AI automation and AI agent development",
    areaServed: { "@type": "Country", name: "Australia" },
    provider: { "@type": "ProfessionalService", name: site.name, url: site.url },
    url: `${site.url}/ai-automation-australia`,
  };

  return (
    <>
      <Header home={false} />
      <main id="main">
        <section className="sec sec--page">
          <div className="wrap">
            <nav className="crumbs crumbs--dark" aria-label="Breadcrumb"><Link href="/">← Home</Link><span>/</span><span>AI automation in Australia</span></nav>
            <div className="au-hero">
              <h1>AI automation for Australian businesses, built in your own accounts.</h1>
              <p className="au-hero__lead">I’m a forward deployed AI engineer working remotely with owners in Melbourne, Brisbane and Canberra. I find the admin that eats your week and replace it with AI agents and automations that run inside the tools you already pay for. You own everything, and a person approves anything that matters.</p>
              <div className="au-hero__cta">
                <a className="btn btn--acc" href="#contact">Book a free automation audit <span className="ar">→</span></a>
                {whatsappLink() && <a className="btn btn--ghost" href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp me <span className="ar">↗</span></a>}
              </div>
            </div>
          </div>
        </section>

        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <SectionHead no="01" name="What gets automated" title="The jobs Australian owners ask me about most." />
            <div className="au-jobs">
              {jobs.map(([t, d], i) => (
                <Reveal key={t} delay={i * 0.04}><b>{t}</b><p>{d}</p></Reveal>
              ))}
            </div>
            <Reveal className="au-tools">
              <p className="label">Tools I connect</p>
              <div className="chips-row">{tools.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
            </Reveal>
          </div>
        </section>

        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <SectionHead no="02" name="Australian work" title="Built for businesses in Australia." text="Each one is live and in use. Open a case study to see what was built and what changed." />
            <div className="au-work">
              {au.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.05}>
                  <Link href={`/work/${p.slug}`}>
                    <small>{p.place.split(",")[0]} · {p.kind}</small>
                    <b>{p.name}</b>
                    <span>{p.lead}</span>
                    <i aria-hidden="true">→</i>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <SectionHead no="03" name="Pricing" title="Fixed prices, agreed in writing." text="No hourly billing. You see each milestone working in your own accounts before you pay for it." />
            <Reveal className="pricing">
              {pricing.map(([t, d]) => (
                <div key={t}><b>{t}</b><p>{d}</p></div>
              ))}
            </Reveal>
          </div>
        </section>

        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <SectionHead no="04" name="FAQ" title="What Australian owners ask before they hire me." />
            <Faq groups={[{ group: "Working with me from Australia", items }]} />
          </div>
        </section>

        <Contact needs={needs} linkedin={site.linkedin} booking={site.booking || undefined} email={site.email || undefined} whatsapp={whatsappLink() || undefined} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </main>
      <Footer />
    </>
  );
}
