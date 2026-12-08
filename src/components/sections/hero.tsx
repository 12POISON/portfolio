import DitherImg from "@/components/bits/dither-img";
import LiveClock from "@/components/bits/live-clock";
import ScrambleText from "@/components/bits/scramble-text";
import { OWNER, PROJECTS } from "@/lib/content";

// 00 — HERO (Stage): headline, one sentence and the two real actions on
// columns 1 to 5; the dithered hand-and-orb on columns 7 to 12. No name,
// no logo in the hero itself. The real <h1> stays visually hidden for
// crawlers (persona line, not a name).

export default function Hero() {
  return (
    <section data-chapter="hero" className="hero" id="top" aria-label="intro">
      <h1 className="sr-only">
        {OWNER.role}: fraud risk engines, calibrated models, and the interfaces that make them usable. Handle: {OWNER.handle}.
      </h1>

      <div className="hero-stage">
        <p className="hero-head serif" data-hero-bit>
          <ScrambleText>{OWNER.tagline}</ScrambleText>
        </p>
        <p className="hero-lede" data-hero-bit>
          Fraud risk engines, calibrated models, interfaces that make them usable.
        </p>
        <div className="hero-actions" data-hero-bit>
          <a className="hero-cta" href="#work" data-hover>
            See the work
          </a>
          <a className="hero-cta hero-cta-ghost" href="/resume.pdf" data-hover>
            Résumé
          </a>
        </div>
        <div className="hero-strips" data-hero-bit>
          {PROJECTS.slice(0, 4).map((p) => (
            <div className="hero-strip" key={p.slug}>
              <span className="hero-strip-v">{p.caseStudy.numbers[0].v}</span>
              <span className="hero-strip-k mono">
                {p.name}: {p.caseStudy.numbers[0].k}
              </span>
            </div>
          ))}
        </div>
        <p className="hero-meta mono" data-hero-bit>
          <LiveClock />
        </p>
      </div>

      <figure className="hero-win" data-hero-frame>
        <div className="hero-img-wrap">
          <DitherImg
            hero
            eager
            name="hand-orb"
            alt="dithered 1-bit artwork — a hand holding a burning orb, 1-bit renaissance"
            className="hero-img"
          />
        </div>
      </figure>
    </section>
  );
}
