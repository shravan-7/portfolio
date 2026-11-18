"use client";

import { useEffect } from "react";
import { ICON, Moon, Sun } from "@/components/icons";

const BAR_COLOURS = { dark: "#0a0b0a", light: "#f7f8f3" };
type Theme = keyof typeof BAR_COLOURS;

const systemTheme = (): Theme => (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");

// The browser's own toolbar follows the chosen theme too.
function syncBrowserBar(chosen: string | undefined) {
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
    const own: Theme = meta.media.includes("light") ? "light" : "dark";
    meta.content = BAR_COLOURS[(chosen as Theme) ?? own];
  });
}

function setTheme(theme: Theme) {
  const root = document.documentElement;
  // Choosing what the system already asks for goes back to following it.
  const chosen = theme === systemTheme() ? undefined : theme;
  if (chosen) root.dataset.theme = chosen;
  else delete root.dataset.theme;
  syncBrowserBar(chosen);
  try {
    if (chosen) localStorage.setItem("theme", chosen);
    else localStorage.removeItem("theme");
  } catch {
    // Storage can be blocked; the choice then lasts until the page reloads.
  }
}

// Switches between light and dark. CSS decides which icon and label show, so
// the button is right before scripts load and when the system theme changes.
// `row` is the labelled version inside the phone menu.
export function ThemeToggle({ row = false }: { row?: boolean }) {
  useEffect(() => syncBrowserBar(document.documentElement.dataset.theme), []);

  const toggle = () => {
    const root = document.documentElement;
    const current = (root.dataset.theme as Theme | undefined) ?? systemTheme();
    const next: Theme = current === "dark" ? "light" : "dark";
    if (document.startViewTransition) document.startViewTransition(() => setTheme(next));
    else setTheme(next);
  };

  return (
    <button
      type="button"
      className={row ? "theme-toggle theme-row" : "theme-toggle theme-bar"}
      aria-label={row ? undefined : "Switch between light and dark"}
      onClick={toggle}
    >
      <span className="to-light">
        <Sun {...ICON} />
        {row && "Light mode"}
      </span>
      <span className="to-dark">
        <Moon {...ICON} />
        {row && "Dark mode"}
      </span>
    </button>
  );
}
