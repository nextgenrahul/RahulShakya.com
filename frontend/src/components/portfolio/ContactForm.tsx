"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_LIMITS, type ContactResult } from "@/lib/contact";
import { buildMailto, type EnquiryFields } from "@/lib/mailto";

type Fields = EnquiryFields;

const EMPTY: Fields = { name: "", email: "", company: "", message: "" };

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent"; replyTo: string }
  | { kind: "error"; message: string }
  | { kind: "mail-app" };

const ERROR_TEXT: Record<string, string> = {
  invalid: "Please check your name, email and message, then try again.",
  rate_limited: "Too many messages in a short time. Please wait a few minutes or email me directly.",
  upstream: "Your message couldn't be delivered right now.",
  network: "You seem to be offline, so the message wasn't sent.",
};

/**
 * Sends the message to /api/contact, which stores it in Rahul's Google
 * Sheet. "Message sent" is shown only after the server confirms it was
 * saved. If the site isn't configured for that, it falls back to opening
 * the visitor's email app with a draft.
 */
export default function ContactForm({ to }: { to: string }) {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [trap, setTrap] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const set = (key: keyof Fields) => (e: { target: { value: string } }) =>
    setFields((prev) => ({ ...prev, [key]: e.target.value }));

  function openMailApp() {
    window.location.href = buildMailto(to, fields);
    setStatus({ kind: "mail-app" });
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === "sending") return;
    setStatus({ kind: "sending" });

    let res: Response;
    try {
      res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, website: trap }),
      });
    } catch {
      setStatus({ kind: "error", message: ERROR_TEXT.network });
      return;
    }

    const data = (await res.json().catch(() => null)) as ContactResult | null;
    if (data?.ok) {
      setStatus({ kind: "sent", replyTo: fields.email.trim() });
      setFields(EMPTY);
      return;
    }
    if (data && data.reason === "not_configured") {
      openMailApp();
      return;
    }
    const reason = data && !data.ok ? data.reason : "upstream";
    setStatus({ kind: "error", message: ERROR_TEXT[reason] ?? ERROR_TEXT.upstream });
  }

  const sending = status.kind === "sending";

  return (
    <form
      onSubmit={submit}
      aria-labelledby="contact-form-title"
      aria-busy={sending}
      className="card card-lift flex flex-col gap-4 p-7"
    >
      <h3 id="contact-form-title" className="m-0 text-[16px] font-semibold">
        Send a message
      </h3>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-[12px] font-medium">
          Name *
          <input
            required
            name="name"
            autoComplete="name"
            placeholder="Your name"
            maxLength={CONTACT_LIMITS.name}
            value={fields.name}
            onChange={set("name")}
            className="field"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-[12px] font-medium">
          Email *
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@company.com"
            maxLength={CONTACT_LIMITS.email}
            value={fields.email}
            onChange={set("email")}
            className="field"
          />
        </label>
      </div>
      <label className="flex flex-col gap-1.5 text-[12px] font-medium">
        <span>
          Company <span className="font-normal text-muted">(optional)</span>
        </span>
        <input
          name="company"
          autoComplete="organization"
          placeholder="Company name"
          maxLength={CONTACT_LIMITS.company}
          value={fields.company}
          onChange={set("company")}
          className="field"
        />
      </label>
      <label className="flex flex-1 flex-col gap-1.5 text-[12px] font-medium">
        Message *
        <textarea
          required
          name="message"
          placeholder="What role are you hiring for?"
          maxLength={CONTACT_LIMITS.message}
          value={fields.message}
          onChange={set("message")}
          className="field min-h-[110px] flex-1 resize-y"
        />
      </label>

      {/* Spam trap: hidden from people and screen readers, bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={trap}
            onChange={(e) => setTrap(e.target.value)}
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-[12px] text-muted">* Required</span>
        <button
          type="submit"
          disabled={sending}
          className="btn-primary disabled:cursor-wait disabled:opacity-70"
        >
          {sending ? "Sending…" : "Send message →"}
        </button>
      </div>

      <div role="status" aria-live="polite" className="text-[13px] leading-[1.5] empty:-mt-4">
        {status.kind === "sent" && (
          <p className="m-0 text-link">
            Message sent ✓ Thanks, I&apos;ll reply to {status.replyTo}.
          </p>
        )}
        {status.kind === "mail-app" && (
          <p className="m-0 text-muted">
            Your email app should open with this message as a draft. If nothing opened, email{" "}
            <a href={`mailto:${to}`}>{to}</a> directly.
          </p>
        )}
        {status.kind === "error" && (
          <p className="m-0 text-ink">
            {status.message} You can{" "}
            <button
              type="button"
              onClick={openMailApp}
              className="cursor-pointer border-none bg-transparent p-0 font-sans text-[13px] text-link underline underline-offset-2"
            >
              open it in your email app
            </button>{" "}
            or email <a href={`mailto:${to}`}>{to}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
