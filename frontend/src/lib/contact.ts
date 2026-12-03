/**
 * Contact form rules shared by the browser form and the /api/contact route,
 * so both check the same limits.
 */

export const CONTACT_LIMITS = {
  name: 200,
  email: 200,
  company: 200,
  message: 5000,
} as const;

export interface ContactPayload {
  name: string;
  email: string;
  company: string;
  message: string;
  /** Hidden spam trap. Real visitors never see or fill it. */
  website?: string;
}

export type ContactField = keyof typeof CONTACT_LIMITS;

export type ContactResult =
  | { ok: true }
  | { ok: false; reason: "invalid"; field?: ContactField }
  | { ok: false; reason: "not_configured" | "rate_limited" | "upstream" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Trims every field and returns the first problem, or null when valid. */
export function validateContact(
  input: Partial<Record<string, unknown>>,
): { value: ContactPayload; error: ContactField | null } {
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const value: ContactPayload = {
    name: str(input.name),
    email: str(input.email),
    company: str(input.company),
    message: str(input.message),
    website: str(input.website),
  };

  let error: ContactField | null = null;
  if (!value.name || value.name.length > CONTACT_LIMITS.name) error = "name";
  else if (!EMAIL_RE.test(value.email) || value.email.length > CONTACT_LIMITS.email) error = "email";
  else if (value.company.length > CONTACT_LIMITS.company) error = "company";
  else if (!value.message || value.message.length > CONTACT_LIMITS.message) error = "message";

  return { value, error };
}
