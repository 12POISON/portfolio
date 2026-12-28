import ChapHead from "@/components/bits/chap-head";
import Marquee from "@/components/bits/marquee";
import ReadmeDrop from "@/components/bits/readme-drop";
import { PROJECTS } from "@/lib/content";
import { getRepos } from "@/lib/github-data";

// 02 — WORK index. Driven by GitHub: the three curated flagships first (case
// pages live at /work/[slug] and in the footer), then every other public
// non-fork repo pulled live from the GitHub API (ISR 5 min), so new repos
// appear here automatically. Every row's pill is the same GitHub link.

export default async function Work() {
  const { live, repos } = await getRepos();

  const seen = new Set(PROJECTS.map((p) => p.repo.replace(/\/$/, "").toUpperCase()));
  const extra = repos.filter((r) => !seen.has(r.url.replace(/\/$/, "").toUpperCase()));
  const total = PROJECTS.length + extra.length;

  return (
    <section data-chapter="work" id="work" className="chapter work" aria-label="work">
      <div className="wrap">
        <ChapHead
          num="02"
          title="Work"
          note={`${String(total).padStart(2, "0")} public artifacts, ${live ? "live feed" : "cached"}`}
        />

        <h2 className="chapter-title" data-reveal>
          Systems that survive review.
        </h2>

        <div className="rows">
          {PROJECTS.map((p) => (
            <ReadmeDrop key={p.slug} repo={p.repo} name={p.name}>
              <a
                className="row-cover"
                href={p.repo}
                target="_blank"
                rel="noreferrer"
                aria-label={`${p.name}: open repository`}
              />
              <span className="row-num mono" data-row-num>
                #{p.num}
              </span>
              <a className="row-name" href={p.repo} target="_blank" rel="noreferrer" data-hover>
                {p.name}
              </a>
              <span className="row-line">{p.line}</span>
              <span className="row-stack mono">{p.stack}</span>
              <span className="row-year mono">{p.year}</span>
              <span className="row-status">{p.status ?? "Shipped"}</span>
              <a
                className="row-case"
                href={p.repo}
                target="_blank"
                rel="noreferrer"
                data-hover
                aria-label={`${p.name}: open GitHub repository`}
              >
                GitHub
              </a>
            </ReadmeDrop>
          ))}

          {extra.map((r, i) => (
            <ReadmeDrop key={r.url} repo={r.url} name={r.name} auto>
              <a
                className="row-cover"
                href={r.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`${r.name}: open repository`}
              />
              <span className="row-num mono" data-row-num>
                #{String(PROJECTS.length + i + 1).padStart(2, "0")}
              </span>
              <a className="row-name" href={r.url} target="_blank" rel="noreferrer" data-hover>
                {r.name}
              </a>
              <span className="row-line">{r.description || "No README yet, the code speaks."}</span>
              <span className="row-stack mono">{r.stack}</span>
              <span className="row-year mono">{r.updated}</span>
              <span className="row-status">{r.homepage ? "Live" : "Open source"}</span>
              <a
                className="row-case"
                href={r.url}
                target="_blank"
                rel="noreferrer"
                data-hover
                aria-label={`${r.name}: open GitHub repository`}
              >
                GitHub
              </a>
            </ReadmeDrop>
          ))}
        </div>

        <p className="foot-note" data-reveal>
          * Index synced to github.com/WHITEJACK5. Cache 5 min. Every GitHub pill opens the repo; case pages for the three flagships live in the footer.
        </p>

        <Marquee
          className="work-marquee"
          items={["Tracer, 53 ms", "AUPRC 83% of ceiling", "PR-AUC 0.35", "+$7.4M policy", "D2/20", "74.4% coverage", "WHITEJACK5"]}
        />
      </div>
    </section>
  );
}
