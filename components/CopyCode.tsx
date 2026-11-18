"use client";

import { useEffect, useRef } from "react";

// Makes the Copy button on every code block work, and announces the result.
export function CopyCode() {
  const status = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const button = (event.target as HTMLElement).closest<HTMLButtonElement>("button.copy");
      const code = button?.parentElement?.querySelector("pre");
      if (!button || !code) return;

      const done = (label: string, announcement: string) => {
        button.textContent = label;
        if (status.current) status.current.textContent = announcement;
        window.setTimeout(() => {
          button.textContent = "Copy";
          if (status.current) status.current.textContent = "";
        }, 1600);
      };
      navigator.clipboard.writeText(code.textContent ?? "").then(
        () => done("Copied", "Code copied"),
        () => {
          // No clipboard access: select the code so it can be copied by hand.
          window.getSelection()?.selectAllChildren(code);
          done("Selected", "Could not copy, so the code is selected instead");
        },
      );
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return <p className="visually-hidden" role="status" ref={status} />;
}
