/**
 * Project stories. Wording comes from the design. A field set to `null` is
 * hidden: a story cell with no text and no chips is not rendered, and a
 * project with no visible cell is not listed (its filter goes with it).
 * Never fill a field with a guess: leave it null until the real value exists.
 */

export type ProjectId = "retail-bi" | "blinkit-cleaning" | "credit-card";
export type ProjectCategory = "Power BI" | "Python" | "Cleaning";
export type StoryStep = "Problem" | "Approach" | "Tools" | "Result";

export interface StoryCell {
  step: StoryStep;
  text: string | null;
  chips?: string[];
}

export interface Project {
  id: ProjectId;
  title: string;
  tag: string;
  category: ProjectCategory;
  /** Built from a guided brief. Always labelled on the card. */
  guided: boolean;
  /** Full https URL of the repository. */
  repoUrl: string | null;
  /** URL of a written case study. The link shows only when this is set. */
  caseStudyUrl: string | null;
  cells: StoryCell[];
}

export const projects: Project[] = [
  {
    id: "retail-bi",
    title: "Retail BI Dashboard",
    tag: "Power BI",
    category: "Power BI",
    guided: false,
    repoUrl: null,
    caseStudyUrl: null,
    cells: [
      { step: "Problem", text: null },
      {
        step: "Approach",
        text: "Built a star schema in Power BI and wrote DAX measures, including time intelligence.",
      },
      { step: "Tools", text: "", chips: ["Power BI", "DAX", "Star schema"] },
      { step: "Result", text: null },
    ],
  },
  {
    id: "blinkit-cleaning",
    title: "Blinkit Data Cleaning",
    tag: "Data cleaning",
    category: "Cleaning",
    guided: false,
    repoUrl: null,
    caseStudyUrl: null,
    cells: [
      { step: "Problem", text: null },
      { step: "Approach", text: null },
      { step: "Tools", text: null },
      { step: "Result", text: null },
    ],
  },
  {
    id: "credit-card",
    title: "Credit Card Case Study",
    tag: "Python",
    category: "Python",
    guided: true,
    repoUrl: null,
    caseStudyUrl: null,
    cells: [
      { step: "Problem", text: null },
      {
        step: "Approach",
        text: "Exploratory analysis with Python and pandas, following a guided brief.",
      },
      { step: "Tools", text: "", chips: ["Python", "pandas"] },
      { step: "Result", text: null },
    ],
  },
];

export const STEP_NUMBER: Record<StoryStep, number> = {
  Problem: 1,
  Approach: 2,
  Tools: 3,
  Result: 4,
};

export function isCellVisible(cell: StoryCell): boolean {
  return Boolean(cell.text) || (cell.chips?.length ?? 0) > 0;
}

export function visibleProjects(): Project[] {
  return projects.filter((p) => p.cells.some(isCellVisible));
}

export function isProjectVisible(id: ProjectId): boolean {
  return visibleProjects().some((p) => p.id === id);
}

export const FILTER_ORDER: ReadonlyArray<"All" | ProjectCategory> = [
  "All",
  "Power BI",
  "Python",
  "Cleaning",
];
