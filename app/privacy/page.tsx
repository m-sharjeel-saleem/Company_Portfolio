import type { Metadata } from "next";
import { og } from "@/lib/seo";
import Header from "@/components/Header";
import { Footer } from "@/components/Sections";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How this site handles your details: what is collected when you send a brief or message me, why, where it is stored and your rights.",
  alternates: { canonical: "/privacy" },
  openGraph: og("/privacy", "Privacy · Sharjeel Saleem", "How this site handles your details."),
};

const updated = "21 December 2026";

export default function Privacy() {
  return (
    <>
      <Header home={false} />
      <main id="main" className="wrap">
        <article className="legal">
          <p className="eyebrow">Last updated {updated}</p>
          <h1>Privacy</h1>
          <p>This is the website of Sharjeel Saleem, an independent software and automation engineer based in Islamabad, Pakistan. This page explains what happens to your details when you use it.</p>

          <h2>What I collect</h2>
          <ul>
            <li><b>When you send a brief:</b> your name, email address, business name (if you give it), what you need, and your message.</li>
            <li><b>When you message me on WhatsApp:</b> your phone number, name and what you send. WhatsApp is run by Meta under its own privacy policy.</li>
            <li><b>When you visit:</b> the hosting provider keeps standard technical logs, such as IP address and browser type, to run and protect the site.</li>
            <li><b>Analytics:</b> only if you accept them in the cookie notice. If you decline, no analytics cookies are set.</li>
          </ul>

          <h2>Why I use it</h2>
          <p>Only to reply to you about your enquiry and, if we work together, to run the project. I don’t sell your details, add you to a mailing list or share them with anyone for marketing.</p>

          <h2>Where it’s stored</h2>
          <p>Briefs are delivered to my email inbox through an email delivery service. The site is hosted with a cloud provider. These services may process data outside your country, including in the United States. I keep enquiries for up to two years, or longer only if we go on to work together.</p>

          <h2>Your rights</h2>
          <p>You can ask to see, correct or delete the details I hold about you at any time. If you’re in the EU or UK, you also have the rights set out in the GDPR, including the right to complain to your local data protection authority. If you’re in Australia, you can contact the Office of the Australian Information Commissioner.</p>

          <h2>Client work</h2>
          <p>Client names, logos and screenshots on this site belong to their owners and are shown as examples of my work. Private systems are shown only as sign-in screens or diagrams, never with client data.</p>

          <h2>Contact</h2>
          <p>For any privacy question, message me on <a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>{site.email ? <> or email <a href={`mailto:${site.email}`}>{site.email}</a></> : null}.</p>
        </article>
      </main>
      <Footer />
    </>
  );
}
