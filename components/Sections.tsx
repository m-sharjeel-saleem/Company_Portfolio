import Image from "next/image";
import Link from "next/link";
import { engagements, impact, projects, promises, site, steps, type Project, whatsappLink, words } from "@/lib/content";
import Reveal from "./Reveal";
import HeroTitle from "./HeroTitle";
import CountUp from "./CountUp";
import Clock from "./Clock";
import Pipeline from "./Pipeline";

export function SectionHead({ no, name, title, text, as: H = "h2", still = false }: { no: string; name: string; title: string; text?: string; as?: "h1" | "h2"; still?: boolean }) {
  // `still` renders without the scroll fade, for headings at the top of a page that must show at once.
  const R = still ? ({ className, children }: { className: string; delay?: number; children: React.ReactNode }) => <div className={className}>{children}</div> : Reveal;
  return (
    <div className={`sh${text ? "" : " sh--solo"}`}>
      <R className="sh__k"><span className="no">{no}</span><span className="nm">{name}</span></R>
      <R delay={0.06} className="sh__h"><H>{title}</H></R>
      {text && <R delay={0.12} className="sh__p"><p>{text}</p></R>}
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="tags">
          <span className="tag"><b>Forward Deployed AI Engineer</b></span>
          <span className="tag"><b>Claude Certified Architect</b> · Anthropic</span>
          <span className="tag tag--ok"><i className="dot" />Taking new projects</span>
        </div>
        <HeroTitle />
        <div className="hero__row">
          <div className="hero__lead">
            <p>I work inside your business like one of your team, find the work that eats your week, and <b>ship AI agents and automations that do it</b>, in your own systems.</p>
            <Reveal className="hero__btns" delay={0.5}>
              <a className="btn btn--acc" href="#contact">Book a free automation audit <span className="ar">→</span></a>
              <a className="btn btn--ghost" href="#work">See the work</a>
            </Reveal>
            <Reveal className="me" delay={0.6}>
              <p><b>Sharjeel Saleem</b>You talk to the person who builds it.</p>
            </Reveal>
          </div>
          <Reveal className="hero__vis" delay={0.3}>
            <Pipeline />
          </Reveal>
        </div>
        <div className="facts">
          <Reveal><CountUp value={9} /><span>live projects for real businesses</span></Reveal>
          <Reveal delay={0.06}><CountUp value={6} /><span>countries: {site.countries.join(", ").replace(/, ([^,]*)$/, " and $1")}</span></Reveal>
          <Reveal delay={0.12} className="is-red"><b>Claude</b><span>Certified Architect – Foundations, issued by Anthropic. <a className="link" href={site.credly} target="_blank" rel="noopener noreferrer">Verify</a></span></Reveal>
          <Reveal delay={0.18}><CountUp value={100} suffix="%" /><span>yours: code, accounts, data and design assets in your name</span></Reveal>
        </div>
        <ul className="assure">
          <li><b>Hours that overlap</b>All day in Europe, afternoons in Australia</li>
          <li><b>Data stays local</b>EU or Australian regions where needed</li>
          <li><b>Written scope</b>Agreed before work starts</li>
          <li><b>Weekly updates</b>In writing, every week</li>
          <li><b>No lock-in</b>Handover with guides</li>
        </ul>
      </div>
    </section>
  );
}

const LOGOS: ({ src: string; h: number; alt: string; w: number; ih: number } | { word: "roar" | "side" })[] = [
  { src: "/logos/logo-zapit.png", h: 30, alt: "Zap It Pest Control", w: 338, ih: 120 },
  { src: "/logos/logo-climate.png", h: 34, alt: "Climate Master", w: 315, ih: 120 },
  { word: "roar" },
  { src: "/logos/logo-yale.png", h: 34, alt: "Yale Migration", w: 683, ih: 120 },
  { src: "/logos/logo-hilltop.png", h: 42, alt: "Hilltop Caring", w: 138, ih: 120 },
  { src: "/logos/logo-creatorflow.png", h: 22, alt: "CreatorFlow", w: 843, ih: 120 },
  { word: "side" },
  { src: "/logos/logo-huzon.png", h: 30, alt: "Huzon", w: 403, ih: 120 },
  { src: "/logos/logo-lulu.png", h: 40, alt: "Lulu", w: 77, ih: 120 },
  { src: "/logos/logo-tennis.png", h: 38, alt: "House of Tennis", w: 220, ih: 120 },
];

