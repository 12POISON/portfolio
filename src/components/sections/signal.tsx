import { Fragment } from "react";
import ChapHead from "@/components/bits/chap-head";
import Plate from "@/components/bits/plate";
import { EmailCopy, MailTo } from "@/components/signal-islands";
import { OWNER } from "@/lib/content";

// 07 — SIGNAL: the closing page of the edition. Night ground, big CTA, the
// email as a large link, numbered social index, honest mailto composer, and
// one clear status line.

const SOCIALS = [
  { k: "GitHub", v: "github.com/WHITEJACK5", href: OWNER.links.github },
  { k: "LinkedIn", v: "linkedin.com/in/devireddybharadwaja", href: OWNER.links.linkedin },
  { k: "LeetCode", v: "leetcode.com/u/devireddy5", href: OWNER.links.leetcode },
  { k: "Instagram", v: "@futurebug5", href: OWNER.links.instagram },
  { k: "Résumé", v: "/resume.pdf", href: "/resume.pdf" },
];

// Let long addresses break after a slash on narrow screens instead of mid-handle.
function breakable(v: string) {
  const parts = v.split("/");
  return parts.map((part, i) => (
    <Fragment key={i}>
      {part}
      {i < parts.length - 1 ? (
        <>
          /<wbr />
        </>
      ) : null}
    </Fragment>
  ));
}

export default function Signal() {
  return (
    <section data-chapter="signal" id="signal" className="chapter signal" aria-label="signal">
      <div className="wrap">
        <ChapHead num="07" title="Signal" note="Open to internships and AI roles" />

        <h2 className="signal-cta" data-reveal>
          Let&rsquo;s build something measurable and explainable.
        </h2>

        <div className="signal-email" data-reveal>
          <EmailCopy />
        </div>

        <div className="signal-grid">
          <ol className="signal-index" data-reveal>
            {SOCIALS.map((s, i) => (
              <li key={s.k}>
                <a
                  className="signal-row"
                  data-hover
                  href={s.href}
                  target={s.href.startsWith("/") ? undefined : "_blank"}
                  rel="noreferrer"
                >
                  <span className="signal-num mono">{String(i + 1).padStart(2, "0")}</span>
                  <span className="signal-k">{s.k}</span>
                  <span className="signal-v mono">{breakable(s.v)}</span>
                </a>
              </li>
            ))}
          </ol>

          <div className="signal-compose" data-reveal>
            <Plate title="mailto" meta="No backend" className="plate-sheet">
              <MailTo />
            </Plate>
          </div>
        </div>

        <p className="signal-status" data-reveal>
          B.Tech in Artificial Intelligence &amp; ML, 2028. Open to internships and AI engineering roles.
        </p>
      </div>
    </section>
  );
}
