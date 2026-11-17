"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  label: string;
  // Each tag with the number of rows that carry it, most common first.
  tags: [string, number][];
  total: number;
  plural: string;
  // The query parameter that keeps the choice in the address, e.g. ?stack=Go.
  param: string;
  children: React.ReactNode;
};

// Narrows a list of rows to one tag. Rows name their tags in data-tags,
// separated by "|". Without scripts every row stays visible.
export function Filter({ label, tags, total, plural, param, children }: Props) {
  const [active, setActive] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const value = new URLSearchParams(location.search).get(param);
    if (value && tags.some(([tag]) => tag === value)) setActive(value);
  }, [param, tags]);

  useEffect(() => {
    box.current?.querySelectorAll<HTMLElement>("li[data-tags]").forEach((row) => {
      row.hidden = active !== null && !row.dataset.tags!.split("|").includes(active);
    });
  }, [active]);

  const choose = (tag: string | null) => {
    setActive(tag);
    setTouched(true);
    const url = new URL(location.href);
    if (tag) url.searchParams.set(param, tag);
    else url.searchParams.delete(param);
    history.replaceState(history.state, "", url);
  };

  const shown = active ? (tags.find(([tag]) => tag === active)?.[1] ?? 0) : total;

  return (
    <div className="filtered" ref={box} data-touched={touched ? "" : undefined}>
      <div className="filter">
        <div className="filter-tags" role="group" aria-label={label}>
          <button type="button" aria-pressed={active === null} onClick={() => choose(null)}>
            All
          </button>
          {tags.map(([tag]) => (
            <button key={tag} type="button" aria-pressed={active === tag} onClick={() => choose(tag)}>
              {tag}
            </button>
          ))}
        </div>
        <p className="filter-count" aria-live="polite">
          {shown} of {total} {plural}
        </p>
      </div>
      {children}
    </div>
  );
}

