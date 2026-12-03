"use client";

import { useEffect } from "react";

const INTERACTIVE = 'a,button,input,textarea,select,label,[role="tab"]';
const BASE =
  "position:fixed;left:0;top:0;pointer-events:none;z-index:9999;border-radius:50%;opacity:0;" +
  "transition:opacity .2s, width .25s ease, height .25s ease, margin .25s ease, background .25s ease, border-color .25s ease;";

/**
 * Dot + trailing ring that follows the mouse. Only on devices with a real
 * hovering pointer; touch and pen users keep the normal cursor. With reduced
 * motion the ring follows exactly instead of easing. Purely decorative: the
 * system cursor stays visible.
 */
export default function CustomCursor() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const make = (css: string) => {
      const el = document.createElement("div");
      el.setAttribute("aria-hidden", "true");
      el.style.cssText = BASE + css;
      document.body.appendChild(el);
      return el;
    };
    const dot = make("width:8px;height:8px;margin:-4px 0 0 -4px;background:var(--text);");
    const ring = make(
      "width:36px;height:36px;margin:-18px 0 0 -18px;border:1.5px solid var(--control);background:transparent;",
    );

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let hot = false;
    let raf = 0;

    const setHot = (next: boolean) => {
      if (next === hot) return;
      hot = next;
      ring.style.width = ring.style.height = next ? "56px" : "36px";
      ring.style.margin = next ? "-28px 0 0 -28px" : "-18px 0 0 -18px";
      ring.style.background = next
        ? "color-mix(in oklab, var(--accent) 35%, transparent)"
        : "transparent";
      ring.style.borderColor = next ? "var(--accent)" : "var(--control)";
      dot.style.width = dot.style.height = next ? "4px" : "8px";
      dot.style.margin = next ? "-2px 0 0 -2px" : "-4px 0 0 -4px";
    };

    const move = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.opacity = ring.style.opacity = "1";
      dot.style.transform = `translate(${mx}px,${my}px)`;
      const target = e.target instanceof Element ? e.target : null;
      setHot(Boolean(target?.closest(INTERACTIVE)));
    };
    const leave = () => {
      dot.style.opacity = ring.style.opacity = "0";
    };
    const down = () => {
      ring.style.transform = `translate(${rx}px,${ry}px) scale(.8)`;
    };
    const tick = () => {
      const ease = reducedQuery.matches ? 1 : 0.18;
      rx += (mx - rx) * ease;
      ry += (my - ry) * ease;
      ring.style.transform = `translate(${rx}px,${ry}px)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", move);
    document.documentElement.addEventListener("mouseleave", leave);
    window.addEventListener("mousedown", down);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
      window.removeEventListener("mousedown", down);
      dot.remove();
      ring.remove();
    };
  }, []);

  return null;
}
