"use client";
import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setDone(true);
      setTimeout(() => setDone(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  return (
    <span className="e-copy">
      <a href={`mailto:${email}`} className="e-copy__mail">{email}</a>
      <button type="button" className="e-copy__btn" onClick={copy} aria-live="polite">
        {done ? "Copied" : "Copy"}
      </button>
    </span>
  );
}
