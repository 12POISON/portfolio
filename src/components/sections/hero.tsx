import DitherImg from "@/components/bits/dither-img";
import LiveClock from "@/components/bits/live-clock";
import { OWNER } from "@/lib/content";

// 00 — HERO (Poster): the front page. Headline, one sentence and the two real
// actions on the left; the gold-kurta portrait plate on the right with a
// round 1-bit seal. No legal name renders here.

export default function Hero() {
  return (
    <section data-chapter="hero" className="hero" id="top" aria-label="intro">
      <div className="wrap poster-grid">
        <div className="poster-copy">
          <div className="hero-dateline" data-hero-bit>
            <span>Navi Mumbai</span>
            <span className="hero-slash" aria-hidden="true">/</span>
            <span>Late Edition, 2026</span>
            <span className="hero-slash" aria-hidden="true">/</span>
            <span className="hero-clock"><LiveClock /></span>
          </div>

          <h1 className="poster-title" data-hero-bit>
            Tackling the <span className="poster-em">stride</span>.
          </h1>

          <p className="hero-lede" data-hero-bit>
            Fraud risk engines, calibrated models, interfaces that make them usable.
          </p>

          <div className="hero-actions" data-hero-bit>
            <a className="btn btn-primary" href="#work" data-hover>
              See the work
            </a>
            <a className="btn btn-ghost" href="/resume.pdf" data-hover>
              Résumé
            </a>
          </div>

          <p className="hero-note" data-hero-bit>
            {OWNER.role}. Handle {OWNER.handle}.
          </p>
        </div>

        <div className="hero-visual">
          <figure className="hero-plate" data-hero-frame>
            <DitherImg
              hero
              eager
              name="stride-portrait"
              alt="1-bit dithered portrait in a gold kurta, taken in a mirror before the evening"
              className="hero-img"
              sizes="(max-width: 900px) 86vw, 420px"
            />
          </figure>
          <div className="hero-seal">
            <DitherImg
              name="hand-orb"
              alt="1-bit print of a hand reaching toward a burst of light"
              className="hero-seal-img"
              sizes="80px"
            />
          </div>
          <p className="hero-caption">
            Off the clock, on the record. Navi&nbsp;Mumbai, 2026.
          </p>
        </div>
      </div>
    </section>
  );
}
