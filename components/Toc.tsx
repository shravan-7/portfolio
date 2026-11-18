"use client";

import { useEffect, useState } from "react";

type Entry = { id: string; text: string };

// "On this page" links. The section being read is marked as you scroll.
export function Toc({ entries }: { entries: Entry[] }) {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const headings = entries
      .map((entry) => document.getElementById(entry.id))
      .filter((el): el is HTMLElement => el !== null);
    // The current section is the last heading above the top fifth of the screen.
    // A short last section may never get that high, so the end of the page
    // counts as reaching it.
    const update = () => {
      const line = window.innerHeight * 0.2;
      let id: string | null = null;
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= line) id = heading.id;
      }
      const end = document.documentElement.scrollHeight - window.innerHeight - 2;
      if (window.scrollY > 0 && window.scrollY >= end) id = headings.at(-1)?.id ?? id;
      setCurrent(id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [entries]);

  return (
    <nav className="toc" aria-label="On this page">
      <p>On this page</p>
      <ol>
        {entries.map((entry) => (
          <li key={entry.id}>
            <a href={`#${entry.id}`} aria-current={current === entry.id ? "location" : undefined}>
              {entry.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
