import { educationSection, timeline } from "@/content/profile";
import SectionHeader from "./SectionHeader";

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="flex flex-col gap-5">
      <SectionHeader
        eyebrow={educationSection.eyebrow}
        heading={educationSection.heading}
        headingId="education-heading"
      />
      <ol className="relative m-0 flex list-none flex-col gap-2.5 p-0 pl-7">
        <span aria-hidden="true" className="absolute top-3 bottom-3 left-1.5 w-px bg-line" />
        {timeline.map((entry) => (
          <li key={entry.title} className="card card-lift relative flex flex-col gap-2 px-[22px] py-5">
            <span
              aria-hidden="true"
              className="absolute top-6 -left-[27px] box-border h-[11px] w-[11px] rounded-full border-2 border-link"
              style={{ background: entry.ongoing ? "var(--surface)" : "var(--link)" }}
            />
            <div className="flex flex-wrap justify-between gap-3">
              <h3 className="m-0 text-[16px] font-semibold">{entry.title}</h3>
              {entry.when && <span className="font-mono text-[11px] text-muted">{entry.when}</span>}
            </div>
            {entry.org && <span className="text-[13px] font-medium text-link">{entry.org}</span>}
            <p className="m-0 max-w-[70ch] text-[13px] leading-[1.6] text-muted">{entry.text}</p>
            {entry.chips.length > 0 && (
              <ul className="m-0 flex list-none flex-wrap gap-1 p-0">
                {entry.chips.map((chip) => (
                  <li key={chip} className="tag-chip">
                    {chip}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
