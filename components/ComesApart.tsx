"use client";

import { useEffect, useRef, useState } from "react";

// The last words of the home page's headline, one span per letter, so
// pointing at them takes them apart a little. On a touch screen a tap does
// it, and they settle back on their own. Each letter's drift is fixed, not
// random, so the server and the browser agree. They spread rightward a
// little as they drift, so none runs into its neighbour. The letters stay
// real text, so the heading copies as the words it is; the heading carries
// its own name for screen readers, which would read the letters one by one.
export function ComesApart({ text }: { text: string }) {
  const [apart, setApart] = useState(false);
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const tap = (event: React.PointerEvent) => {
    // A mouse has hover for this.
    if (event.pointerType === "mouse") return;
    setApart(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setApart(false), 1500);
  };

  return (
    <span className="apart" data-apart={apart ? "" : undefined} onPointerDown={tap}>
      {[...text].map((ch, i, all) => {
        const spread = (i / (all.length - 1)) * 0.4;
        const dx = ((i * 37) % 11) - 5;
        const dy = ((i * 53) % 13) - 7;
        const r = ((i * 71) % 17) - 8;
        return (
          <span
            key={i}
            style={{ "--dx": `${spread + dx * 0.006}em`, "--dy": `${dy * 0.035}em`, "--r": `${r}deg` } as React.CSSProperties}
          >
            {ch === " " ? " " : ch}
          </span>
        );
      })}
    </span>
  );
}
