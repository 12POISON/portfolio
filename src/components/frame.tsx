"use client";

import Link from "next/link";
import { store, useMotionOn, useScrolled } from "@/lib/animation/motion-store";
import { OWNER } from "@/lib/content";

// Masthead strip: handle at the left, coordinates and controls at the right.
// The handle is the only public identity; the legal name never renders.

export default function Frame() {
  const scrolled = useScrolled();
  const motionOn = useMotionOn();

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
