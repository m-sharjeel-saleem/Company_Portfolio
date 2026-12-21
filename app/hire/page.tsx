import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Roles from "@/components/Roles";
import Contact from "@/components/Contact";
import Reveal from "@/components/Reveal";
import { Footer, SectionHead } from "@/components/Sections";
import { needs, roles, site, whatsappLink } from "@/lib/content";

export const metadata: Metadata = {
  title: "Hire a Forward Deployed AI Engineer",
  description:
    "Hire Sharjeel Saleem as a forward deployed AI engineer, AI engineer, Claude automation engineer, automation engineer, voice AI engineer, full-stack developer or growth and tracking engineer. Contract or fixed-scope, remote.",
  alternates: { canonical: "/hire" },
};

export default function HirePage() {
  return (
    <>
      <Header home={false} page="hire" />
      <main id="main">
        <section className="sec sec--page" id="roles">
          <div className="wrap">
            <nav className="crumbs crumbs--dark" aria-label="Breadcrumb"><Link href="/">← Home</Link><span>/</span><span>Hire me</span></nav>
            <SectionHead no="—" name="Hire me as" title="One engineer. Seven ways to hire me." text="Embed me in your team as a forward deployed engineer, or pick the single role you need. Same person, same rules: you own the work, and a person approves anything that matters." />
            <Reveal><Roles roles={roles} /></Reveal>
          </div>
        </section>
        <Contact needs={needs} linkedin={site.linkedin} booking={site.booking || undefined} email={site.email || undefined} whatsapp={whatsappLink() || undefined} />
      </main>
      <Footer />
    </>
  );
}
