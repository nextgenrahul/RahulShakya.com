import { site } from "@/content/site";
import NavHeightSync from "./NavHeightSync";
import ThemeToggle from "./ThemeToggle";

const NAV_ID = "site-nav";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function SiteNav() {
  return (
    <>
      <nav
        id={NAV_ID}
        aria-label="Main"
        className="fixed inset-x-0 top-0 z-50 border-b border-line bg-(--nav) backdrop-blur-[14px]"
      >
        <div className="mx-auto flex max-w-[1128px] flex-wrap items-center justify-between gap-4 px-6 py-3">
          <a href="#top" className="text-[15px] font-semibold text-ink hover:no-underline">
            {site.name}
          </a>
          <div className="no-scrollbar order-3 box-border flex w-full items-center [justify-content:safe_center] gap-0.5 overflow-x-auto overflow-y-hidden rounded-full border border-line bg-surface p-1 md:order-none md:w-auto">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link shrink-0 rounded-full px-3 py-1.5 text-[13px] text-muted hover:no-underline"
              >
                {link.label}
              </a>
            ))}
          </div>
          <ThemeToggle />
        </div>
      </nav>
      <NavHeightSync targetId={NAV_ID} />
      <div aria-hidden="true" style={{ height: "var(--nav-h)" }} />
    </>
  );
}