function LogoTrack({ hidden }: { hidden?: boolean }) {
  return (
    <div className="mq__track" aria-hidden={hidden || undefined}>
      {LOGOS.map((l, i) =>
        "word" in l ? (
          l.word === "roar" ? <span key={i} className="wm wm--roar">ROAR<i>GLOBAL</i></span> : <span key={i} className="wm wm--side">SIDELINE</span>
        ) : (
          <Image key={i} src={l.src} alt={hidden ? "" : l.alt} width={Math.round((l.w / l.ih) * l.h)} height={l.h} style={{ height: l.h, width: "auto" }} sizes={`${Math.round((l.w / l.ih) * l.h * 2)}px`} />
        ),
      )}
    </div>
  );
}

export function Logos() {
  return (
    <div className="logos" aria-label="Clients and teams I work with">
      <div className="wrap logos__in">
        <p className="logos__lab eyebrow">Trusted by businesses and teams in Australia, the Netherlands and Pakistan</p>
        <div className="mq"><LogoTrack /><LogoTrack hidden /></div>
      </div>
    </div>
  );
}

export function Impact() {
  return (
    <section className="impact" aria-label="The businesses behind the work">
      <div className="wrap">
        <Reveal><p className="eyebrow">The businesses I build for</p></Reveal>
        <div className="impact__grid">
          {impact.map((m, i) => (
            <Reveal key={m.who} delay={i * 0.08}>
              <CountUp value={m.value} suffix={m.suffix} />
              <p>{m.label} <strong>{m.who}</strong>{m.tail}</p>
            </Reveal>
          ))}
        </div>
        <p className="impact__src">HockeyFood and CreatorFlow figures come from their own website or store listing. The others are from my projects.</p>
      </div>
    </section>
  );
}

export function CertBand() {
  return (
    <section className="cert" aria-label="Claude certification">
      <span className="cert__ring" aria-hidden="true" />
      <div className="wrap">
        <Reveal className="cert__l">
          <span className="cert__badge">Foundations · issued by Anthropic</span>
          <h2>Claude Certified<br /><span>Architect.</span></h2>
        </Reveal>
        <Reveal className="cert__r" delay={0.1}>
          <p>Anthropic makes Claude, one of the most capable AI models in business use. Their architect certification covers how to design AI systems properly: tool use, agents, guardrails, testing on real examples and keeping a person in the loop.</p>
          <p>That’s how every AI system I build works. The AI reads and sorts, rules double-check it, and a person approves anything that matters.</p>
          <a className="btn btn--red" href={site.credly} target="_blank" rel="noopener noreferrer">Verify the certificate on Credly ↗</a>
        </Reveal>
      </div>
    </section>
  );
}

function PolaroidMedia({ p }: { p: Project }) {
  const m = p.media;
  if (m.type === "web") return <Image src={m.shots[0].src} alt="" fill sizes="(max-width: 520px) 90vw, (max-width: 1000px) 45vw, 280px" />;
  if (m.type === "app")
    return (
      <div className="pol__apps">
        {m.pair.map((n) => <span key={n}><Image src={m.screens[n]} alt="" fill sizes="120px" /></span>)}
      </div>
    );
  return (
    <div className="pol__flow">
      {m.steps.map(([s], i) => <div key={s}><i>{i + 1}</i>{s}</div>)}
    </div>
  );
}

