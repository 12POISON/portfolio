import ChapHead from "@/components/bits/chap-head";
import CountUp from "@/components/bits/count-up";
import Plate from "@/components/bits/plate";
import { getRepos } from "@/lib/github-data";
import { OWNER } from "@/lib/content";
import snapshot from "@/data/github-snapshot.json";

// 03 — COMMITS. Contribution graph as a cobalt-on-paper dot matrix (SSR,
// crawlable), honest counters, recent public events as an audit log.
// Live fetch is ISR-cached (5 min); on rate-limit the build-time snapshot
// renders with a cached label.

type Contrib = { date: string; count: number; level: number };
type Ev = { type: string; repo: string | null; at: string };

type GithubData = {
  live: boolean;
  total: number;
  contributions: Contrib[];
  events: Ev[];
};

const VERB: Record<string, string> = {
  PushEvent: "push",
  CreateEvent: "new",
  WatchEvent: "star",
  ForkEvent: "fork",
  IssuesEvent: "issue",
  PullRequestEvent: "pr",
  ReleaseEvent: "release",
  PublicEvent: "public",
};

function fmtEvents(raw: unknown): Ev[] {
  if (!Array.isArray(raw)) return [];
  return (raw as Array<{ type?: string; repo?: { name?: string }; created_at?: string }>)
    .slice(0, 12)
    .map((e) => ({ type: e.type ?? "Event", repo: e.repo?.name ?? null, at: e.created_at ?? "" }));
}

async function getGithub(): Promise<GithubData> {
  const fallback: GithubData = {
    live: false,
    total: (snapshot.contributions as Contrib[]).reduce((a, d) => a + d.count, 0),
    contributions: snapshot.contributions as Contrib[],
    events: fmtEvents(snapshot.events),
  };
  try {
    const [c, e] = await Promise.all([
      fetch("https://github-contributions-api.jogruber.de/v4/WHITEJACK5?y=last", {
        next: { revalidate: 300 },
      }).then((r) => (r.ok ? r.json() : null)),
      fetch("https://api.github.com/users/WHITEJACK5/events/public?per_page=12", {
        next: { revalidate: 300 },
        headers: { "User-Agent": "whitejack5-portfolio" },
      })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
    ]);
    const contribs: Contrib[] | undefined = c?.contributions;
    if (contribs?.length) {
      return {
        live: true,
        total: c.total?.lastYear ?? contribs.reduce((a: number, d: Contrib) => a + d.count, 0),
        contributions: contribs,
        events: fmtEvents(e),
      };
    }
  } catch {
    /* offline / rate-limited → snapshot */
  }
  return fallback;
}

export default async function Commits() {
  const data = await getGithub();
  const { repos } = await getRepos();
  const repoCount = repos.length || 9;
  const weeks: Contrib[][] = [];
  for (let i = 0; i < data.contributions.length; i += 7) weeks.push(data.contributions.slice(i, i + 7));

  return (
    <section data-chapter="commits" id="commits" className="chapter commits" aria-label="commits">
      <div className="wrap">
        <ChapHead num="03" title="Commits" note={data.live ? "Live data" : `Cached ${snapshot.fetched_at?.slice(0, 10) ?? "2026.11.10"}`} />

        <h2 className="chapter-title" data-reveal>
          The graph is the ledger.
        </h2>

        <div className="commit-wrap" data-reveal>
          <Plate title="audit.log" meta={`${data.contributions.length} days, github.com/WHITEJACK5`} className="commit-plate">
            <div
              className="commit-grid"
              role="img"
              aria-label={`Contribution graph: ${data.total} contributions in the last year`}
            >
              {weeks.map((week, wi) => (
                <div className="commit-col" key={wi}>
                  {week.map((d) => (
                    <span
                      key={d.date}
                      className={`cell c${d.level}`}
                      title={`${d.date}, ${d.count} contribution${d.count === 1 ? "" : "s"}`}
                    />
                  ))}
                </div>
              ))}
            </div>
            <p className="commit-legend" aria-hidden="true">
              <span>Less</span>
              <span className="cell c0" />
              <span className="cell c1" />
              <span className="cell c2" />
              <span className="cell c3" />
              <span className="cell c4" />
              <span>More</span>
            </p>
          </Plate>
        </div>

        <div className="stats commit-counters" data-reveal>
          <div className="stat">
            <span className="stat-v mono">
              <CountUp value={String(data.total)} />
            </span>
            <span className="stat-u">Contribs / year</span>
            <span className="stat-l">graph sum, {data.live ? "live" : "snapshot"}</span>
          </div>
          <div className="stat">
            <span className="stat-v mono">
              <CountUp value={String(repoCount)} />
            </span>
            <span className="stat-u">Public repos</span>
            <span className="stat-l">github.com/WHITEJACK5</span>
          </div>
          <div className="stat">
            <span className="stat-v mono">×2</span>
            <span className="stat-u">Pull shark</span>
            <span className="stat-l">achievement unlocked, honestly</span>
          </div>
        </div>

        <div className="commit-events" data-reveal>
          <Plate title="events.log" meta="Public feed">
            <ul className="event-log mono">
              {data.events.map((e, i) => (
                <li key={i}>
                  <span className="ev-date">[{e.at.slice(5, 10).replace("-", ".")}]</span>{" "}
                  <span className="ev-verb">{VERB[e.type] ?? "act"}</span>{" "}
                  <span className="ev-repo">{e.repo ?? "unknown"}</span>
                </li>
              ))}
              {data.events.length === 0 && <li>Feed quiet. The graph still tells the truth.</li>}
            </ul>
          </Plate>
        </div>

        <p className="foot-note" data-reveal>
          * Cache 5 min. Rate-limit fallback is the bundled snapshot, as of {OWNER.as_of}.
        </p>
      </div>
    </section>
  );
}
