"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

// EASTER EGGS: typed buffers + Konami + triple-click clock (frame.tsx).
// whitejack5 fires the scramble pulse; konami, 333, poison and clock each open
// a small night clipping. Framer Motion owns these cards.

type EggId = "whitejack5" | "konami" | "333" | "poison" | "clock";

const KONAMI = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];

const CLIPPINGS: Record<EggId, { title: string; body: React.ReactNode }> = {
  whitejack5: { title: "Handle recognized", body: <p>Handle recognized. The stride sharpens. The only name on this site is the one you typed.</p> },
  konami: { title: "Achievement unlocked", body: <p>Achievement unlocked: Pull Shark ×2, audit chain verified.</p> },
  "333": {
    title: "Trident",
    body: (
      <pre>{`   |   |   |
   |   |   |
   \\__ | __/
      | |
      | |
      | |
     /===\\`}</pre>
    ),
  },
  poison: {
    title: "Alt node",
    body: (
      <pre>{`$ ssh alt_node@12POISON
> the other account exists.`}</pre>
    ),
  },
  clock: { title: "Clock error", body: <p>Error 0x333: time is a construct. Try measuring something better.</p> },
};

export default function EasterEggs() {
  const [egg, setEgg] = useState<EggId | null>(null);

  useEffect(() => {
    let buf = "";
    let seq: string[] = [];

    const fire = (id: EggId) => {
      setEgg(id);
      if (id === "whitejack5") {
        window.dispatchEvent(new CustomEvent("wj:scramble"));
      }
      window.setTimeout(() => setEgg((cur) => (cur === id ? null : cur)), 7000);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return setEgg(null);
      if (e.key.length === 1) buf = (buf + e.key.toLowerCase()).slice(-24);
      else seq = [...seq, e.key].slice(-KONAMI.length);

      if (buf.endsWith("whitejack5")) {
        buf = "";
        fire("whitejack5");
      } else if (buf.endsWith("333")) {
        buf = "";
        fire("333");
      } else if (buf.endsWith("poison")) {
        buf = "";
        fire("poison");
      } else if (KONAMI.every((k, i) => seq[i] === k)) {
        seq = [];
        fire("konami");
      }
    };

    const onEgg = (e: Event) => fire((e as CustomEvent).detail as EggId);

    window.addEventListener("keydown", onKey);
    window.addEventListener("wj:egg", onEgg);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wj:egg", onEgg);
    };
  }, []);

  const clipping = egg ? CLIPPINGS[egg] : null;

  return (
    <AnimatePresence>
      {clipping && (
        <motion.div
          className="egg-card"
          initial={{ opacity: 0, scale: 0.94, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 6 }}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
          role="alert"
          aria-live="assertive"
        >
          <div className="egg-head">
            <span className="egg-title">{clipping.title}</span>
            <button type="button" className="egg-close" data-hover aria-label="Close" onClick={() => setEgg(null)}>
              Close
            </button>
          </div>
          <div className="egg-body">{clipping.body}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
