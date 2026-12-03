import { about, focusAreas } from "@/content/profile";
import { isProjectVisible } from "@/content/projects";
import SectionHeader from "./SectionHeader";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="flex flex-col gap-5">
      <SectionHeader eyebrow={about.eyebrow} heading={about.heading} headingId="about-heading" />
      <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-2">
        <div className="card card-lift flex flex-col gap-4 p-7">
          <p className="m-0 text-[16px] leading-[1.75] text-pretty">{about.lead}</p>
          <p className="m-0 text-[15px] leading-[1.75] text-pretty text-muted">{about.body}</p>
        </div>
        <div className="flex flex-col gap-2.5">
          {focusAreas.map((area) => {
            const evidence =
              area.evidence && isProjectVisible(area.evidence.projectId)
                ? ` ${area.evidence.sentence}`
                : "";
            return (
              <div
                key={area.n}
                className="card card-lift grid flex-1 grid-cols-[32px_1fr] gap-x-2 gap-y-1 px-5 py-[18px]"
              >
                <span className="pt-[3px] font-mono text-[11px] text-link">{area.n}</span>
                <span className="flex flex-col gap-1">
                  <span className="text-[15px] font-semibold">{area.title}</span>
                  <span className="text-[13px] leading-[1.55] text-muted">
                    {area.text}
                    {evidence}
                  </span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