export function WorkWall() {
  const [feat, ...rest] = projects;
  return (
    <section className="sec wall" id="work">
      <div className="wrap">
        <SectionHead no="02" name="Work" title="Real jobs for real businesses." text="Open any of them for the before and after, the screens, and exactly what I built." />
        <Reveal>
          <Link className="feat" href={`/work/${feat.slug}`}>
            <div className="pin">
              <i className="pin__tape" />
              <Image src="/work/zapit.webp" alt="Zap It Pest Control website" width={1600} height={1000} sizes="(max-width: 900px) 92vw, 760px" style={{ width: "100%", height: "auto" }} />
            </div>
            <div>
              <span className="feat__lab">One job, up close</span>
              <h3>{feat.name}</h3>
              <p>Melbourne. They were paying for ads and couldn’t tell which ones brought in calls. Now they can.</p>
              <div className="ann">
                {["rebuilt the site, 133 pages", "moved 350+ old links so Google kept the rankings", "every call and form tracked to its source", "one report the owner actually reads"].map((t, i) => (
                  <div key={t}><i>{i + 1}</i><span className="hand">{t}</span></div>
                ))}
              </div>
              <span className="btn btn--ghost" style={{ marginTop: 24 }}>Read the full case study <span className="ar">→</span></span>
            </div>
          </Link>
        </Reveal>
        <div className="pols">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 4) * 0.06}>
              <Link className="pol" href={`/work/${p.slug}`}>
                <div className="pol__im" style={{ ["--c" as string]: p.color }}><PolaroidMedia p={p} /></div>
                <b>{p.name}</b>
                <small>{p.place.split(",")[0]} · {p.kind}</small>
                <span className="hand">{p.note}</span>
                <span className="sr-only">, read the case study</span>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="wall__note">
          <p style={{ maxWidth: "62ch" }}>Private systems, like dashboards and care records, show only what is safe to show. I’m happy to walk you through any of them on a call. Based in Australia? See <Link className="link" href="/ai-automation-australia">AI automation for Australian businesses</Link>. In Europe? See <Link className="link" href="/ai-automation-europe">AI automation and apps for European businesses</Link>.</p>
          <a className="btn btn--acc" href="#contact">Book a free automation audit <span className="ar">→</span></a>
        </div>
      </div>
    </section>
  );
}

