import { contact } from "@/content/profile";
import { site } from "@/content/site";
import ContactForm from "./ContactForm";
import CopyEmailButton from "./CopyEmailButton";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

const EMAIL_ID = "contact-email";
const iconLink =
  "flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-[rgba(31,42,51,.35)] text-on-feature";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="grid grid-cols-1 gap-2.5 lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)]"
    >
      <div className="feature-lift flex flex-col gap-3.5 rounded-3xl bg-feature p-7 text-on-feature shadow-[inset_0_1px_0_var(--hl-feature),0_14px_34px_-18px_var(--shadow)] transition-[transform,box-shadow] duration-250 ease-out">
        <span className="eyebrow">{contact.eyebrow}</span>
        <h2
          id="contact-heading"
          className="m-0 max-w-[10ch] text-[36px] leading-[1.05] font-semibold tracking-[-0.03em]"
        >
          {contact.heading}
        </h2>
        <p className="m-0 max-w-[38ch] text-[14px] leading-[1.6]">{contact.text}</p>
        <div className="mt-auto flex flex-col gap-3.5 pt-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              id={EMAIL_ID}
              href={`mailto:${site.email}`}
              className="text-[17px] font-semibold break-all text-on-feature underline underline-offset-4"
            >
              {site.email}
            </a>
            <CopyEmailButton email={site.email} targetId={EMAIL_ID} />
          </div>
          <div className="flex gap-2">
            {site.githubUrl && (
              <a
                href={site.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub (opens in a new tab)"
                className={iconLink}
              >
                <GitHubIcon />
              </a>
            )}
            {site.linkedinUrl && (
              <a
                href={site.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn (opens in a new tab)"
                className={iconLink}
              >
                <LinkedInIcon />
              </a>
            )}
            <a href={`mailto:${site.email}`} aria-label="Email" className={iconLink}>
              <MailIcon />
            </a>
          </div>
          {site.resumePath && (
            <a
              href={site.resumePath}
              download
              className="flex items-center gap-2 self-start rounded-full bg-white px-4 py-2.5 text-[13px] font-semibold text-[#1f2a33] hover:no-underline"
            >
              ↓ Download résumé
            </a>
          )}
        </div>
      </div>
      <ContactForm to={site.email} />
    </section>
  );
}
