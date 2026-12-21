"use client";

import { useEffect, useRef, useState } from "react";

/** An example workflow that plays itself: what happens to an after-hours enquiry. */
const STEPS: { t: string; title: string; detail: string }[] = [
  { t: "21:47:02", title: "New enquiry from the website", detail: "Termite inspection, 3-bed house, wants this week" },
  { t: "21:47:04", title: "Claude reads and sorts it", detail: "Job type, suburb and urgency pulled out" },
  { t: "21:47:05", title: "Checks the job calendar", detail: "Two free slots tomorrow morning" },
  { t: "21:47:07", title: "Drafts a quote from your price list", detail: "Sent to the owner to approve" },
  { t: "21:52:31", title: "Owner approves on their phone", detail: "One tap, no laptop" },
  { t: "21:52:33", title: "Customer booked and confirmed", detail: "Reply sent, job in the calendar" },
];

export default function Pipeline() {
  const [step, setStep] = useState(STEPS.length);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setTimeout>;
    let visible = true;
    let s = 0;
    setStep(0);
    const tick = () => {
      s = s >= STEPS.length ? 0 : s + 1;
      if (visible) setStep(s);
      timer = setTimeout(tick, s >= STEPS.length ? 3200 : 1150);
    };
    timer = setTimeout(tick, 900);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    if (box.current) io.observe(box.current);
    return () => { clearTimeout(timer); io.disconnect(); };
  }, []);

  const pct = Math.min(step, STEPS.length - 1) / (STEPS.length - 1);

  return (
    <div className="pipe" ref={box}>
      <div className="pipe__bar">
        <span className="pipe__dots" aria-hidden="true"><i /><i /><i /></span>
        <span><i className="dot" aria-hidden="true" />Example workflow · after-hours enquiry</span>
      </div>
      <div className="pipe__body">
        <div className="pipe__rail" aria-hidden="true"><div className="pipe__fill" style={{ transform: `scaleY(${pct})` }} /></div>
        <ol aria-label="Steps in the example workflow">
          {STEPS.map((x, i) => (
            <li key={x.t} className={i < step ? "is-done" : i === step ? "is-now" : undefined}>
              <span className="pipe__ic" aria-hidden="true">{i < step ? "✓" : String(i + 1).padStart(2, "0")}</span>
              <span><b>{x.title}</b><small>{x.detail}</small></span>
              <time>{x.t}</time>
            </li>
          ))}
        </ol>
      </div>
      <div className="pipe__foot">
        <span>Start to booked: <b>5 min 31 s</b></span>
        <span>Owner’s time: <b>one tap</b></span>
      </div>
    </div>
  );
}
