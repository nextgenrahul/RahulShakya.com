"use client";

import { useState, type FormEvent } from "react";
import { buildMailto, type EnquiryFields } from "@/lib/mailto";

type Fields = EnquiryFields;

const EMPTY: Fields = { name: "", email: "", company: "", message: "" };

/**
 * Builds an email draft in the visitor's own mail app. Nothing is sent from
 * this site, so the page never says the message was sent.
 */
export default function ContactForm({ to }: { to: string }) {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [opened, setOpened] = useState(false);

  const set = (key: keyof Fields) => (e: { target: { value: string } }) =>
    setFields((prev) => ({ ...prev, [key]: e.target.value }));

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    window.location.href = buildMailto(to, fields);
    setOpened(true);
  }

  return (
    <form onSubmit={submit} aria-labelledby="contact-form-title" className="card card-lift flex flex-col gap-4 p-7">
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
          value={fields.message}
          onChange={set("message")}
          className="field min-h-[110px] flex-1 resize-y"
        />
      </label>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-[12px] text-muted">* Required · opens your email app</span>
        <button type="submit" className="btn-primary">
          Send message →
        </button>
      </div>
      <p role="status" className={opened ? "m-0 text-[12px] text-muted" : "sr-only"}>
        {opened ? `Your email app should open with this message as a draft. If nothing opened, email ${to} directly.` : ""}
      </p>
    </form>
  );
}
