"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Marks the section being read in the story's "On this page" list: the last
// heading that has passed the upper third of the window, or the last one once
// the page is scrolled to the end. Without scripts the list is just links.
export function ContentsSpy() {
  // Going from one story to the next keeps this mounted, so start over.
  const pathname = usePathname();

  useEffect(() => {
    const links = [...document.querySelectorAll<HTMLAnchorElement>(":is(.contents, .contents-fold) a[href^='#']")];
    const headings = [...new Set(links.map((a) => a.hash.slice(1)))]
      .map((id) => document.getElementById(id))
      .filter((h): h is HTMLElement => h !== null);
    if (headings.length === 0) return;

    let frame = 0;
    const mark = () => {
      frame = 0;
      const line = innerHeight / 3;
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      let current = atEnd ? headings[headings.length - 1] : null;
      if (!current) {
        for (const heading of headings) {
          if (heading.getBoundingClientRect().top > line) break;
          current = heading;
        }
      }
      for (const link of links) {
        if (current && link.hash === `#${current.id}`) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(mark);
    };

    mark();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, [pathname]);

  return null;
}
