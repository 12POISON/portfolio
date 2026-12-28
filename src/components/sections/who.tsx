import ChapHead from "@/components/bits/chap-head";
import CountUp from "@/components/bits/count-up";
import DitherImg from "@/components/bits/dither-img";
import Em from "@/components/bits/em";
import Plate from "@/components/bits/plate";
import { AMBITIONS, OWNER } from "@/lib/content";

// 01 — WHO: three positioning statements set large, the hackathon-floor
// portrait with its credit, then the compact formal record, four principles
// and three honest figures.

export default function Who() {
  return (
    <section data-chapter="who" id="who" className="chapter who" aria-label="who">
      <div className="wrap">
        <ChapHead num="01" title="Who" note={OWNER.handle} />

        <h2 className="chapter-title" data-reveal>
          The person behind the numbers.
        </h2>

        <div className="who-statements">
          {OWNER.positioning.map((s, i) => (
            <p key={i} className="statement" data-reveal>
              <Em text={s} />
            </p>
          ))}
        </div>

        <div className="who-grid">
          <figure className="who-figure" data-reveal>
            <div className="who-plate">
              <DitherImg
                real
                name="portrait-id"
                alt="Black-and-white photo of students gathered around a laptop on a hackathon floor"
                className="who-img"
                sizes="(max-width: 900px) 100vw, 560px"
              />
            </div>
            <figcaption className="who-caption">
              Hackathon floor, students around a laptop. Photo: Photo Circle RAIT.
            </figcaption>
          </figure>

          <div className="who-sheet" data-reveal>
            <Plate title="who.dat" meta="Record 01">
              <div className="who-block">
                <span className="who-label">Ambition</span>
                <div className="ambition">
                  <span className="ambition-id mono">{AMBITIONS[0].id}</span>
                  <div>
                    <p className="ambition-t">{AMBITIONS[0].t}.</p>
                    <p className="ambition-d">{AMBITIONS[0].d}</p>
                  </div>
                </div>
              </div>

              <div className="who-div" aria-hidden="true" />

              <div className="who-block">
                <span className="who-label">Education</span>
                <dl className="edu">
                  <div className="edu-row">
                    <dt>Institute</dt>
                    <dd>{OWNER.education.school}</dd>
                  </div>
                  <div className="edu-row">
                    <dt>Program</dt>
                    <dd>B.Tech in Artificial Intelligence &amp; ML</dd>
                  </div>
                  <div className="edu-row">
                    <dt>Span</dt>
                    <dd className="mono edu-strong">{OWNER.education.span}</dd>
                  </div>
                  <div className="edu-row">
                    <dt>GPA</dt>
                    <dd className="mono edu-strong">{OWNER.education.gpa}</dd>
                  </div>
                  <div className="edu-row">
                    <dt>Campus</dt>
                    <dd>{OWNER.education.place}, IN</dd>
                  </div>
                </dl>
              </div>

              <p className="who-count">No pause. The degree is the floor.</p>
            </Plate>
          </div>
        </div>

        <div className="stats who-stats" data-reveal>
          {OWNER.stats.map((s) => (
            <div className="stat" key={s.unit}>
              <span className="stat-v mono">
                <CountUp value={s.v} decimals={s.decimals} />
              </span>
              <span className="stat-u">{s.unit}</span>
              <span className="stat-l">{s.label}</span>
            </div>
          ))}
        </div>
        <p className="foot-note" data-reveal>
          * From résumé and public repos, as of {OWNER.as_of}.
        </p>

        <div className="who-principles" data-reveal>
          <Plate title="principles" meta="Four working rules">
            <ol className="principles">
              {OWNER.principles.map((p) => (
                <li key={p.id} className="principle">
                  <span className="principle-id mono">{p.id}</span>
                  <span className="principle-t">{p.t}</span>
                  <span className="principle-d">{p.d}</span>
                </li>
              ))}
            </ol>
          </Plate>
        </div>
      </div>
    </section>
  );
}
