import { skillGroups, skillsSection } from "@/content/profile";
import SectionHeader from "./SectionHeader";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="flex flex-col gap-5">
      <SectionHeader
        eyebrow={skillsSection.eyebrow}
        heading={skillsSection.heading}
        headingId="skills-heading"
      />
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.title} className="card card-lift flex flex-col gap-3 p-[22px]">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="m-0 text-[16px] font-semibold">{group.title}</h3>
              <span className="font-mono text-[11px] text-muted">{group.tag}</span>
            </div>
            <p className="m-0 text-[13px] leading-[1.55] text-muted">{group.text}</p>
            <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
              {group.items.map((item) => (
                <li key={item} className="pill-chip">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
