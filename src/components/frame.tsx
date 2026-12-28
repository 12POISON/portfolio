"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { store, useMotionOn, useScrolled } from "@/lib/animation/motion-store";
import { OWNER } from "@/lib/content";

// Masthead strip: handle at the left, dateline facts and controls at the right.
// The handle is the only public identity; the legal name never renders.
// Triple-click the clock fires the clock easter egg.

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
    <header className="mast-bar">
      <div className="mast-inner">
        <div className="mast-left">
          <Link className="masthead-mark" href="/" data-hover>
            {OWNER.handle}
          </Link>
          <span className="mast-coords">{OWNER.hud.coords}</span>
        </div>

        <div className="mast-right">
          <button type="button" className="mast-btn mast-clock" data-hover onClick={onClock} aria-label="local time">
            IST {clock}
          </button>
          <span className="mast-pct" aria-hidden="true">
            {pct}%
          </span>
          <a className="mast-btn mast-email" data-hover href={`mailto:${OWNER.email}`}>
            Email
          </a>
          <button type="button" className="mast-btn mast-index" data-hover onClick={() => store.setMenu(true)}>
            Index
          </button>
          <button
            type="button"
            className="mast-btn mast-motion"
            data-hover
            aria-pressed={motionOn}
            onClick={() => store.toggleMotion()}
          >
            Motion {motionOn ? "on" : "off"}
          </button>
        </div>
      </div>
    </header>
  );
}
