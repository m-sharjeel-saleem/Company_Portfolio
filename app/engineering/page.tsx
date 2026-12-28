import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import { Footer } from "@/components/Sections";
import Explorer from "@/components/engineering/Explorer";
import EngContact from "@/components/engineering/EngContact";
import { cases, certifications, eng, experience, experiments, groups, skills, wa } from "@/lib/engineering";
import { site } from "@/lib/content";
import { breadcrumbLd, og } from "@/lib/seo";

const description = "Engineering work by a forward deployed AI engineer: multi-agent systems, automation, document AI and native Android, iOS and web apps.";

export const metadata: Metadata = {
  title: "Engineering Work: AI Agents, Automation and Apps",
  description,
  alternates: { canonical: "/engineering" },
  openGraph: og("/engineering", "Engineering work · Sharjeel Saleem", description, "website", true),
};

const asks: Record<string, string> = Object.fromEntries(
  cases
    .filter((c) => c.status.tone === "private" || c.status.tone === "request")
    .map((c) => [c.slug, wa(`Hi Sharjeel, I'd like a walkthrough of ${c.name}.`)]),
);

const expGroups = Array.from(new Set(experiments.map((x) => x.group)));

export default function EngineeringPage() {
  const ld = [
    breadcrumbLd([["Home", "/"], ["Engineering", "/engineering"]]),
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      name: "Engineering work",
      url: `${site.url}/engineering`,
      description,
      mainEntity: {
        "@type": "Person",
        "@id": `${site.url}/#sharjeel`,
        name: "Sharjeel Saleem",
        alternateName: "Muhammad Sharjeel Saleem",
        jobTitle: "Forward Deployed AI Engineer",
        url: site.url,
        image: `${site.url}/sharjeel.jpg`,
        email: `mailto:${eng.email}`,
        address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "Foundation University Islamabad" },
        hasCredential: { "@type": "EducationalOccupationalCredential", name: "Claude Certified Architect, Foundations", recognizedBy: { "@type": "Organization", name: "Anthropic" }, url: eng.credly },
        knowsAbout: ["Multi-agent systems", "AI automation", "Retrieval-augmented generation", "Claude API", "LangGraph", "Model Context Protocol", "Computer vision", "SwiftUI", "Kotlin", "Next.js", "FastAPI"],
        sameAs: [eng.linkedin, eng.github, eng.credly],
      },
      hasPart: cases.map((c) => ({ "@type": "SoftwareSourceCode", name: c.name, description: c.short, url: `${site.url}/engineering/${c.slug}` })),
    },
  ];
  return (
    <>
      <Header home={false} />
      <main id="main" className="e-root">
        <section className="e-intro" aria-labelledby="intro-h">
          <div className="wrap">
            <nav className="e-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>Engineering</span></nav>
            <h1 id="intro-h">I build AI that checks its own work.</h1>
            <div className="e-intro__row">
              <p className="e-intro__lead">
                This is the engineering behind my forward deployed work: multi-agent systems, automation and document AI, and the iOS, Android and web apps around them. Each project is opened up so you can see how it works and why it’s built that way.
              </p>
              <div className="intro__side">
                <p className="e-intro__cert">
                  Claude Certified Architect – Foundations, issued by Anthropic.{" "}
                  <a className="link" href={eng.credly} target="_blank" rel="noopener noreferrer">Verify on Credly</a>
                </p>
                <div className="e-intro__btns">
                  <a className="btn" href="#projects">Explore the work</a>
                  <a className="btn btn--ghost" href={eng.cv} download>Download CV</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="e-work" id="projects" aria-labelledby="work-h">
          <div className="wrap">
            <div className="e-work__h">
              <h2 id="work-h">Selected work</h2>
              <p>Pick a project to see what it does, how it’s built and why. Most demos ran on free hosting that has since been paused, so each one is written up in full, with code links where the repo is public.</p>
            </div>
            <Explorer cases={cases} groups={groups.map(({ id, name, line }) => ({ id, name, line }))} wa={asks} />
            <nav className="e-caselinks" aria-label="All case studies">
              <h3>Go straight to a case study</h3>
              <ul>
                {cases.map((c) => (
                  <li key={c.slug}><Link href={`/engineering/${c.slug}`}>{c.name}</Link></li>
                ))}
              </ul>
            </nav>
          </div>
        </section>

        <section className="e-sec" id="more" aria-labelledby="more-h">
          <div className="wrap">
            <div className="e-sh">
              <h2 id="more-h">More builds</h2>
              <p>Smaller projects, each built to learn one thing well.</p>
            </div>
            <div className="e-more">
              {expGroups.map((g) => (
                <div className="e-more__g" key={g}>
                  <h3>{g}</h3>
                  <ul>
                    {experiments.filter((x) => x.group === g).map((x) => (
                      <li key={x.name}>
                        <div className="e-more__main">
                          <b>{x.name}</b>
                          <p>{x.what}</p>
                        </div>
                        <p className="e-more__stack">{x.stack}</p>
                        {x.href ? (
                          <a className="e-more__link" href={x.href} target="_blank" rel="noopener noreferrer" aria-label={`${x.name} code on GitHub`}>Code</a>
                        ) : (
                          <span className="e-more__none">Private</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="e-sec e-sec--wash" id="experience" aria-labelledby="xp-h">
          <div className="wrap e-xp">
            <div className="e-sh e-sh--side">
              <h2 id="xp-h">Experience</h2>
              <p>Alongside this, I run automation projects for businesses in Australia and the Netherlands. Those are on the <Link className="link" href="/#work">home page</Link>.</p>
            </div>
            <ol className="xp__list">
              {experience.map((x) => (
                <li key={x.org} className="e-xp__item">
                  <p className="e-xp__when">{x.when}</p>
                  <div>
                    <h3>{x.role}</h3>
                    <p className="e-xp__org">{x.href ? <a href={x.href} target="_blank" rel="noopener noreferrer">{x.org}</a> : x.org}<span>{x.where}</span></p>
                    <ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="e-sec" id="toolbox" aria-labelledby="sk-h">
          <div className="wrap e-xp">
            <div className="e-sh e-sh--side">
              <h2 id="sk-h">Toolbox</h2>
              <p>What I reach for, grouped by the job it does.</p>
            </div>
            <dl className="e-tools">
              {skills.map(([g, list]) => (
                <div key={g}>
                  <dt>{g}</dt>
                  <dd>{list.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="e-sec e-sec--wash" id="education" aria-labelledby="edu-h">
          <div className="wrap e-xp">
            <div className="e-sh e-sh--side">
              <h2 id="edu-h">Education</h2>
              <p>BS Software Engineering, Foundation University Islamabad, 2021–2025. CGPA 3.41, with machine learning, software architecture and databases as my focus.</p>
            </div>
            <div className="e-certs">
              <h3>Certifications</h3>
              <ul>
                {certifications.map((c) => (
                  <li key={c.name} className={c.featured ? "is-featured" : undefined}>
                    <b>{c.href ? <a href={c.href} target="_blank" rel="noopener noreferrer">{c.name}</a> : c.name}</b>
                    <span>{c.by}, {c.when}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <EngContact />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </main>
      <Footer />
    </>
  );
}
