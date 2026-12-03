import type { ProjectId } from "./projects";

/** Page copy from the design. `null` fields are hidden. */

export const hero = {
  eyebrow: "Data Analyst · Open to opportunities",
  title: "I turn messy data into decisions people can act on.",
  intro:
    "I take a business question and messy data, clean it, model it and turn it into a clear finding and a recommendation, working in SQL, Python and Power BI.",
  learning: {
    label: "Currently learning",
    title: "Microsoft SQL Server (T-SQL)",
    note: "Self-study · in progress",
  },
  featured: {
    label: "Featured project",
    title: "Retail BI Dashboard",
    /** Shown on the tile. Replace with the key finding once it exists. */
    note: "Power BI · DAX · star schema",
    projectId: "retail-bi" as ProjectId,
  },
  stack: ["SQL", "Power BI", "DAX", "Python", "pandas", "NumPy", "Star schema", "ETL"],
  degree: { short: "BCA", long: "Bachelor of Computer Applications" },
};

export const about = {
  eyebrow: "01 / About",
  heading: "Clear answers from messy data.",
  lead: "I'm Rahul, a BCA graduate based in Gurugram, India. I like the part of analysis where a vague question becomes a specific one, and a messy table becomes something a manager can act on.",
  body: "I work with Python (pandas, NumPy, Matplotlib, Seaborn), SQL and Power BI, and I'm learning Microsoft SQL Server. I'm looking for my first role as a Data Analyst or BI Analyst.",
};

export interface FocusArea {
  n: string;
  title: string;
  text: string;
  /** Sentence pointing to a project. Shown only while that project is listed. */
  evidence: { projectId: ProjectId; sentence: string } | null;
}

export const focusAreas: FocusArea[] = [
  {
    n: "01",
    title: "Data cleaning",
    text: "Fixing raw records before any analysis.",
    evidence: {
      projectId: "blinkit-cleaning",
      sentence: "Seen in the Blinkit Data Cleaning project.",
    },
  },
  {
    n: "02",
    title: "Data modelling & BI",
    text: "Star schema and DAX measures in Power BI.",
    evidence: { projectId: "retail-bi", sentence: "Seen in the Retail BI Dashboard." },
  },
  {
    n: "03",
    title: "Exploratory analysis",
    text: "Exploring data with Python and pandas.",
    evidence: {
      projectId: "credit-card",
      sentence: "Seen in the Credit Card Case Study (guided).",
    },
  },
];

export interface SkillGroup {
  title: string;
  tag: string;
  text: string;
  items: string[];
}

export const skillsSection = { eyebrow: "02 / Skills", heading: "What I work with" };

export const skillGroups: SkillGroup[] = [
  {
    title: "Data visualisation",
    tag: "Visualise",
    text: "Dashboards and charts that answer one question each.",
    items: ["Power BI", "DAX", "Matplotlib", "Seaborn"],
  },
  {
    title: "Databases & languages",
    tag: "Query",
    text: "Querying, cleaning and shaping data.",
    items: ["SQL", "Python", "pandas", "NumPy"],
  },
  {
    title: "Data methodology",
    tag: "Process",
    text: "From raw extract to a model people can use.",
    items: ["ETL", "Data cleaning", "Star schema modelling", "Exploratory analysis"],
  },
  {
    title: "Currently learning",
    tag: "In progress",
    text: "Not yet used in a finished project.",
    items: ["Microsoft SQL Server", "T-SQL"],
  },
];

export const projectsSection = { eyebrow: "03 / Projects", heading: "Selected work" };

export interface TimelineEntry {
  title: string;
  org: string | null;
  when: string | null;
  text: string;
  chips: string[];
  /** Ongoing entries get a hollow dot. */
  ongoing: boolean;
}

export const educationSection = {
  eyebrow: "04 / Education",
  heading: "Education & learning",
};

export const timeline: TimelineEntry[] = [
  {
    title: "Microsoft SQL Server (T-SQL)",
    org: "Self-study",
    when: "Ongoing",
    text: "Learning T-SQL to work with SQL Server databases.",
    chips: ["T-SQL", "SQL Server"],
    ongoing: true,
  },
  {
    title: "Bachelor of Computer Applications (BCA)",
    org: null,
    when: null,
    text: "Undergraduate degree in computer applications.",
    chips: [],
    ongoing: false,
  },
];

export const contact = {
  eyebrow: "05 / Contact",
  heading: "Hiring for a data role?",
  text: "I'm looking for my first Data Analyst or BI role. Send a message or email me directly.",
};
