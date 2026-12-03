import type { CSSProperties } from "react";
import { isCellVisible, type Project } from "@/content/projects";

const LINE = "1px solid var(--border)";

type CellStyle = CSSProperties & Record<`--${string}`, string | number>;

/**
 * Border and column values for one story cell at each breakpoint
 * (1 column under 640px, up to 2 under 900px, up to 4 above), so the
 * dividers stay correct however many cells are filled in.
 */
function cellStyle(index: number, count: number, isResult: boolean): CellStyle {
  const style: CellStyle = {};
  for (const max of [1, 2, 4] as const) {
    const cols = Math.min(max, count);
    style[`--bl-${max}`] = index % cols === 0 ? "none" : LINE;
    style[`--bt-${max}`] = index >= cols ? LINE : "none";
  }
  // An odd last cell in the two-column layout takes the full row.
  if (count > 2 && count % 2 === 1 && index === count - 1) style["--span-2"] = "1 / -1";
  if (isResult) style.background = "color-mix(in oklab, var(--accent) 22%, transparent)";
  return style;
}

function gridStyle(count: number): CellStyle {
  return { "--cols-2": Math.min(2, count), "--cols-4": Math.min(4, count) };
}

export default function ProjectCard({ project }: { project: Project }) {
  const cells = project.cells.filter(isCellVisible);
  const headingId = `project-${project.id}`;

  return (
    <article
      aria-labelledby={headingId}
      className="card card-lift flex flex-col gap-[18px] p-[18px] sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-2.5">
          <span className="flex flex-wrap gap-1.5">
            <span className="self-start rounded-md bg-accent px-2 py-[3px] font-mono text-[10px] tracking-[0.08em] text-on-accent uppercase">
              {project.tag}
            </span>
            {project.guided && (
              <span className="rounded-md border border-control px-2 py-[3px] font-mono text-[10px] tracking-[0.08em] text-ink uppercase">
                Guided project
              </span>
            )}
          </span>
          <h3 id={headingId} className="m-0 text-[22px] font-semibold tracking-[-0.02em]">
            {project.title}
          </h3>
        </div>
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} on GitHub (opens in a new tab)`}
            className="flex shrink-0 items-center gap-1.5 rounded-lg border border-line px-3 py-[7px] text-[12px] text-ink hover:no-underline"
          >
            GitHub ↗
          </a>
        )}
      </div>

      <div className="story-grid" style={gridStyle(cells.length)}>
        {cells.map((cell, i) => {
          const isResult = cell.step === "Result";
          return (
            <div key={cell.step} className="story-cell" style={cellStyle(i, cells.length, isResult)}>
              <span
                className={`font-mono text-[10px] tracking-[0.08em] uppercase ${
                  isResult ? "text-link" : "text-muted"
                }`}
              >
                {i + 1} · {cell.step}
              </span>
              {cell.text ? <span className="text-[13px] leading-[1.6] text-ink">{cell.text}</span> : null}
              {cell.chips && cell.chips.length > 0 && (
                <ul className="m-0 flex list-none flex-wrap gap-1 p-0">
                  {cell.chips.map((chip) => (
                    <li key={chip} className="tag-chip">
                      {chip}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>

      {project.caseStudyUrl && (
        <a href={project.caseStudyUrl} className="self-start text-[14px] font-semibold">
          Read case study →
        </a>
      )}
    </article>
  );
}
