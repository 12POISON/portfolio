import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Plate from "@/components/bits/plate";
import { PROJECTS } from "@/lib/content";

// /work/[slug] — case pages: PROBLEM → APPROACH → NUMBERS → LIMITS → LINKS.
// All static (generateStaticParams), crawler-readable, no client JS needed.

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.name}: case`,
    description: p.line,
    alternates: { canonical: `/work/${p.slug}` },
  };
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const idx = PROJECTS.findIndex((x) => x.slug === slug);
  if (idx === -1) notFound();
  const p = PROJECTS[idx];
  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const cs = p.caseStudy;

  return (
    <article className="case" data-chapter="work">
      <p className="case-top">
        <Link href="/" data-hover className="case-back">
          Back to index
        </Link>
      </p>

      <header className="case-head">
        <span className="case-num mono">#{p.num}</span>
        <h1 className="case-name">{p.name}</h1>
        <span className="case-meta">
          {p.year}, {p.status ?? "Shipped"}
        </span>
      </header>

      <div className="case-block" data-reveal>
        <Plate title={`${p.slug}.case`} meta={p.stack}>
          <p className="case-p case-lede">{p.line}</p>
        </Plate>
      </div>

      <section className="case-block">
        <h2 className="case-h">Problem</h2>
        {cs.problem.map((t, i) => (
          <p className="case-p" key={i} data-reveal>
            {t}
          </p>
        ))}
      </section>

      <section className="case-block">
        <h2 className="case-h">Approach</h2>
        {cs.approach.map((t, i) => (
          <p className="case-p" key={i} data-reveal>
            {t}
          </p>
        ))}
      </section>

      <section className="case-block" data-reveal>
        <h2 className="case-h">Numbers</h2>
        <div className="case-numbers">
          {cs.numbers.map((n) => (
            <div className="case-num-item" key={n.k}>
              <span className="case-num-v mono">{n.v}</span>
              <span className="case-num-k">{n.k}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="case-block">
        <h2 className="case-h">Limits, honestly</h2>
        <ul className="case-limits">
          {cs.limits.map((t, i) => (
            <li key={i} data-reveal>
              {t}
            </li>
          ))}
        </ul>
      </section>

      <section className="case-block">
        <h2 className="case-h">Links</h2>
        <div className="case-links">
          <a className="case-link" data-hover href={p.repo} target="_blank" rel="noreferrer">
            Repository
          </a>
          {p.demo ? (
            <a className="case-link" data-hover href={p.demo} target="_blank" rel="noreferrer">
              Live demo
            </a>
          ) : null}
          {p.site ? (
            <a className="case-link" data-hover href={p.site} target="_blank" rel="noreferrer">
              Site
            </a>
          ) : null}
          <a className="case-link" data-hover href="/resume.pdf" target="_blank" rel="noreferrer">
            Résumé
          </a>
        </div>
      </section>

      <nav className="case-nav" aria-label="project navigation">
        <Link className="case-nav-link" href={`/work/${prev.slug}`} data-hover>
          <span className="case-nav-dir">Previous</span>
          <span className="case-nav-name">{prev.name}</span>
        </Link>
        <Link className="case-nav-link case-nav-next" href={`/work/${next.slug}`} data-hover>
          <span className="case-nav-dir">Next</span>
          <span className="case-nav-name">{next.name}</span>
        </Link>
      </nav>
    </article>
  );
}
