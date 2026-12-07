import type { ReactNode } from "react";

export function Arrow({ direction = "right" }: { direction?: "right" | "diagonal" | "left" }) {
  return (
    <span className={`arrow arrow-${direction}`} aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12h17m-6-6 6 6-6 6" />
      </svg>
    </span>
  );
}

export function Brand() {
  return (
    <a href="#top" className="brand" aria-label="Retro Interior Company home">
      <span className="brand-mark" aria-hidden="true"><span /></span>
      <span>Retro Interior Co.<small>Interior Design Studio</small></span>
    </a>
  );
}

export function Action({ children, href, light = false }: { children: ReactNode; href: string; light?: boolean }) {
  return <a href={href} className={`action${light ? " action-light" : ""}`}>{children}<Arrow /></a>;
}

export function Heading({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="eyebrow" data-rise>{label}</p>
      <h2 className="section-title" data-heading>{children}</h2>
    </div>
  );
}
