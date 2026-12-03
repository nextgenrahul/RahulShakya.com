"use client";

import { useState, type ReactNode } from "react";

export interface FilterableItem {
  id: string;
  category: string;
  node: ReactNode;
}

/**
 * Filter buttons plus the project list. Cards are rendered on the server and
 * passed in; this only decides which ones are shown.
 */
export default function ProjectFilter({
  header,
  filters,
  items,
}: {
  header: ReactNode;
  filters: string[];
  items: FilterableItem[];
}) {
  const [active, setActive] = useState("All");
  const shown = items.filter((item) => active === "All" || item.category === active);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        {header}
        {filters.length > 2 && (
          <div
            role="group"
            aria-label="Filter projects"
            className="flex gap-0.5 rounded-full border border-line bg-surface p-1"
          >
            {filters.map((label) => {
              const on = label === active;
              return (
                <button
                  key={label}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(label)}
                  className={`cursor-pointer rounded-full border-none px-3 py-1.5 font-sans text-[13px] ${
                    on ? "bg-ink text-bg" : "bg-transparent text-muted"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        {`Showing ${shown.length} ${shown.length === 1 ? "project" : "projects"}`}
      </p>
      {shown.map((item) => (
        <div key={item.id} className="contents">
          {item.node}
        </div>
      ))}
    </>
  );
}
