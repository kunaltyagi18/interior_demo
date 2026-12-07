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

export function ProcessIcon({ index }: { index: number }) {
  const paths = [
    "M4 20h24M6 20V8h20v12M10 20v-6h12v6M10 10h4m4 0h4M4 24h24M8 24v3m16-3v3",
    "M5 7h22v18H5zM5 13h22M11 7v18m8-12v12M19 19h8M8 4v3m16-3v3",
    "M6 25h20M8 25l6-16h4l6 16M12 18h8M16 5v4M5 8l4 4m18-4-4 4",
    "M8 27V5h16v22M5 27h22M11 27V8h10v19m-4-10h1M14 5V3h4v2",
  ];
  return <svg aria-hidden="true" width="52" height="52" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d={paths[index]} /></svg>;
}
