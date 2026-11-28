"use client";

import { useEffect, useState } from "react";
import { sky } from "@/lib/sun";

// The time at home, to the minute, and what the sun is doing there. Empty
// until the page has loaded, so the server never guesses.
export function LocalTime() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);
  if (!now) return <span className="local-time"> </span>;
  const time = new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  }).format(now);
  return (
    <span className="local-time">
      {time} in Udupi · {sky(now)}
    </span>
  );
}
