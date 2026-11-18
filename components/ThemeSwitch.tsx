"use client";

import { useEffect, useState } from "react";
import { ICON, Monitor, Moon, Sun } from "@/components/icons";

const OPTIONS = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "System", Icon: Monitor },
] as const;

type Choice = (typeof OPTIONS)[number]["value"];

// The browser's own toolbar follows a chosen theme. This tag goes first in the
// head, ahead of the two that follow the system, which the framework rewrites
// on every page change.
function syncBrowserBar(choice: Choice) {
  const existing = document.head.querySelector<HTMLMetaElement>("meta[data-chosen-theme]");
  if (choice === "system") {
    existing?.remove();
    return;
  }
  const meta = existing ?? document.createElement("meta");
  meta.name = "theme-color";
  meta.dataset.chosenTheme = "";
  meta.content = getComputedStyle(document.documentElement).backgroundColor;
  document.head.prepend(meta);
}

function showChoice(choice: Choice) {
  const root = document.documentElement;
  if (choice === "system") delete root.dataset.theme;
  else root.dataset.theme = choice;
  syncBrowserBar(choice);
}

function storeChoice(choice: Choice) {
  try {
    if (choice === "system") localStorage.removeItem("theme");
    else localStorage.setItem("theme", choice);
  } catch {
    // Storage can be blocked; the choice then lasts until the page reloads.
  }
}

// Light, dark or system, in the footer. System is the default. The highlight
// comes from CSS reading data-theme, so it is right before scripts load.
export function ThemeSwitch() {
  const [choice, setChoice] = useState<Choice>("system");

  useEffect(() => {
    const saved = (document.documentElement.dataset.theme as Choice | undefined) ?? "system";
    setChoice(saved);
    syncBrowserBar(saved);

    // A choice made in another tab applies here too.
    const onStorage = (event: StorageEvent) => {
      if (event.key !== "theme" && event.key !== null) return;
      const next = event.newValue === "light" || event.newValue === "dark" ? event.newValue : "system";
      setChoice(next);
      showChoice(next);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const choose = (next: Choice) => {
    setChoice(next);
    storeChoice(next);
    if (document.startViewTransition) document.startViewTransition(() => showChoice(next));
    else showChoice(next);
  };

  return (
    <fieldset className="theme-switch">
      <legend className="visually-hidden">Colour theme</legend>
      {OPTIONS.map(({ value, label, Icon }) => (
        <label key={value} data-option={value} title={label}>
          <input
            type="radio"
            name="theme"
            value={value}
            aria-label={label}
            checked={choice === value}
            onChange={() => choose(value)}
          />
          <Icon {...ICON} />
        </label>
      ))}
    </fieldset>
  );
}
