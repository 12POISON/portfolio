"use client";

import { useState } from "react";

// Infinite marquee — pure CSS animation, pauses on hover, on focus and
// from its own visible pause control (gate 18: loops past 5s carry one).

const ROW: React.CSSProperties = {
  ["--dur" as string]: "s",
};

export default function Marquee({
  items,
  duration = 28,
  reverse = false,
  className = "",
}: {
  items: string[];
  duration?: number;
  reverse?: boolean;
  className?: string;
}) {
  const [paused, setPaused] = useState(false);
  // doubled content for a seamless -50% loop (aria-hidden on the twin)
  const strip = (hidden: boolean) => (
    <span className="marquee-strip" aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <span className="marquee-item mono" key={i}>
          {t}
          <span className="marquee-sep">/</span>
        </span>
      ))}
    </span>
  );
  return (
    <div
      className={`marquee ${paused ? "is-paused" : ""} ${className}`}
      style={{ ...ROW, ["--dur" as string]: `${duration}s`, ["--dir" as string]: reverse ? "reverse" : "normal" }}
    >
      <div className="marquee-track">
        {strip(false)}
        {strip(true)}
      </div>
      <button
        type="button"
        className="marquee-pause mono"
        data-hover
        aria-pressed={paused}
        aria-label={paused ? "Play marquee" : "Pause marquee"}
        onClick={() => setPaused((p) => !p)}
      >
        {paused ? "Play" : "Pause"}
      </button>
    </div>
  );
}
