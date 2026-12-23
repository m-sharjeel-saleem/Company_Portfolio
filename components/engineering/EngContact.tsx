import Link from "next/link";
import CopyEmail from "./CopyEmail";
import { eng, wa } from "@/lib/engineering";

/** Contact for engineering visitors: hiring teams and dev leads, not the business audit form. */
export default function EngContact() {
  return (
    <section className="e-contact" id="talk" aria-labelledby="talk-h">
      <div className="wrap e-contact__in">
        <div>
          <h2 id="talk-h">Building something with AI? Let’s talk.</h2>
          <p className="e-contact__lead">Contract roles, embedded engineering with your team, or a hard technical problem. I reply within one working day.</p>
          <p className="e-contact__biz">Running a business and want something automated? Start with a <Link href="/#contact">free automation audit</Link>.</p>
        </div>
        <div className="e-contact__card">
          <CopyEmail email={eng.email} />
          <div className="e-contact__btns">
            <a className="btn btn--wa" href={wa("Hi Sharjeel, I saw your engineering work and would like to talk.")} target="_blank" rel="noopener noreferrer">WhatsApp me</a>
            <a className="btn btn--ghost-light" href={eng.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="btn btn--ghost-light" href={eng.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="btn btn--ghost-light" href={eng.cv} download>Download CV</a>
          </div>
        </div>
      </div>
    </section>
  );
}
