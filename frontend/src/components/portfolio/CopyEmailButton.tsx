"use client";

import { useEffect, useRef, useState } from "react";

type Status = "idle" | "copied" | "failed";

async function writeToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Permission denied or insecure context: try the older method below.
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

/** Selects the address on the page so the visitor can copy it by hand. */
function selectText(id: string) {
  const node = document.getElementById(id);
  const selection = window.getSelection();
  if (!node || !selection) return;
  const range = document.createRange();
  range.selectNodeContents(node);
  selection.removeAllRanges();
  selection.addRange(range);
}

export default function CopyEmailButton({ email, targetId }: { email: string; targetId: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  async function copy() {
    const ok = await writeToClipboard(email);
    if (!ok) selectText(targetId);
    setStatus(ok ? "copied" : "failed");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), ok ? 1600 : 4000);
  }

  const label = status === "copied" ? "Copied ✓" : status === "failed" ? "Press Ctrl+C to copy" : "Copy";

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={status === "idle" ? "Copy email address" : undefined}
        className="cursor-pointer rounded-lg border border-[rgba(31,42,51,.35)] bg-transparent px-2.5 py-1.5 font-sans text-[12px] font-medium text-on-feature"
      >
        {label}
      </button>
      <span className="sr-only" role="status">
        {status === "copied"
          ? "Email address copied."
          : status === "failed"
            ? "Could not copy automatically. The address is selected; press Control C or Command C to copy it."
            : ""}
      </span>
    </>
  );
}
