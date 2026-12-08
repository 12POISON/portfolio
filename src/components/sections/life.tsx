"use client";

import { useRef, useState } from "react";
import ChapHead from "@/components/bits/chap-head";

// 06 — LIFE: one artifact — the human-evolution clip, quantized to true 1-bit
// in real time (grayscale → #wj-onebit SVG filter defined in layout.tsx).
// No panel chrome, no caption: the video fills its frame edge to edge and
// loops, with a visible pause control (gate 18) and a poster frame (28b).
// Deliberate beat: "data is cold, I am not."

export default function Life() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
    } else {
      v.pause();
    }
  };

  return (
    <section data-chapter="life" id="life" className="chapter life" aria-label="life">
      <ChapHead num="06" title="Life" note="One-bit human gallery" />

      <h2 className="chapter-title serif" data-reveal>
        Data is cold. I am not.
      </h2>

      <figure className="life-frame" data-reveal>
        <video
          ref={videoRef}
          className="life-video"
          src="/d/human-evolution.mp4"
          poster="/d/human-evolution-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="human evolution montage, quantized live to 1-bit"
          onPause={() => setPlaying(false)}
          onPlay={() => setPlaying(true)}
        />
        <button
          type="button"
          className="life-pause mono"
          data-hover
          aria-pressed={!playing}
          aria-label={playing ? "Pause video" : "Play video"}
          onClick={toggle}
        >
          {playing ? "Pause" : "Play"}
        </button>
      </figure>
    </section>
  );
}
