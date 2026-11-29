"use client";

import { useEffect, useSyncExternalStore } from "react";
import { ICON, Moon, Sun } from "@/components/icons";

type Theme = "light" | "dark";

const darkSystem = () => window.matchMedia("(prefers-color-scheme: dark)");
const systemTheme = (): Theme => (darkSystem().matches ? "dark" : "light");

// The theme on screen: a choice saved on <html data-theme> (set from storage
// by the script in app/layout.tsx before the first paint), or the system's.
const shown = (): Theme => {
  const chosen = document.documentElement.dataset.theme;
  return chosen === "light" || chosen === "dark" ? chosen : systemTheme();
};

// The tab's icon is the theme's print with its paper cut out. Before scripts
// run, its own media query follows the system. After, it is set here to the
// theme on screen, at the moment the theme changes: from copies held in
// memory, so the tab never waits on a download, and on a change of the
// system's theme too, so it never waits on the browser to notice. The
// framework rewrites the icon's tag on page changes, so it is put back
// whenever the head changes.
const tabIcons: Partial<Record<Theme, string>> = {};
let watchingHead = false;

function syncTabIcon() {
  const icon = document.head.querySelector<HTMLLinkElement>('link[rel="icon"][type="image/svg+xml"]');
  if (!icon) return;
  const theme = shown();
  const href = tabIcons[theme] ?? `/icon-${theme}.svg`;
  if (icon.getAttribute("href") !== href) icon.setAttribute("href", href);
}

function watchTabIcon() {
  if (watchingHead) return;
  watchingHead = true;
  new MutationObserver(syncTabIcon).observe(document.head, {
    childList: true,
    subtree: true,
    attributeFilter: ["href"],
  });
  darkSystem().addEventListener("change", syncTabIcon);
  for (const theme of ["light", "dark"] as const) {
    fetch(`/icon-${theme}.svg`)
      .then((response) => (response.ok ? response.text() : Promise.reject()))
      .then((svg) => {
        tabIcons[theme] = `data:image/svg+xml,${encodeURIComponent(svg)}`;
        syncTabIcon();
      })
      .catch(() => {});
  }
  syncTabIcon();
}

// The browser's own toolbar follows a chosen theme. This tag goes first in the
// head, ahead of the two that follow the system, which the framework rewrites
// on every page change.
function syncBrowserBar() {
  const existing = document.head.querySelector<HTMLMetaElement>("meta[data-chosen-theme]");
  if (!document.documentElement.dataset.theme) {
    existing?.remove();
    return;
  }
  const meta = existing ?? document.createElement("meta");
  meta.name = "theme-color";
  meta.dataset.chosenTheme = "";
  meta.content = getComputedStyle(document.documentElement).backgroundColor;
  document.head.prepend(meta);
}

const listeners = new Set<() => void>();
const changed = () => listeners.forEach((listener) => listener());

// While the theme is changing, the browser's toolbar waits for the end. The
// tab's icon doesn't: it changes with the switch's own icon, at the press.
let holding = false;

// A choice of null means "follow the system".
function show(choice: Theme | null) {
  const root = document.documentElement;
  if (choice) root.dataset.theme = choice;
  else delete root.dataset.theme;
  syncTabIcon();
  if (!holding) syncBrowserBar();
  changed();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // The system can change under us (an evening schedule, say), and a choice
  // made in another tab applies here too.
  const media = darkSystem();
  media.addEventListener("change", changed);
  const onStorage = (event: StorageEvent) => {
    if (event.key !== "theme" && event.key !== null) return;
    show(event.newValue === "light" || event.newValue === "dark" ? event.newValue : null);
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    media.removeEventListener("change", changed);
    window.removeEventListener("storage", onStorage);
  };
}

function store(choice: Theme | null) {
  try {
    if (choice) localStorage.setItem("theme", choice);
    else localStorage.removeItem("theme");
  } catch {
    // Storage can be blocked; the choice then lasts until the page reloads.
  }
}

let change: ViewTransition | undefined;

// The new theme spreads from the switch in a circle until it covers the
// screen. With reduced motion it fades in over the old one instead.
// data-theme-changing ("reveal" or "fade") switches on the matching styles,
// and stays until the latest change has finished.
const REVEAL_MS = 650;
const FADE_MS = 450;

// cubic-bezier(x1, y1, x2, y2) as a function of time, for keeping things the
// browser draws itself in step with an animation it runs.
function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const at = (a: number, b: number, s: number) => 3 * a * s * (1 - s) ** 2 + 3 * b * s * s * (1 - s) + s ** 3;
  return (time: number) => {
    let [low, high] = [0, 1];
    for (let i = 0; i < 24; i++) {
      const mid = (low + high) / 2;
      if (at(x1, x2, mid) < time) low = mid;
      else high = mid;
    }
    return at(y1, y2, (low + high) / 2);
  };
}
const REVEAL_EASE = [0.65, 0, 0.35, 1] as const;
const revealEase = cubicBezier(...REVEAL_EASE);
const fadeEase = cubicBezier(0.42, 0, 0.58, 1);

type Box = { left: number; top: number; right: number; bottom: number };

