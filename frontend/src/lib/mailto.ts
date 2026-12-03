export interface EnquiryFields {
  name: string;
  email: string;
  company: string;
  message: string;
}

/**
 * Builds the mailto: link for the contact form. Subject and body are
 * percent-encoded, so &, ?, #, line breaks and non-Latin text survive.
 */
export function buildMailto(to: string, f: EnquiryFields): string {
  const name = f.name.trim();
  const company = f.company.trim();
  const subject = `Portfolio enquiry from ${name}`;
  const body = `${f.message.trim()}\n\n— ${name}${company ? `, ${company}` : ""} (${f.email.trim()})`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
