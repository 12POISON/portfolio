"use client";

import { useRef, useState } from "react";

// Hero visual — the Creation of Adam clip, quantized to true 1-bit in real
// time (grayscale → #wj-onebit SVG filter, same treatment as LIFE). Looping
// clip with a visible pause control (gate 18) and a poster frame (28b).

export default function HeroVisual() {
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
    <figure className="hero-img-wrap hero-visual" data-hero-bit>
      <video
        ref={videoRef}
        className="hero-visual-video"
        src="/d/creation-adam.mp4"
        poster="/d/creation-adam-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Dithered animation of the Creation of Adam, quantized live to 1-bit"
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
  );
}