// How far from (x, y) the nearest and the furthest points of a box are.
function reach(x: number, y: number, box: Box) {
  const nearX = Math.max(box.left - x, 0, x - box.right);
  const nearY = Math.max(box.top - y, 0, y - box.bottom);
  const farX = Math.max(Math.abs(x - box.left), Math.abs(x - box.right));
  const farY = Math.max(Math.abs(y - box.top), Math.abs(y - box.bottom));
  return { near: Math.hypot(nearX, nearY), far: Math.hypot(farX, farY) };
}

const share = (radius: number, { near, far }: { near: number; far: number }) =>
  Math.min(1, Math.max(0, (radius - near) / Math.max(far - near, 1)));

const mix = (from: string, to: string, amount: number) =>
  amount <= 0 ? from : amount >= 1 ? to : `color-mix(in srgb, ${to} ${(amount * 100).toFixed(1)}%, ${from})`;

// The scrollbar's two colours as the browser has them, or null when they
// aren't set (then it's left alone).
const barColours = (root: HTMLElement) => {
  const [thumb, track] = getComputedStyle(root).scrollbarColor.match(/\w+\([^)]*\)|#\w+/g) ?? [];
  return thumb && track ? { thumb, track } : null;
};

function changeTo(choice: Theme | null, from: HTMLElement) {
  if (!document.startViewTransition) {
    show(choice);
    return;
  }
  const root = document.documentElement;
  const reveal = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.dataset.themeChanging = reveal ? "reveal" : "fade";

  // The page's scrollbar and the browser's toolbar sit outside the picture
  // that changes, so on their own they'd jump to the new theme on the first
  // frame. The scrollbar is held at the old colours and then changed frame by
  // frame as the circle crosses it; the toolbar waits for the end.
  const old = barColours(root);
  if (old) root.style.scrollbarColor = `${old.thumb} ${old.track}`;
  holding = true;

  const box = from.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  // Far enough to reach the furthest corner of the window.
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  // Where the scrollbar is: a strip down the right edge (overlay scrollbars
  // take no room, so assume a thin one), and its thumb.
  const page = document.documentElement;
  const width = Math.max(innerWidth - page.clientWidth, 8);
  const track = { left: innerWidth - width, right: innerWidth, top: 0, bottom: innerHeight };
  const length = Math.max((innerHeight * innerHeight) / page.scrollHeight, 24);
  const thumbTop = (scrollY / Math.max(page.scrollHeight - innerHeight, 1)) * (innerHeight - length);
  const thumb = { ...track, top: thumbTop, bottom: thumbTop + length };

  const transition = document.startViewTransition(() => show(choice));
  change = transition;

  transition.ready
    .then(() => {
      // The new colours, read with the hold lifted for a moment.
      root.style.removeProperty("scrollbar-color");
      const next = barColours(root);
      if (old) root.style.scrollbarColor = `${old.thumb} ${old.track}`;

      const circle = reveal
        ? root.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
            {
              duration: REVEAL_MS,
              easing: `cubic-bezier(${REVEAL_EASE.join(", ")})`,
              pseudoElement: "::view-transition-new(root)",
            },
          )
        : undefined;
      const began = performance.now();
      const toThumb = reach(x, y, thumb);
      const toTrack = reach(x, y, track);

      const step = () => {
        if (change !== transition || !holding || !old || !next) return;
        let thumbShare: number;
        let trackShare: number;
        if (circle) {
          // The circle's own clock, so this stays with it at any speed.
          const progress = Math.min(1, Number(circle.currentTime ?? 0) / REVEAL_MS);
          const now = revealEase(progress) * radius;
          thumbShare = share(now, toThumb);
          trackShare = share(now, toTrack);
        } else {
          thumbShare = trackShare = fadeEase(Math.min(1, (performance.now() - began) / FADE_MS));
        }
        root.style.scrollbarColor = `${mix(old.thumb, next.thumb, thumbShare)} ${mix(old.track, next.track, trackShare)}`;
        if (thumbShare < 1 || trackShare < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    })
    // A quick second switch skips this one, which is fine.
    .catch(() => {});

  transition.finished.finally(() => {
    if (change !== transition) return;
    delete root.dataset.themeChanging;
    root.style.removeProperty("scrollbar-color");
    holding = false;
    syncBrowserBar();
  });
}

// One switch in the footer between light and dark. It starts on the system's
// theme; a press overrides it, and a press back to the system's own theme
// clears the override, so the site follows the system again. Its icon is the
// theme a press goes to, and CSS picks it, so it's right before scripts load.
export function ThemeSwitch() {
  const dark = useSyncExternalStore(subscribe, () => shown() === "dark", () => false);

  // The browser bar and the tab's icon on the first page follow a saved choice.
  useEffect(() => {
    watchTabIcon();
    syncBrowserBar();
  }, []);

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const next: Theme = shown() === "dark" ? "light" : "dark";
    const choice = next === systemTheme() ? null : next;
    store(choice);
    changeTo(choice, event.currentTarget);
  };

  return (
    <button
      type="button"
      className="theme-switch"
      aria-label="Dark theme"
      aria-pressed={dark}
      title={dark ? "Switch to light" : "Switch to dark"}
      onClick={toggle}
    >
      <Moon {...ICON} className="to-dark" />
      <Sun {...ICON} className="to-light" />
    </button>
  );
}
