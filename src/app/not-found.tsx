import Link from "next/link";

export default function NotFound() {
  return (
    <div className="nf" data-chapter="who">
      <div className="nf-win win">
        <div className="win-bar">
          <span className="mono win-title">404.err: not in the ledger</span>
          <span className="mono win-meta">0x194</span>
        </div>
        <div className="win-body">
          <p className="serif" style={{ margin: "0 0 16px", fontSize: 22 }}>
            This page was never committed.
          </p>
          <p className="mono" style={{ color: "var(--ink-dim)", margin: 0 }}>
            The audit chain is intact. The path is not. Return to the index.
          </p>
          <p style={{ marginTop: 16 }}>
            <Link href="/" data-hover className="case-link mono" style={{ textDecoration: "none" }}>
              Index
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
