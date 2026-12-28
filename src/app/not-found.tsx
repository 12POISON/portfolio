import Link from "next/link";

export default function NotFound() {
  return (
    <div className="nf" data-chapter="who">
      <span className="nf-code mono">404</span>
      <h1 className="nf-title">This page was never committed.</h1>
      <p className="nf-copy">The audit chain is intact. The path is not. Return to the index.</p>
      <p className="nf-action">
        <Link href="/" data-hover className="btn btn-primary">
          Index
        </Link>
      </p>
    </div>
  );
}
