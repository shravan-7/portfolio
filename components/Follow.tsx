"use client";

import { useEffect, useRef } from "react";

// Tracks the pointer over a list, so a row's drawing can follow it (see
// .peek in globals.css). Only where the drawing shows: a mouse, and no ask
// for reduced motion. At most once a frame.
export function Follow({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const shows = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let last: PointerEvent | undefined;
    const place = () => {
      frame = 0;
      if (!last) return;
      const box = el.getBoundingClientRect();
      el.style.setProperty("--x", `${last.clientX - box.left}px`);
      el.style.setProperty("--y", `${last.clientY - box.top}px`);
    };
    const move = (event: PointerEvent) => {
      if (!shows.matches) return;
      last = event;
      frame ||= requestAnimationFrame(place);
    };
    el.addEventListener("pointermove", move);
    return () => {
      el.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div ref={ref} className="follow">
      {children}
    </div>
  );
}
