"use client";

import type { MouseEvent } from "react";

// Rendered Markdown. The only behaviour is the copy button on code blocks.
export function Prose({ html }: { html: string }) {
  function onClick(event: MouseEvent<HTMLDivElement>) {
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

  return <div className="prose" onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />;
}
