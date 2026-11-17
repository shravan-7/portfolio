"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { Check, Copy, ICON } from "@/components/icons";

// For visitors whose email opens in a browser tab, where a mailto link does
// nothing: copies the address instead.
export function CopyEmail() {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = () => {
    const show = (next: typeof state) => {
      setState(next);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setState("idle"), 2000);
    };
    navigator.clipboard.writeText(site.email).then(
      () => show("copied"),
      () => show("failed"),
    );
  };

  return (
    <button type="button" className="button ghost copy-email" onClick={copy} aria-live="polite">
      {state === "copied" ? <Check {...ICON} /> : <Copy {...ICON} />}
      {state === "copied" ? "Copied" : state === "failed" ? "Copy failed" : "Copy address"}
    </button>
  );
}
