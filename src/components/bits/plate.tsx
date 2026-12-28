import type { ReactNode } from "react";

// Plate: a rounded paper panel with a hairline head row. The title names the
// record, the meta carries one fact about it. Server-safe (no JS).

export default function Plate({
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
    <div className={`plate ${className}`}>
      {(title || meta) && (
        <div className="plate-head">
          <span className="plate-title">{title}</span>
          {meta ? <span className="plate-meta">{meta}</span> : null}
        </div>
      )}
      <div className={`plate-body ${bodyClass}`}>{children}</div>
    </div>
  );
}
