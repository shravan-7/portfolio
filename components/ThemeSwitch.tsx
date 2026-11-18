"use client";

import { useEffect, useState } from "react";
import { ICON, Monitor, Moon, Sun } from "@/components/icons";

const BAR_COLOURS = { dark: "#0a0b0a", light: "#f8f6f2" };
const OPTIONS = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "System", Icon: Monitor },
] as const;

type Choice = (typeof OPTIONS)[number]["value"];

// The browser's own toolbar follows the chosen theme too.
function syncBrowserBar(choice: Choice) {
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
    const own = meta.media.includes("light") ? "light" : "dark";
    meta.content = BAR_COLOURS[choice === "system" ? own : choice];
  });
}

function applyChoice(choice: Choice) {
  const root = document.documentElement;
  if (choice === "system") delete root.dataset.theme;
  else root.dataset.theme = choice;
  syncBrowserBar(choice);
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
  }, []);

  const choose = (next: Choice) => {
    setChoice(next);
    if (document.startViewTransition) document.startViewTransition(() => applyChoice(next));
    else applyChoice(next);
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
