"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { Check, Copy, ICON } from "@/components/icons";

const STATES = {
  idle: { label: "Copy address", announcement: "" },
  copied: { label: "Copied", announcement: "Email address copied" },
  failed: { label: "Copy failed", announcement: "Could not copy the email address" },
};

type State = keyof typeof STATES;

// For visitors whose email opens in a browser tab, where a mailto link does
// nothing: copies the address instead. All three labels share one grid cell,
// so the button keeps the width of the longest.
export function CopyEmail() {
  const [state, setState] = useState<State>("idle");
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = () => {
    const show = (next: State) => {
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
    <>
      <button type="button" className="button ghost" onClick={copy}>
        {state === "copied" ? <Check {...ICON} /> : <Copy {...ICON} />}
        <span className="swap">
          {(Object.keys(STATES) as State[]).map((key) => (
            <span key={key} data-on={key === state ? "" : undefined}>
              {STATES[key].label}
            </span>
          ))}
        </span>
      </button>
      <span className="visually-hidden" role="status">
        {STATES[state].announcement}
      </span>
    </>
  );
}
