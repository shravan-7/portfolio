"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Résumé" },
];

// The Blog link only shows once something is published.
export function Nav({ blog }: { blog: boolean }) {
  const pathname = usePathname();
  const nav = useRef<HTMLElement>(null);

  // One underline that slides to the current section. Without scripts each
  // link keeps its own underline instead.
  useEffect(() => {
    const el = nav.current;
    if (!el) return;
    const place = () => {
      const current = el.querySelector<HTMLElement>("[aria-current]");
      if (current) {
        el.style.setProperty("--mark-x", `${current.offsetLeft}px`);
        el.style.setProperty("--mark-w", `${current.offsetWidth}`);
      }
      // Wait a frame before showing it, so it never slides in from the edge.
      requestAnimationFrame(() => (el.dataset.mark = current ? "on" : "off"));
    };
    place();
    const resize = new ResizeObserver(place);
    resize.observe(el);
    return () => resize.disconnect();
  }, [pathname]);

  return (
    <>
      <nav aria-label="Main" ref={nav}>
        {LINKS.filter((link) => blog || link.href !== "/blog").map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={pathname.startsWith(link.href) ? "page" : undefined}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <Link
        className="button small"
        href="/contact"
        aria-current={pathname.startsWith("/contact") ? "page" : undefined}
      >
        Contact
      </Link>
    </>
  );
}
