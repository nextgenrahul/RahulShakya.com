import type { NextRequest } from "next/server";
import { validateContact, type ContactResult } from "@/lib/contact";

/**
 * Receives the contact form and appends it to the Google Sheet through the
 * Apps Script web app (see docs/contact-sheet/README.md).
 *
 * Needs two server-only environment variables:
 *   CONTACT_SHEET_URL     the Apps Script web app URL (ends in /exec)
 *   CONTACT_SHEET_SECRET  the SECRET script property set in Apps Script
 * They are never sent to the browser. Without them this route answers
 * 503 "not_configured" and the form falls back to opening the visitor's
 * email app.
 */

const UPSTREAM_TIMEOUT_MS = 10_000;
const MAX_BODY_BYTES = 20_000;

// Best-effort limit of 5 messages per 10 minutes per IP. It lives in this
// server's memory, so it resets on restart and is per-instance on serverless.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return recent.length > MAX_PER_WINDOW;
}

function reply(body: ContactResult, status: number) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: NextRequest) {
  const url = process.env.CONTACT_SHEET_URL;
  const secret = process.env.CONTACT_SHEET_SECRET;
  if (!url || !secret) return reply({ ok: false, reason: "not_configured" }, 503);

  const raw = await request.text().catch(() => "");
  if (!raw || raw.length > MAX_BODY_BYTES) return reply({ ok: false, reason: "invalid" }, 400);

  let input: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") throw new Error("not an object");
    input = parsed as Record<string, unknown>;
  } catch {
    return reply({ ok: false, reason: "invalid" }, 400);
  }

  const { value, error } = validateContact(input);
  if (error) return reply({ ok: false, reason: "invalid", field: error }, 400);

  // A filled spam trap gets a normal-looking success, and nothing is stored.
  if (value.website) return reply({ ok: true }, 200);

  // Hosts behind a proxy (Vercel, Nginx, Cloudflare) pass the visitor IP in
  // these headers. Without one, skip the limit rather than make every visitor
  // share a single bucket.
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    "";
  if (ip && rateLimited(ip)) return reply({ ok: false, reason: "rate_limited" }, 429);

  try {
    // Apps Script answers with a redirect to the script output; fetch follows it.
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret,
        name: value.name,
        email: value.email,
        company: value.company,
        message: value.message,
      }),
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });
    const data: unknown = await res.json().catch(() => null);
    const ok = res.ok && typeof data === "object" && data !== null && (data as { ok?: unknown }).ok === true;
    if (!ok) {
      console.error("[contact] sheet rejected the message", res.status, data);
      return reply({ ok: false, reason: "upstream" }, 502);
    }
    return reply({ ok: true }, 200);
  } catch (err) {
    console.error("[contact] could not reach the sheet", err);
    return reply({ ok: false, reason: "upstream" }, 502);
  }
}
