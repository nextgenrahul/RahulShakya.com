"use client";

import { useEffect } from "react";

/**
 * Keeps --nav-h equal to the fixed nav's real height (it wraps to two rows
 * under 760px and can grow with font size). The CSS fallbacks in
 * globals.css cover the first paint.
 */
export default function NavHeightSync({ targetId }: { targetId: string }) {
  useEffect(() => {
    const nav = document.getElementById(targetId);
    if (!nav || typeof ResizeObserver === "undefined") return;
    const root = document.documentElement;
    const update = () => root.style.setProperty("--nav-h", `${nav.offsetHeight}px`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(nav);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--nav-h");
    };
  }, [targetId]);

  return null;
}
