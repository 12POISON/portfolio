import ChapHead from "@/components/bits/chap-head";
import DitherImg from "@/components/bits/dither-img";
import { LOG } from "@/lib/content";

// 05 — LOG: verified timeline (no internships, none exist to fake). The award
// photo sits beside the record as a clipped print. The last row stays open,
// because the log is still being written.

export default function Log() {
  return (
    <section data-chapter="log" id="log" className="chapter log" aria-label="log">
      <div className="wrap">
        <ChapHead num="05" title="Log" note="Education, builds, recognition" />

        <h2 className="chapter-title" data-reveal>
          Append-only history.
        </h2>

        <div className="log-grid">
          <ol className="log-list">
            {LOG.map((e, i) => (
              <li className="log-row" data-reveal key={i}>
                <span className="log-d mono">{e.d}</span>
                <span className="log-t">{e.t}</span>
                <span className="log-m">{e.m}</span>
              </li>
            ))}
            <li className="log-row log-now" data-reveal>
              <span className="log-d mono">Next</span>
              <span className="log-t">Next entry</span>
              <span className="log-m">Awaiting commit ▊</span>
            </li>
          </ol>

          <figure className="log-feature" data-reveal>
            <div className="log-plate">
              <DitherImg
                name="stride-award"
                alt="1-bit dithered photo of an award handshake on stage at the Valedictory Ceremony"
                className="log-img"
                sizes="(max-width: 900px) 100vw, 420px"
              />
            </div>
            <figcaption className="who-caption">
              Arohan 2.0, 4th place, national level, 2025. Photo: Photo Circle RAIT.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
