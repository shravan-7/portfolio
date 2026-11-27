"use client";

import { useEffect, useRef, useState } from "react";

// The last words of the home page's headline, one span per letter, so
// pointing at them takes them apart a little. On a touch screen a tap does
// it, and they settle back on their own. Each letter's drift is fixed, not
// random, so the server and the browser agree. The letters stay real text,
// so the heading reads and copies as the words it is.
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
      {[...text].map((ch, i) => {
        const dx = ((i * 37) % 11) - 5;
        const dy = ((i * 53) % 13) - 7;
        const r = ((i * 71) % 17) - 8;
        return (
          <span
            key={i}
            style={{ "--dx": `${dx * 0.04}em`, "--dy": `${dy * 0.035}em`, "--r": `${r * 1.4}deg` } as React.CSSProperties}
          >
            {ch === " " ? " " : ch}
          </span>
        );
      })}
    </span>
  );
}