export function Words() {
  return (
    <section className="words" aria-labelledby="words-t">
      <div className="wrap">
        <Reveal className="words__h">
          <p className="words__k">From people I’ve worked with</p>
          <h2 id="words-t">In their words.</h2>
        </Reveal>
        <div className="words__g">
          {words.map((w, i) => (
            <Reveal key={w.name} delay={i * 0.08} className="words__c">
              <blockquote><p>{w.quote}</p></blockquote>
              <p className="words__by"><b>{w.name}</b><span>{w.role} · LinkedIn recommendation</span></p>
            </Reveal>
          ))}
        </div>
        <a className="link words__more" href={site.linkedin} target="_blank" rel="noopener noreferrer">Read the full recommendations on LinkedIn ↗</a>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="sec" id="about">
      <div className="wrap">
        <SectionHead no="03" name="About" title="One person, start to finish." />
        <div className="about">
          <Reveal className="about__ph">
            <div className="photo">
              <div className="photo__img"><Image src="/sharjeel.jpg" alt="Sharjeel Saleem" fill sizes="(max-width: 860px) 280px, 380px" style={{ objectFit: "cover" }} /></div>
              <span className="hand"><span>Sharjeel Saleem</span><span>Islamabad · UTC+5</span></span>
            </div>
          </Reveal>
          <div className="about__tx">
            <Reveal><h3>I’m a forward deployed AI engineer based in Islamabad.</h3></Reveal>
            <Reveal delay={0.05}><p>Forward deployed means I don’t design from a distance. I join your team for the length of the job, sit in on how the work is really done, and build inside the tools you already use. The person on your first call is the person who writes the code and hands it over. No account managers, no juniors you never meet.</p></Reveal>
            <Reveal delay={0.1}><p>Most of my clients have been running for years and have a few jobs that eat their week: copying data between systems, chasing paperwork, building reports by hand. I find those jobs, build something that does them properly, and make sure your team can run it without me.</p></Reveal>
            <Reveal className="teams">
              <p className="label">Teams I’ve worked with</p>
              <div className="teams__g">
                <a href="https://www.roar.global/" target="_blank" rel="noopener noreferrer">
                  <span className="wm wm--roar">ROAR<i>GLOBAL</i></span>
                  <p>A marketing and AI group across Australia and Asia-Pacific. I’ve built automation, dashboards and platform work for its companies and their Australian clients, including CreatorFlow.</p>
                  <em>roar.global ↗</em>
                </a>
                <a href="https://sidelineagency.nl/" target="_blank" rel="noopener noreferrer">
                  <span className="wm wm--side">SIDELINE</span>
                  <p>A software studio in The Hague and Islamabad. I was the main Android developer on their apps for Dutch sports clubs and coaches, and worked on web products too.</p>
                  <em>sidelineagency.nl ↗</em>
                </a>
              </div>
            </Reveal>
            <Reveal className="cred">
              <div><p className="label">Where my clients are</p><p>Australia, the Netherlands, Singapore, Sri Lanka, the UAE and Pakistan.</p></div>
              <div><p className="label">Hours</p><p>My mornings are Australian afternoons, my day covers Europe, and my evenings suit US East Coast mornings.</p></div>
            </Reveal>
            <Reveal className="side-projects">
              <p className="label">Things I’ve built in my own time</p>
              <ul>
                {([["CASARA", "casara"], ["CodeAtlas", "codeatlas"], ["BaatCheet", "baatcheet"], ["DocuChat AI", "docuchat"], ["AI Research Analyst", "ai-research-analyst"], ["FitCore", "fitcore"], ["Autopilot Pro", "autopilot-pro"], ["HealthScribe AI", ""], ["Learn RAG from Basics", ""]] as const).map(([x, slug]) => (
                  <li key={x}>{slug ? <Link href={`/engineering/${slug}`}>{x}</Link> : x}</li>
                ))}
              </ul>
              <p style={{ fontSize: ".93rem", marginTop: 12, color: "var(--mute)" }}>Eight written up as case studies, plus more than a dozen smaller builds. <Link className="link" href="/engineering">See the engineering work</Link></p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Engage() {
  return (
    <section className="sec" id="engage" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SectionHead no="04" name="Work with me" title="Four ways to work together." text="Start small, or bring me in for the long run. Scope and cost are agreed in writing before any work starts." />
        <div className="eng">
          {engagements.map((e, i) => (
            <Reveal as="article" key={e.title} delay={i * 0.06} className={e.dark ? "is-dark" : undefined}>
              <span className="eng__tag">{e.tag}</span>
              <h3>{e.title}</h3>
              <p>{e.body}</p>
              <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <a className="link" href="#contact">{e.cta} →</a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RiskFree() {
  return (
    <section className="promise" aria-labelledby="promise-h">
      <div className="wrap">
        <div className="promise__head">
          <Reveal><p className="eyebrow">Start without the risk</p></Reveal>
          <Reveal delay={0.06}><h2 id="promise-h">Try it first. <em>Pay when it works.</em></h2></Reveal>
        </div>
        <div className="promise__g">
          {promises.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className={`promise__c${i === 2 ? " is-key" : ""}`}>
              <span className="promise__tag">{p.tag}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </Reveal>
          ))}
        </div>
        <div className="promise__foot">
          <p>The promise covers the first milestone of a fixed-scope project, measured against the plan we both sign. It’s in addition to your rights under consumer law.</p>
          <a className="btn btn--red" href="#contact">Book a free automation audit <span className="ar">→</span></a>
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="sec" id="process">
      <div className="wrap">
        <SectionHead no="05" name="How I work" title="Forward deployed, start to finish." text="I start inside your business, with how the work gets done today, not with software." />
        <div className="steps">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <b>{i + 1}</b><h3>{s.title}</h3><p>{s.body}</p><small>{s.you}</small>
            </Reveal>
          ))}
        </div>
        <div className="three">
          <Reveal><h3>What I need from you</h3><ul className="dash-list">{["A short call about the problem", "Access to the tools involved, or a test account", "A few real examples, including messy ones", "One person who can answer questions"].map((x) => <li key={x}>{x}</li>)}</ul></Reveal>
          <Reveal delay={0.06}><h3>What you get</h3><ul className="dash-list">{["The finished system, live", "Written guides for your team", "Alerts if anything stops working", "Support after handover"].map((x) => <li key={x}>{x}</li>)}</ul></Reveal>
          <Reveal delay={0.12} className="is-dark"><h3>Three rules on every job</h3><ul className="dash-list">{["You own the code, the accounts and the data", "A person approves anything that matters", "Nothing fails quietly. Problems raise an alert"].map((x) => <li key={x}>{x}</li>)}</ul></Reveal>
        </div>
      </div>
    </section>
  );
}

export function Fit() {
  return (
    <section className="sec" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SectionHead no="06" name="Fit" title="Are we a good match?" />
        <Reveal className="fit">
          <div>
            <h3>A good fit if</h3>
            <ul>{["You run a business of any size and something repetitive eats hours every week", "You use tools like Xero, ServiceM8, Microsoft 365 or Google Workspace and want them joined up", "You want AI that does real work, with a person still in charge", "You want to own what gets built"].map((x) => <li key={x}><i>✓</i>{x}</li>)}</ul>
          </div>
          <div className="no">
            <h3>Probably not if</h3>
            <ul>{["You want AI to make final decisions with no one checking", "You need a large agency team with daily meetings", "You want a quick template site with no tracking or follow-through", "You want the cheapest build possible, with no testing, guides or handover"].map((x) => <li key={x}><i>✕</i>{x}</li>)}</ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot__top">
          <div>
            <p className="fh foot__status"><i className="dot" />Available for new projects</p>
            <p>Forward deployed AI engineer. AI agents, automation, dashboards, websites and apps for growing businesses.</p>
            <p style={{ marginTop: 10 }}><Clock /></p>
          </div>
          <div>
            <p className="fh">Pages</p>
            <ul><li><Link href="/hire">Hire me</Link></li><li><Link href="/#services">Services</Link></li><li><Link href="/#work">Work</Link></li><li><Link href="/ai-automation-australia">AI automation in Australia</Link></li><li><Link href="/ai-automation-europe">AI automation in Europe</Link></li><li><Link href="/engineering">Engineering work</Link></li><li><a href="/Sharjeel-Saleem-CV.pdf" download>Download CV</a></li><li><Link href="/#contact">Contact</Link></li><li><Link href="/privacy">Privacy</Link></li></ul>
          </div>
          <div>
            <p className="fh">Elsewhere</p>
            <ul>
              {whatsappLink() && <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a></li>}
              {site.email && <li><a href={`mailto:${site.email}`}>Email</a></li>}
              <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
              <li><a href={site.credly} target="_blank" rel="noopener noreferrer">Claude certificate ↗</a></li>
              <li><a href={site.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
            </ul>
          </div>
        </div>
        <Link className="foot__cta" href="/#contact">
          <span className="foot__cta-k">Got work that eats your week?</span>
          <span className="foot__cta-t"><span><span className="foot__cta-l1">Let’s </span>automate it</span><span className="foot__cta-ar" aria-hidden="true">→</span></span>
        </Link>
        <div className="foot__base">
          <span>© {new Date().getFullYear()} Sharjeel Saleem · <Link href="/privacy">Privacy</Link></span>
          <span>Client names, logos and screens belong to their owners and are shown as examples of my work. Claude and Anthropic are trademarks of Anthropic PBC. This site isn’t affiliated with or endorsed by Anthropic.</span>
        </div>
      </div>
    </footer>
  );
}
