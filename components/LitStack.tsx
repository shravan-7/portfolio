"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Lights the layer dots one after another as a list scrolls into view.
// Lists already on screen when the page opens stay as they are.
export function LitStack() {
  const pathname = usePathname();

  useEffect(() => {
    let opening = true;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (!opening) entry.target.setAttribute("data-lit", "");
          observer.unobserve(entry.target);
        }
        opening = false;
      },
      { threshold: 0.5 },
    );
    document
      .querySelectorAll(".marks, .layers, .pairs.layered")
      .forEach((list) => observer.observe(list));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
