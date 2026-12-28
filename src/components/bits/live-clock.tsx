"use client";

// Live dateline: 26 Dec 2026, 10:00:00 (visitor's clock), ticking every second.
// Hydration-safe: the server prints a neutral placeholder; the client fills it.

import { useEffect, useState } from "react";

const pad = (n: number) => String(n).padStart(2, "0");

function stamp(d: Date) {
  const date = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" }).format(d);
  return `${date}, ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

export default function LiveClock() {
  const [ts, setTs] = useState("-- --- ----, --:--:--");

  useEffect(() => {
    const tick = () => setTs(stamp(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="mono" suppressHydrationWarning>
      {ts}
    </span>
  );
}
