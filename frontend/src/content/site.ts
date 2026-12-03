/**
 * Site-wide facts. A field set to `null` is not shown anywhere on the page:
 * fill it in and the matching button or line appears.
 */
export interface SiteConfig {
  name: string;
  url: string;
  role: string;
  location: string;
  email: string;
  /** Full https URL of the GitHub profile. */
  githubUrl: string | null;
  /** Full https URL of the LinkedIn profile. */
  linkedinUrl: string | null;
  /** Path of the résumé PDF inside /public, e.g. "/rahul-shakya-resume.pdf". */
  resumePath: string | null;
  twitterHandle: string | null;
}

export const site: SiteConfig = {
  name: "Rahul Shakya",
  url: "https://rahulshakya.com",
  role: "Data Analyst",
  location: "Gurugram, India",
  email: "rahulshakya7685@gmail.com",
  githubUrl: null,
  linkedinUrl: null,
  resumePath: null,
  twitterHandle: "@nextgenrahul",
};

export const seo = {
  title: "Rahul Shakya — Data Analyst",
  description:
    "Data Analyst in Gurugram, India. I take a business question and messy data, clean it, model it and turn it into a clear finding and a recommendation, working in SQL, Python and Power BI.",
  shortDescription:
    "Data Analyst working in SQL, Python and Power BI. Open to Data Analyst and BI Analyst roles.",
  keywords: [
    "Rahul Shakya",
    "Data Analyst",
    "BI Analyst",
    "Power BI",
    "DAX",
    "SQL",
    "Python",
    "pandas",
    "Data Analyst Gurugram",
  ],
};
