import { site } from "@/content/site";

export default function SiteFooter() {
  return (
    <footer className="flex flex-wrap justify-between gap-4 border-t border-line pt-6 pb-10 text-[12px] text-muted">
      <span>
        © 2026 {site.name} · {site.location}
      </span>
      <a href="#top" className="font-mono text-muted">
        Back to top ↑
      </a>
    </footer>
  );
}
