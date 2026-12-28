import ChapHead from "@/components/bits/chap-head";
import Marquee from "@/components/bits/marquee";
import Plate from "@/components/bits/plate";
import { TOOLBOX } from "@/lib/content";

// 04 — TOOLBOX: certs plate + skills folders (core first, explored second,
// honest depth), then two marquee rows (focus / current).

export default function Toolbox() {
  return (
    <section data-chapter="toolbox" id="toolbox" className="chapter toolbox" aria-label="toolbox">
      <div className="wrap">
        <ChapHead num="04" title="Toolbox" note="Core first, explored second" />

        <h2 className="chapter-title" data-reveal>
          The machine room.
        </h2>

        <div className="tb-grid">
          <div className="tb-col" data-reveal>
            <Plate title="certs" meta="Verified ×3">
              <ul className="cert-list">
                {TOOLBOX.certs.map((c) => (
                  <li key={c.name} className="cert">
                    <span className="cert-when mono">{c.when}</span>
                    <span className="cert-name">{c.name}</span>
                    <span className="cert-by">{c.by}</span>
                    <a
                      className="cert-link"
                      href={c.url}
                      target="_blank"
                      rel="noreferrer"
                      data-hover
                    >
                      View credential
                    </a>
                  </li>
                ))}
              </ul>
            </Plate>
          </div>

          <div className="tb-col" data-reveal>
            <Plate title="skills" meta="6 folders">
              <div className="zip">
                {TOOLBOX.folders.map((f) => (
                  <div className="zip-folder" key={f.name}>
                    <span className="zip-name mono">{f.name}/</span>
                    <span className="zip-files">
                      {f.core.map((t) => (
                        <span className="file mono" data-hover key={t}>
                          {t}
                        </span>
                      ))}
                      {f.explored?.map((t) => (
                        <span className="file file-explored mono" data-hover key={t}>
                          {t}
                        </span>
                      ))}
                    </span>
                  </div>
                ))}
              </div>
            </Plate>
          </div>
        </div>

        <div className="tb-marquees">
          <Marquee items={TOOLBOX.marquee[0]} duration={30} />
          <Marquee items={TOOLBOX.marquee[1]} duration={24} reverse />
        </div>
      </div>
    </section>
  );
}
