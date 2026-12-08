"use client";

import { useEffect, useRef, useState } from "react";
import { store, useMotionOn, useScrolled } from "@/lib/animation/motion-store";
import { OWNER } from "@/lib/content";

// Edge-aligned top bar — meta on the left, actions on the right.
// THE TOP-LEFT CARRIES NO LOGO BY DESIGN: no name, ever (handle wordmark
// stays as plain text at the right edge group, as before).
// Triple-click the clock → error easter egg.

const IST = "Asia/Kolkata";

export default function Frame() {
  const scrolled = useScrolled();
  const motionOn = useMotionOn();
  const [clock, setClock] = useState("--:--:--");
  const clicks = useRef<{ n: number; t: number }>({ n: 0, t: 0 });

  useEffect(() => {
    const tick = () =>
      setClock(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: IST,
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }).format(new Date())
      );
    tick();
    const iv = window.setInterval(tick, 1000);
    return () => window.clearInterval(iv);
  }, []);

  const onClock = () => {
    const now = Date.now();
    clicks.current = now - clicks.current.t < 600 ? { n: clicks.current.n + 1, t: now } : { n: 1, t: now };
    if (clicks.current.n >= 3) {
      clicks.current = { n: 0, t: 0 };
      window.dispatchEvent(new CustomEvent("wj:egg", { detail: "clock" }));
    }
  };

  const pct = String(Math.min(100, Math.round(scrolled * 100))).padStart(2, "0");

  return (
    <header className="hud-frame">
      <span className="hud-slot hud-bl mono">
        <span className="nav-coords">{OWNER.hud.coords}</span>
        <button type="button" className="hud-btn mono" data-hover onClick={onClock} aria-label="local time">
          IST {clock}
        </button>
        <span className="nav-pct" aria-hidden="true">{pct}%</span>
      </span>

      <span className="hud-slot hud-br mono">
        <span>{OWNER.hud.version}</span>
        <span>{OWNER.handle}</span>
      </span>

      <span className="hud-slot hud-tr">
        <a className="hud-btn mono" data-hover href={`mailto:${OWNER.email}`}>
          Email
        </a>
        <button type="button" className="hud-btn mono" data-hover onClick={() => store.setMenu(true)}>
          Index
        </button>
        <button
          type="button"
          className="hud-btn mono"
          data-hover
          aria-pressed={motionOn}
          onClick={() => store.toggleMotion()}
        >
          Motion {motionOn ? "on" : "off"}
        </button>
      </span>
    </header>
  );
}
