import type { ReactNode } from "react";

// Panel — hairline-edged block. The filename is the panel heading,
// set in the body face; no title-bar chrome, no traffic-light dots.
// Server-safe (no JS). Close buttons are wired separately by callers
// that place them in the panel head row (menu, easter eggs).

export default function Win({
  title,
  meta,
  children,
  className = "",
  bodyClass = "",
}: {
  title: string;
  meta?: string;
  children: ReactNode;
  className?: string;
  bodyClass?: string;
}) {
  return (
    <div className={`win ${className}`}>
      {(title || meta) && (
        <div className="win-bar">
          <span className="mono win-title">{title}</span>
          <span className="mono win-meta">{meta ?? ""}</span>
        </div>
      )}
      <div className={`win-body ${bodyClass}`}>{children}</div>
    </div>
  );
}
