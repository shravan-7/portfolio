"use client";

import { useEffect, useState } from "react";

// The time at home, to the minute. Empty until the page has loaded, so the
// server never guesses.
export function LocalTime() {
  const [now, setNow] = useState("");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      timeZone: "Asia/Kolkata",
    });
    const tick = () => setNow(format.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="local-time">{now ? `${now} in Udupi` : " "}</span>;
}
