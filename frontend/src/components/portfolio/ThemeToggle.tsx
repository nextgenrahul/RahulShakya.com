"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import { applyTheme, readStoredTheme, readTheme, type Theme } from "@/lib/theme";
import { MoonIcon } from "./Icons";

function subscribe(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

const serverTheme = (): Theme => "light";

export default function ThemeToggle() {
  // The inline script in the root layout has already set data-theme before
  // paint. The server snapshot is "light", so hydration never mismatches;
  // React re-renders with the real value straight after.
  const theme = useSyncExternalStore(subscribe, readTheme, serverTheme);

  // React's dev Strict Mode remount can reset <html> attributes; re-apply the
  // stored choice before paint. This is a no-op in production.
  useLayoutEffect(() => {
    const stored = readStoredTheme();
    if (stored && stored !== readTheme()) applyTheme(stored, false);
  }, []);

  const next: Theme = theme === "dark" ? "light" : "dark";
  const label = `Switch to ${next} theme`;

  return (
    <button
      type="button"
      onClick={() => applyTheme(next, true)}
      aria-label={label}
      title={label}
      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink"
    >
      <MoonIcon />
    </button>
  );
}
