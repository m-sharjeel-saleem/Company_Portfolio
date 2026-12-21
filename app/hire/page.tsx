import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Roles from "@/components/Roles";
import Contact from "@/components/Contact";
import { Footer, SectionHead } from "@/components/Sections";
import { needs, roles, site, whatsappLink } from "@/lib/content";
import { breadcrumbLd, og } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Hire a Forward Deployed AI Engineer",
  description: "Hire a forward deployed AI engineer, AI engineer, automation engineer, voice AI engineer or full-stack developer. Remote, by contract or fixed scope.",
  alternates: { canonical: "/hire" },
  openGraph: og("/hire", "Hire a Forward Deployed AI Engineer · Sharjeel Saleem", "Seven ways to hire one engineer: forward deployed, AI, automation, voice AI, full-stack and tracking."),
};

export default function HirePage() {
  return (
    <>
      <Header home={false} page="hire" />
      <main id="main">
        <section className="sec sec--page" id="roles">
          <div className="wrap">
            <nav className="crumbs crumbs--dark" aria-label="Breadcrumb"><Link href="/">← Home</Link><span>/</span><span>Hire me</span></nav>
            <SectionHead as="h1" still no="—" name="Hire me as" title="One engineer. Seven ways to hire me." text="Embed me in your team as a forward deployed engineer, or pick the single role you need. Same person, same rules: you own the work, and a person approves anything that matters." />
            <Roles roles={roles} />
          </div>
        </section>
        <Contact needs={needs} linkedin={site.linkedin} booking={site.booking || undefined} email={site.email || undefined} whatsapp={whatsappLink() || undefined} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd([["Home", "/"], ["Hire me", "/hire"]])) }} />
      </main>
      <Footer />
    </>
  );
}
