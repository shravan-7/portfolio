"use client";

import { useEffect } from "react";

// Makes the Copy button on every code block work.
export function CopyCode() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const button = (event.target as HTMLElement).closest<HTMLButtonElement>("button.copy");
      const code = button?.parentElement?.querySelector("pre");
      if (!button || !code) return;

      const done = (label: string) => {
        button.textContent = label;
        window.setTimeout(() => (button.textContent = "Copy"), 1600);
      };
      navigator.clipboard.writeText(code.textContent ?? "").then(
        () => done("Copied"),
        () => {
          // No clipboard access: select the code so it can be copied by hand.
          window.getSelection()?.selectAllChildren(code);
          done("Selected");
        },
      );
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
