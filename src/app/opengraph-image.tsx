import { ImageResponse } from "next/og";

// OG image — Late Edition front page: paper ground, midnight ink, one cobalt
// rule and an acid tab. No external fetches (build-safe), no legal name.

export const alt = "WHITEJACK5: Late Edition portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Brand values from the site tokens (src/app/tokens.css).
const PAPER = "#F3EFE4";
const INK = "#10121C";
const COBALT = "#2545E8";
const ACID = "#EFE64C";
const NIGHT = "#0F111B";

// deterministic halftone dot field
const DOTS: [number, number, number][] = [];
for (let y = 0; y < 21; y++) {
  for (let x = 0; x < 40; x++) {
    const bayer = (x % 4) * 4 + (y % 4);
    if ([0, 5, 10, 15, 3, 12].includes(bayer)) DOTS.push([x, y, (x + y) % 2]);
  }
}

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: PAPER,
          color: INK,
          padding: 64,
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", inset: 0, display: "flex", flexWrap: "wrap" }}>
          {DOTS.map(([x, y, o], i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x * 30 + 12,
                top: y * 30 + 12,
                width: 6,
                height: 6,
                background: INK,
                opacity: o ? 0.12 : 0.05,
              }}
            />
          ))}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: `3px solid ${INK}`,
            paddingBottom: 20,
            fontSize: 24,
            fontWeight: 700,
          }}
        >
          <div>WHITEJACK5</div>
          <div style={{ fontWeight: 400, opacity: 0.7 }}>Navi Mumbai, Late Edition 2026</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", alignItems: "flex-end", fontSize: 112, fontWeight: 800, lineHeight: 0.95 }}>
            <span>Tackling the&nbsp;</span>
            <span style={{ color: COBALT }}>stride.</span>
          </div>
          <div style={{ display: "flex", fontSize: 32, opacity: 0.8 }}>
            Fraud risk engines, calibrated models, interfaces that make them usable.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: NIGHT,
            color: PAPER,
            padding: "24px 32px",
            borderRadius: 26,
            fontSize: 22,
          }}
        >
          <div>Applied AI engineer &amp; full-stack builder</div>
          <div style={{ background: ACID, color: INK, padding: "8px 20px", borderRadius: 999, fontWeight: 700 }}>
            Three flagships
          </div>
        </div>
      </div>
    ),
    size
  );
}
