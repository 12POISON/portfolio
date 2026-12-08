import ChapHead from "@/components/bits/chap-head";
import Win from "@/components/bits/win";
import { EmailCopy, MailTo } from "@/components/signal-islands";
import { OWNER } from "@/lib/content";

// 07 — SIGNAL: giant serif CTA, the email as an enormous link, numbered
// social index, honest mailto composer, status line.

const SOCIALS = [
  { k: "GitHub", v: "github.com/WHITEJACK5", href: OWNER.links.github },
  { k: "LinkedIn", v: "linkedin.com/in/devireddybharadwaja", href: OWNER.links.linkedin },
  { k: "LeetCode", v: "leetcode.com/u/devireddy5", href: OWNER.links.leetcode },
  { k: "Instagram", v: "@futurebug5", href: OWNER.links.instagram },
  { k: "Résumé", v: "/resume.pdf", href: "/resume.pdf" },
];

export default function Signal() {
  return (
    <section data-chapter="signal" id="signal" className="chapter signal" aria-label="signal">
      <ChapHead num="07" title="Signal" note="Open to internships and AI roles" />

      <h2 className="signal-cta serif" data-reveal>
        Let&rsquo;s build something measurable and explainable.
      </h2>

      <div className="signal-email" data-reveal>
        <EmailCopy />
      </div>

      <div className="signal-grid">
        <ol className="signal-index" data-reveal>
          {SOCIALS.map((s, i) => (
            <li key={s.k}>
              <a className="signal-row" data-hover href={s.href} target={s.href.startsWith("/") ? undefined : "_blank"} rel="noreferrer">
                <span className="mono signal-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="signal-k mono">{s.k}</span>
                <span className="signal-v mono">{s.v}</span>
              </a>
            </li>
          ))}
        </ol>

        <div data-reveal>
          <Win title="mailto.exe" meta="No backend">
            <MailTo />
          </Win>
        </div>
      </div>

      <p className="mono signal-status" data-reveal>
        B.Tech &rsquo;28 in progress. Open to internships and AI engineering roles.
      </p>
    </section>
  );
}
