"use server";

import { z } from "zod";
import { Resend } from "resend";
import { headers } from "next/headers";

// Simple per-IP limit: 5 briefs per 10 minutes. Per server instance, which is enough to stop casual abuse.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

const Brief = z.object({
  name: z.string().trim().min(1, "Please add your name").max(80),
  email: z.string().trim().email("Please add a valid email").max(120),
  business: z.string().trim().max(120).optional().default(""),
  needs: z.array(z.string().max(40)).max(10).default([]),
  pain: z.string().trim().max(2000).optional().default(""),
  website: z.string().max(0).optional().default(""), // honeypot, must stay empty
});

export type SendResult = { ok: true } | { ok: false; reason: "invalid"; message: string } | { ok: false; reason: "not-configured" | "failed" | "rate-limited" };

/** Sends the brief by email through Resend when it is configured. */
export async function sendBrief(input: unknown): Promise<SendResult> {
  const parsed = Brief.safeParse(input);
  if (!parsed.success) return { ok: false, reason: "invalid", message: parsed.error.issues[0]?.message ?? "Please check the form" };
  const b = parsed.data;
  if (b.website) return { ok: true }; // quietly drop bots

  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "unknown";
  if (limited(ip)) return { ok: false, reason: "rate-limited" };

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !to || !from) return { ok: false, reason: "not-configured" };

  const oneLine = (v: string) => v.replace(/[\r\n\t]+/g, " ").trim();
  const text = [
    `Name: ${b.name}`,
    `Email: ${b.email}`,
    b.business && `Business: ${b.business}`,
    b.needs.length && `Needs: ${b.needs.join(", ")}`,
    b.pain && `What takes too much time:\n${b.pain}`,
  ]
    .filter(Boolean)
    .join("\n\n");

  try {
    const resend = new Resend(key);
    const { error } = await resend.emails.send({ from, to, replyTo: b.email, subject: `New brief from ${oneLine(b.name)}${b.business ? `, ${oneLine(b.business)}` : ""}`, text });
    return error ? { ok: false, reason: "failed" } : { ok: true };
  } catch {
    return { ok: false, reason: "failed" };
  }
}
