/* eslint-disable @next/next/no-img-element */
import type { CaseStudy } from "@/lib/engineering";

/** A browser window around a real screenshot. */
function Win({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`e-cv-win ${className}`}>
      <div className="e-cv-win__bar" aria-hidden="true"><i /><i /><i /></div>
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </div>
  );
}

/** Says honestly what each visual is. Shown under the stage. */
export const coverNote: Record<string, string> = {
  casara: "Screens from the CASARA product design. The code is private, so I walk through the live system on a call.",
  codeatlas: "Illustration of the review screen, built from the project's real output format.",
  "github-workflow-automation": "Illustration of an inline review comment on a pull request.",
  "ai-research-analyst": "Illustration of one run of the pipeline in a terminal.",
  baatcheet: "Web screenshot, with the phone screen illustrated.",
};

function Casara() {
  return (
    <div className="e-cv e-cv--casara">
      <Win className="e-cv-casara__back" src="/engineering/casara-dashboard.webp" alt="CASARA dashboard with posture grade and the live review feed" />
      <Win className="e-cv-casara__front" src="/engineering/casara-pr.webp" alt="CASARA blocking a GitHub pull request with two critical findings" />
      <div className="e-cv-check" aria-hidden="true">
        <span className="e-cv-check__dot" />
        <span><b>security-review</b> Merge blocked: 2 critical findings, risk 7.2 of 10</span>
      </div>
    </div>
  );
}

function CodeAtlas() {
  const trace: [string, string, string][] = [
    ["Router", "intent: review", "done"],
    ["Retriever", "14 code chunks", "done"],
    ["Security", "2 findings", "done"],
    ["Performance", "0 findings", "done"],
    ["Logic", "1 finding", "done"],
    ["Critic", "kept 2 of 3", "done"],
  ];
  return (
    <div className="e-cv e-cv--app" role="img" aria-label="Illustration of the CodeAtlas review screen: a question about a repository, the answer, and a trace of each agent step">
      <div className="e-cv-app">
        <div className="e-cv-app__chat">
          <p className="e-cv-q">Where is authentication handled, and is it safe?</p>
          <div className="e-cv-a">
            <p>Sessions are created in <code>auth/session.py</code> and checked by the middleware in <code>app/middleware.py</code>.</p>
            <p>Two issues held up after verification: the session cookie has no <code>SameSite</code> flag, and login has no rate limit.</p>
            <p className="e-cv-a__src"><code>auth/session.py:42</code> <code>routes/login.py:18</code></p>
          </div>
          <p className="e-cv-q">Show me the fix for the cookie.</p>
          <div className="e-cv-input"><span>Ask about this repository</span><i /></div>
        </div>
        <ol className="e-cv-trace">
          {trace.map(([a, b]) => (
            <li key={a}><span className="e-cv-trace__tick" /> <b>{a}</b><span>{b}</span></li>
          ))}
          <li className="e-cv-trace__sum"><span>Cost for this run</span><b>$0.02</b></li>
        </ol>
      </div>
    </div>
  );
}

function Workflow() {
  return (
    <div className="e-cv e-cv--app" role="img" aria-label="Illustration of an automated review comment on a pull request diff, with a suggested fix prompt">
      <div className="e-cv-diff">
        <p className="e-cv-diff__file">api/orders.py</p>
        <pre className="e-cv-diff__code">
          <span className="e-ln">41</span>{"  def find_order(order_id):\n"}
          <span className="e-ln e-del">42</span>{'-     q = f"SELECT * FROM orders WHERE id = {order_id}"\n'}
          <span className="e-ln e-add">42</span>{'+     q = "SELECT * FROM orders WHERE id = %s"\n'}
          <span className="e-ln">43</span>{"      return db.fetch_one(q)"}
        </pre>
        <div className="e-cv-comment">
          <p className="e-cv-comment__who"><b>review-bot</b> security agent</p>
          <p>The query on line 42 is built from user input with an f-string, which allows SQL injection. Pass <code>order_id</code> as a parameter.</p>
          <div className="e-cv-fix"><span>Fix prompt</span><code>Rewrite find_order to use a parameterised query and pass order_id to fetch_one.</code></div>
        </div>
      </div>
    </div>
  );
}

function Analyst() {
  const lines: [string, string][] = [
    ["planner", "broke the topic into 5 questions"],
    ["researcher", "search, read and save notes, 43 tool calls"],
    ["analyst", "synthesis with confidence levels"],
    ["writer", "draft of 1,310 words"],
    ["critic", "2 claims not in the notes, sent back"],
    ["writer", "revised draft"],
    ["critic", "passed, publishing"],
  ];
  return (
    <div className="e-cv e-cv--term" role="img" aria-label="Illustration of the research pipeline running in a terminal: planner, researcher, analyst, writer and critic, with one revision loop">
      <div className="e-cv-term">
        <p className="e-cv-term__cmd"><span>$</span> python analyst.py &quot;AI adoption in Australian logistics&quot;</p>
        <ol>
          {lines.map(([who, what], i) => (
            <li key={i} className={who === "critic" ? "is-critic" : undefined}><b>{who}</b><span>{what}</span></li>
          ))}
        </ol>
        <p className="e-cv-term__out">report.md saved with 18 sources</p>
      </div>
    </div>
  );
}

function FitCore() {
  return (
    <div className="e-cv e-cv--photo">
      <img src="/engineering/fitcore.webp" alt="FitCore iOS screens: today, meal plan and workouts" loading="lazy" decoding="async" />
    </div>
  );
}

function BaatCheet() {
  return (
    <div className="e-cv e-cv--baat">
      <Win className="e-cv-baat__web" src="/engineering/baatcheet-web.webp" alt="BaatCheet web home page: Your AI that speaks your language" />
      <div className="e-cv-phone" role="img" aria-label="Illustration of the BaatCheet phone app answering a question in Roman Urdu">
        <div className="e-cv-phone__top"><b>BaatCheet</b><span>Chat</span></div>
        <p className="e-cv-bub e-cv-bub--me">Kal ki meeting ke liye short agenda bana do</p>
        <p className="e-cv-bub">Zaroor. Kal ka agenda: 1. Pichle hafte ka review 2. Naye clients 3. Next steps</p>
        <p className="e-cv-bub e-cv-bub--me">Translate to English please</p>
        <p className="e-cv-bub">Agenda: 1. Last week&apos;s review 2. New clients 3. Next steps</p>
      </div>
    </div>
  );
}

function Shot({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="e-cv e-cv--single">
      <Win src={src} alt={alt} />
    </div>
  );
}

export default function Cover({ c }: { c: CaseStudy }) {
  switch (c.slug) {
    case "casara": return <Casara />;
    case "codeatlas": return <CodeAtlas />;
    case "github-workflow-automation": return <Workflow />;
    case "ai-research-analyst": return <Analyst />;
    case "fitcore": return <FitCore />;
    case "baatcheet": return <BaatCheet />;
    default: return c.shots[0] ? <Shot src={c.shots[0].src} alt={c.shots[0].alt} /> : null;
  }
}
