import { projectsSection } from "@/content/profile";
import { FILTER_ORDER, visibleProjects } from "@/content/projects";
import ProjectCard from "./ProjectCard";
import ProjectFilter from "./ProjectFilter";
import SectionHeader from "./SectionHeader";

export default function Projects() {
  const list = visibleProjects();
  const categories = new Set(list.map((p) => p.category));
  // Only offer filters that match at least one listed project.
  const filters = FILTER_ORDER.filter((f) => f === "All" || categories.has(f));

  return (
    <section id="projects" aria-labelledby="projects-heading" className="flex flex-col gap-5">
      <ProjectFilter
        header={
          <SectionHeader
            eyebrow={projectsSection.eyebrow}
            heading={projectsSection.heading}
            headingId="projects-heading"
          />
        }
        filters={[...filters]}
        items={list.map((project) => ({
          id: project.id,
          category: project.category,
          node: <ProjectCard project={project} />,
        }))}
      />
    </section>
  );
}
