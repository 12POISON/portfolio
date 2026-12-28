"use client";

import { useEffect, useState } from "react";
import ChapHead from "@/components/bits/chap-head";

// 06 — LIFE: four prints from the owner's own camera roll — three 1-bit
// dithered, the hackathon floor photo kept as a real B/W photograph.
// Auto-advances every five seconds with a visible pause control; reduced
// motion turns auto-advance off and leaves Prev / Next in charge.

type Slide = {
  src: string;
  avif?: string;
  w: number;
  h: number;
  alt: string;
  caption: string;
  credit?: string;
  portrait?: boolean;
  real?: boolean;
};

const SLIDES: Slide[] = [
  {
    src: "/d/stride-classroom.png",
    w: 1280,
    h: 720,
    alt: "1-bit dithered photo of four students sitting on classroom desks between lectures",
    caption: "Classroom desks, friends between lectures.",
  },
  {
    src: "/d/stride-award.png",
    w: 1600,
    h: 900,
    alt: "1-bit dithered photo of an award handshake on stage at the Valedictory Ceremony",
    caption: "Arohan 2.0, 4th place, national level, 2025.",
    credit: "Photo: Photo Circle RAIT",
  },
  {
    src: "/d/portrait-id.png",
    avif: "/d/portrait-id.avif",
    w: 1600,
    h: 900,
    alt: "Black-and-white photo of students gathered around a laptop on a hackathon floor",
    caption: "Hackathon floor, everyone leaning into the same screen.",
    credit: "Photo: Photo Circle RAIT",
    real: true,
  },
  {
    src: "/d/stride-portrait.png",
    w: 840,
    h: 1119,
    alt: "1-bit dithered mirror portrait in a gold kurta before the evening",
    caption: "Gold kurta, mirror check before the evening.",
    portrait: true,
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function Life() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [autoOk, setAutoOk] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setAutoOk(!mq.matches);
      if (mq.matches) setPlaying(false);
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!playing || !autoOk) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % SLIDES.length), 5000);
    return () => window.clearInterval(id);
  }, [playing, autoOk, i]);

  const go = (step: number) => setI((v) => (v + step + SLIDES.length) % SLIDES.length);
  const toggle = () => {
    if (!autoOk) return;
    setPlaying((p) => !p);
  };

  const s = SLIDES[i];

  return (
    <section data-chapter="life" id="life" className="chapter life" aria-label="life">
      <div className="wrap">
        <ChapHead num="06" title="Life" note="Four frames off the clock" />

        <h2 className="chapter-title" data-reveal>
          Data is cold. I am not.
        </h2>

        <figure className="life-frame" data-reveal>
          <div className="life-stage">
            <picture key={i} className="life-picture">
              {s.avif ? <source srcSet={s.avif} type="image/avif" /> : null}
              <img
                src={s.src}
                width={s.w}
                height={s.h}
                alt={s.alt}
                className={`life-img${s.real ? " real-photo" : " pixelated"}${s.portrait ? " life-img-portrait" : ""}`}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "auto"}
                decoding="async"
                draggable={false}
              />
            </picture>
          </div>

          <div className="life-bar">
            <div className="life-controls">
              <button type="button" className="life-btn" data-hover onClick={() => go(-1)} aria-label="Previous photo">
                Prev
              </button>
              <button
                type="button"
                className="life-btn"
                data-hover
                onClick={toggle}
                disabled={!autoOk}
                aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              >
                {playing ? "Pause" : "Play"}
              </button>
              <button type="button" className="life-btn" data-hover onClick={() => go(1)} aria-label="Next photo">
                Next
              </button>
            </div>

            <span className="life-count mono" aria-live="polite">
              {pad(i + 1)} / {pad(SLIDES.length)}
            </span>
          </div>

          <figcaption className="life-caption" aria-live="polite">
            <span>{s.caption}</span>
            {s.credit ? <span className="life-credit">{s.credit}</span> : null}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
