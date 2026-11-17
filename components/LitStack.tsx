"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Lights the layer dots one after another. Lists marked in the HTML light as
// the page arrives; every other list lights when it scrolls into view.
export function LitStack() {
  const pathname = usePathname();

  useEffect(() => {
    let opening = true;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const list = entry.target as HTMLElement;
          if (!entry.isIntersecting) {
            // Marked for arrival but off screen: hold it until it is seen.
            if (opening && list.hasAttribute("data-lit")) {
              list.removeAttribute("data-lit");
              list.style.removeProperty("--lit-base");
            }
            continue;
          }
          if (!opening) list.setAttribute("data-lit", "");
          observer.unobserve(list);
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
