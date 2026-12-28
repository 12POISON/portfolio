import BackToTop from "@/components/back-to-top";
import { CHAPTERS, OWNER, PROJECTS } from "@/lib/content";

// FOOTER — the colophon of the Late Edition. Tagline, chapter and case index,
// status block, press quote, back to top. Night ground continues from SIGNAL.

export default function Footer() {
  return (
    <footer data-chapter="footer" className="chapter footer" aria-label="footer">
      <div className="wrap">
        <p className="footer-tagline" data-reveal>
          {OWNER.tagline}.
        </p>

        <div className="footer-cols">
          <nav className="footer-col" aria-label="chapters">
            <span className="footer-col-h">Chapters</span>
            {CHAPTERS.filter((c) => c.id !== "hero" && c.id !== "footer").map((c) => (
              <a key={c.id} className="footer-link" data-hover href={`#${c.id}`}>
                {c.num} / {c.title}
              </a>
            ))}
          </nav>
          <nav className="footer-col" aria-label="case pages">
            <span className="footer-col-h">Cases</span>
            {PROJECTS.map((p) => (
              <a key={p.slug} className="footer-link" data-hover href={`/work/${p.slug}`}>
                {p.num} / {p.name}
              </a>
            ))}
          </nav>
          <div className="footer-col">
            <span className="footer-col-h">Status</span>
            <span className="footer-link">{OWNER.role}</span>
            <span className="footer-link">{OWNER.hud.coords}</span>
            <span className="footer-link">
              Class of 2028, GPA {OWNER.education.gpa}
            </span>
          </div>
        </div>

        <div className="footer-bar">
          <span className="footer-copy">© {new Date().getFullYear()}. WHITEJACK5, all systems nominal.</span>
          <span className="footer-quote">
            I don&rsquo;t walk the stride. <em>I am</em> the stride.
          </span>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
