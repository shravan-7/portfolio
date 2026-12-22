import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, Copy, Download, Link, Moon, Sun, X } from "lucide";

// The icons the site draws, by the class name lucide gives each.
export const ICONS = {
  "arrow-left": ArrowLeft,
  "arrow-right": ArrowRight,
  "arrow-up-right": ArrowUpRight,
  check: Check,
  "chevron-down": ChevronDown,
  copy: Copy,
  download: Download,
  link: Link,
  moon: Moon,
  sun: Sun,
  x: X,
};

export type IconName = keyof typeof ICONS;

// An icon as Icon.astro draws it, written out as a string, for HTML that is
// put together as text (lib/markdown.ts).
export function iconMarkup(name: IconName, className: string) {
  const children = ICONS[name]
    .map(
      ([tag, attrs]) =>
        `<${tag} ${Object.entries(attrs)
          .map(([key, value]) => `${key}="${value}"`)
          .join(" ")}/>`,
    )
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-${name} ${className}" aria-hidden="true">${children}</svg>`;
}
