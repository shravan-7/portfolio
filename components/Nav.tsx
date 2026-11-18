"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ICON, Menu, X } from "@/components/icons";

const LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Résumé" },
];

export function Nav() {
  const pathname = usePathname();
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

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

  // On phones the links sit behind a menu button. It closes on navigation,
  // on Escape (returning focus to the button), and on a tap or keyboard focus
  // outside the header, so it never covers what is focused.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onOutside = (event: Event) => {
      if (!toggle.current?.closest("header")?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
    };
  }, [open]);

  return (
    <>
      {/* Before the links, so Tab moves from the button into the open menu. */}
      <button
        ref={toggle}
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="main-nav"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X {...ICON} size={20} /> : <Menu {...ICON} size={20} />}
        <span className="visually-hidden">Menu</span>
      </button>
      <nav aria-label="Main" id="main-nav" ref={nav} data-open={open ? "" : undefined}>
        {LINKS.map((link) => (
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
