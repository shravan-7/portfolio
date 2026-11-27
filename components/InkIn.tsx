"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// The ink layer of each drawing arrives last: its strokes draw in once, as the
// drawing scrolls into view. Without scripts, or with reduced motion, the
// drawings are simply there (see [data-ink] in globals.css).
export function InkIn() {
  const pathname = usePathname();

  useEffect(() => {
    const drawings = document.querySelectorAll<HTMLElement | SVGElement>("[data-ink]:not([data-inked])");
    if (!("IntersectionObserver" in window)) {
      drawings.forEach((el) => el.setAttribute("data-inked", ""));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-inked", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    drawings.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
