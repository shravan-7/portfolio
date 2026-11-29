"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { Arrow } from "@/components/Arrow";

// Each page and the paths that count as part of it.
const LINKS = [
  { href: "/work", label: "Work", also: [] },
  { href: "/notes", label: "Notes", also: ["/til"] },
  { href: "/about", label: "About", also: ["/uses", "/shaped"] },
];

// Three pages and the one action. On a wide screen they sit in a row. On a
// phone they fold into a small card under a Menu button, so the header stays
// one line; without scripts they show in a row there too.
export function Nav() {
  const pathname = usePathname();
  // The menu is open on the page it was opened on, so moving to another page
  // closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const navRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closing = useRef<Animation | null>(null);

  // The card fades out the way it came in, and the page comes back with it;
  // then the menu closes. With reduced motion it closes at once.
  const close = () => {
    const nav = navRef.current;
    const card = nav?.querySelector<HTMLElement>(".nav-links");
    if (!nav || !card || closing.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOpenOn(null);
      return;
    }
    nav.dataset.closing = "";
    closing.current = card.animate([{ opacity: 1, scale: 1 }, { opacity: 0, scale: 0.96 }], {
      duration: 150,
      easing: "cubic-bezier(0.4, 0, 1, 1)",
      fill: "forwards",
    });
    closing.current.onfinish = () => setOpenOn(null);
  };

  // Once closed, the fade's hold is let go, ready for the next opening.
  useEffect(() => {
    if (open) return;
    closing.current?.cancel();
    closing.current = null;
    delete navRef.current?.dataset.closing;
  }, [open]);

  // Escape, a tap anywhere else, or a screen grown past phone width closes
  // it. While it is open, the page it covers is out of reach, so Tab stays
  // in the menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      buttonRef.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) close();
    };
    const phone = window.matchMedia("(max-width: 39.999rem)");
    const onResize = () => {
      if (!phone.matches) setOpenOn(null);
    };
    const covered = document.querySelectorAll<HTMLElement>("main, body > footer");
    covered.forEach((el) => (el.inert = true));
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    phone.addEventListener("change", onResize);
    return () => {
      covered.forEach((el) => (el.inert = false));
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      phone.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <nav aria-label="Main" className="nav" ref={navRef} data-open={open ? "" : undefined}>
      <button
        ref={buttonRef}
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="nav-links"
        onClick={() => (open ? close() : setOpenOn(pathname))}
      >
        {/* Both words share one cell, so the pill keeps its width. */}
        <span className="nav-pill">
          <span className="swap">
            <span data-on={open ? undefined : ""}>Menu</span>
            <span data-on={open ? "" : undefined}>Close</span>
          </span>
        </span>
      </button>
      <div id="nav-links" className="nav-links">
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={[link.href, ...link.also].some((path) => pathname.startsWith(path)) ? "page" : undefined}
            onClick={() => setOpenOn(null)}
          >
            {link.label}
          </Link>
        ))}
        {/* To the section with the address, where it can be read and copied, rather than
            a mailto link, which does nothing where no mail app is set up. */}
        <Link className="nav-write" href="/about#work-with-me" onClick={() => setOpenOn(null)}>
          Write to me <Arrow />
        </Link>
        <p className="nav-email">{site.email}</p>
      </div>
    </nav>
  );
}
