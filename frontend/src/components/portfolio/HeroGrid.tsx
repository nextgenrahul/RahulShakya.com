import { hero } from "@/content/profile";
import { site } from "@/content/site";
import { DownloadIcon } from "./Icons";

function Dot() {
  return <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />;
}

export default function HeroGrid() {
  const hasResume = Boolean(site.resumePath);

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="grid grid-cols-1 gap-2.5 pt-6 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,.8fr)_minmax(0,.8fr)]"
    >
      <div className="card card-lift flex flex-col justify-center gap-[22px] p-6 sm:col-span-full sm:p-10 lg:col-[1/3] lg:row-[1/3]">
        <span className="eyebrow flex items-center gap-2 text-link">
          <Dot />
          {hero.eyebrow}
        </span>
        <h1 className="m-0 max-w-[14ch] text-[38px] leading-[1.02] font-semibold tracking-[-0.04em] text-balance sm:text-[48px] lg:text-[56px]">
          {hero.title}
        </h1>
        <p className="m-0 max-w-[48ch] text-[16px] leading-[1.65] text-muted">{hero.intro}</p>
        <div className="flex flex-wrap gap-2">
          <a href="#projects" className="btn-primary">
            View work →
          </a>
          <a href="#contact" className="btn-secondary">
            Contact
          </a>
        </div>
      </div>

      <div className="card card-lift flex flex-col gap-2 p-5">
        <span className="eyebrow flex items-center gap-2 text-muted">
          <Dot />
          {hero.learning.label}
        </span>
        <span className="text-[17px] leading-[1.3] font-semibold">{hero.learning.title}</span>
        <span className="text-[13px] text-muted">{hero.learning.note}</span>
      </div>

      <a
        href="#projects"
        aria-label={`${hero.featured.label}: ${hero.featured.title}. ${hero.featured.note}`}
        className="flex min-h-[210px] flex-col justify-between gap-2.5 rounded-2xl bg-feature p-5 text-on-feature hover:no-underline"
      >
        <span className="eyebrow">{hero.featured.label}</span>
        <span className="text-[30px] leading-[1.05] font-semibold tracking-[-0.03em]">
          {hero.featured.title}
        </span>
        <span className="text-[13px] leading-normal">{hero.featured.note}</span>
      </a>

      <div
        className={`card card-lift flex flex-col gap-3 px-5 py-[18px] sm:col-span-full ${
          hasResume ? "lg:col-auto" : "lg:col-[1/3]"
        }`}
      >
        <span className="eyebrow text-muted">Core stack</span>
        <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
          {hero.stack.map((item) => (
            <li key={item} className="pill-chip">
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div
        className={`card card-lift flex flex-col justify-center gap-1.5 px-5 py-[18px] ${
          hasResume ? "" : "sm:col-span-full lg:col-auto"
        }`}
      >
        <span className="text-[30px] font-semibold tracking-[-0.03em]">{hero.degree.short}</span>
        <span className="text-[13px] text-muted">{hero.degree.long}</span>
      </div>

      {site.resumePath && (
        <a
          href={site.resumePath}
          download
          className="card card-lift flex flex-col justify-center gap-1.5 px-5 py-[18px] text-ink hover:no-underline"
        >
          <DownloadIcon className="text-link" />
          <span className="text-[15px] font-semibold">Download résumé</span>
          <span className="font-mono text-[11px] text-muted">PDF</span>
        </a>
      )}
    </section>
  );
}
