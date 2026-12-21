"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, useTransition } from "react";
import { sendBrief } from "@/app/actions";
import { PREFILL_EVENT, type Prefill } from "./prefill";
import { scrollToId } from "./SmoothScroll";

type Props = { needs: string[]; linkedin: string; booking?: string; email?: string; whatsapp?: string };

export default function Contact({ needs: NEEDS, linkedin, booking, email: contactEmail, whatsapp }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [business, setBusiness] = useState("");
  const [needs, setNeeds] = useState<string[]>([]);
  const [pain, setPain] = useState("");
  const [hp, setHp] = useState("");
  const [flash, setFlash] = useState<{ text: string; err?: boolean } | null>(null);
  const [sent, setSent] = useState(false);
  const [pending, start] = useTransition();

  useEffect(() => {
    const onPrefill = (e: Event) => {
      const d = (e as CustomEvent<Prefill>).detail;
      if (d.need) setNeeds([d.need]);
      if (d.pain) setPain((p) => p || d.pain!);
      scrollToId("contact");
      setTimeout(() => document.getElementById("b-name")?.focus({ preventScroll: true }), 900);
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, []);

  const message = useMemo(() => {
    let t = "Hi Sharjeel,\n\n" + (name ? `I’m ${name}${business ? ` from ${business}` : ""}.` : business ? `I’m reaching out from ${business}.` : "I came across your portfolio.");
    if (needs.length) t += ` We’re interested in: ${needs.join(", ")}.`;
    if (pain) t += `\n\n${pain}`;
    return t + "\n\nCould we have a 20-minute call?" + (name ? `\n\n${name}` : "");
  }, [name, business, needs, pain]);

  const toggle = (n: string) => setNeeds((v) => (v.includes(n) ? v.filter((x) => x !== n) : [...v, n]));
  const track = (event: string) => (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({ event, needs: needs.join(",") });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      track("brief_copied");
      return true;
    } catch {
      return false;
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const elsewhere = whatsapp ? "send it on WhatsApp instead" : contactEmail ? `email it to ${contactEmail}` : "message me on LinkedIn";
    start(async () => {
      const r = await sendBrief({ name, email, business, needs, pain, website: hp });
      if (r.ok) {
        setSent(true);
        track("brief_sent");
        setFlash({ text: "Thanks. Your brief is with me, and I’ll reply by email within one working day." });
      } else if (r.reason === "invalid") setFlash({ text: r.message, err: true });
      else if (r.reason === "rate-limited") setFlash({ text: `That’s a few in a row. Please try again in a few minutes, or ${elsewhere}.`, err: true });
      else {
        const ok = await copy();
        setFlash({ text: ok ? `That didn’t send, sorry. I copied your message, so you can ${elsewhere}.` : `That didn’t send, sorry. Please ${elsewhere}.`, err: true });
      }
    });
  };

  return (
    <section className="contact" id="contact">
      <div className="wrap contact__g">
        <div className="contact__l">
          <h2>Tell me what’s eating <em>your week.</em></h2>
          <p className="contact__lead">A few lines is enough. I reply personally within one working day, and if it isn’t worth building, I’ll say so.</p>
          <ol className="contact__steps">
            <li><b>1</b><span>Send a short brief</span></li>
            <li><b>2</b><span>We talk for 20 minutes</span></li>
            <li><b>3</b><span>You get a free written list of what to automate first</span></li>
          </ol>
          <div className="contact__me">
            <div>
              <b>Sharjeel Saleem</b>
              <span>Forward deployed AI engineer · Islamabad</span>
            </div>
          </div>
          <p className="contact__or">Prefer to talk straight away?</p>
          <div className="contact__alt">
            {whatsapp && <a className="btn btn--wa" href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click")}>WhatsApp me <span className="ar">↗</span></a>}
            {booking && <a className="btn btn--ghost-light" href={booking} target="_blank" rel="noopener noreferrer">Book a call ↗</a>}
          </div>
          <div className="contact__alt contact__alt--links">
            {contactEmail && <a className="link link--light" href={`mailto:${contactEmail}`}>{contactEmail}</a>}
            <a className="link link--light" href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          </div>
        </div>

        <form className="form" onSubmit={submit} noValidate>
          <div className="two">
            <label htmlFor="b-name">Your name<input id="b-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} required /></label>
            <label htmlFor="b-email">Work email<input id="b-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
          </div>
          <label htmlFor="b-biz"><span>Business <small>(optional)</small></span><input id="b-biz" autoComplete="organization" placeholder="A plumbing company in Brisbane" value={business} onChange={(e) => setBusiness(e.target.value)} /></label>
          <div className="fl">
            What do you need?
            <div className="needs" role="group" aria-label="What do you need">
              {NEEDS.map((n) => (
                <button key={n} type="button" aria-pressed={needs.includes(n)} onClick={() => toggle(n)}>{n}</button>
              ))}
            </div>
          </div>
          <label htmlFor="b-pain">What takes too much time right now?<textarea id="b-pain" rows={4} placeholder="We copy jobs from ServiceM8 into a spreadsheet every Friday…" value={pain} onChange={(e) => setPain(e.target.value)} /></label>
          <label className="hp" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} /></label>
          <div className="form__row">
            <button className="btn btn--red" type="submit" disabled={pending || sent}>{sent ? "Sent ✓" : pending ? "Sending…" : <>Send the brief <span className="ar">→</span></>}</button>
            <p className="form__note">I only use your details to reply. <Link href="/privacy">Privacy</Link></p>
          </div>
          <p className={`flash${flash?.err ? " is-err" : ""}`} aria-live="polite">{flash?.text}</p>
        </form>
      </div>
    </section>
  );
}
