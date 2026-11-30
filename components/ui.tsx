import type { ReactNode } from "react";

// Colour for each of the four values used across the site.
export const valueColor: Record<string, string> = {
  Empathy: "var(--empathy)",
  Resilience: "var(--resilience)",
  Love: "var(--love)",
  Teamwork: "var(--teamwork)",
};

export function initials(name: string) {
  const clean = name.replace(/^(Prof\.|Dr\.|Mr\.|Ms\.)\s*/, "").trim();
  const parts = clean.split(/\s+/);
  return (parts[0][0] + (parts[1]?.[0] ?? "")).toUpperCase();
}

export function Avatar({ name, photo, color }: { name: string; photo?: string; color?: string }) {
  return (
    <div className="avatar" style={color ? ({ "--c": color } as React.CSSProperties) : undefined}>
      {photo ? <img src={photo} alt={name} /> : <span aria-hidden="true">{initials(name)}</span>}
    </div>
  );
}

// Hand-drawn underline for a word in a heading.
export function Scribble({ children, color = "var(--teamwork)" }: { children: ReactNode; color?: string }) {
  return (
    <span className="scribble">
      {children}
      <svg viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true">
        <path d="M2 9 C 40 3, 80 12, 120 6 S 180 4, 198 8" stroke={color} strokeWidth="4" fill="none" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export function Chapter({ n, title, intro, aside }: { n?: string; title: ReactNode; intro?: string; aside?: ReactNode }) {
  return (
    <div className="chapter">
      <div>
        {n && <span className="chapter-label">{n}</span>}
        <h2>{title}</h2>
        {intro && <p>{intro}</p>}
      </div>
      {aside}
    </div>
  );
}

export function PageHeader({
  label,
  title,
  intro,
  doodle,
}: {
  label?: string;
  title: ReactNode;
  intro?: string;
  doodle?: ReactNode;
}) {
  return (
    <section className="page-header">
      <div className="container" style={{ position: "relative" }}>
        {doodle && <div className="page-doodle">{doodle}</div>}
        {label && <span className="chapter-label">{label}</span>}
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
      </div>
    </section>
  );
}

export function StatusBadge({ status }: { status: "Active" | "Finished" }) {
  return <span className={`badge ${status === "Active" ? "badge-active" : "badge-finished"}`}>{status}</span>;
}

export function ExtLink({
  href,
  children,
  className,
  style,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className} style={style}>
      {children}
    </a>
  );
}

// Small open-book logo mark.
export function BookMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="var(--berry)" />
      <path d="M20 13 C 16 10.5, 11.5 10.5, 8.5 11.5 V 28.5 C 11.5 27.5, 16 27.5, 20 30 Z" fill="#fff" />
      <path d="M20 13 C 24 10.5, 28.5 10.5, 31.5 11.5 V 28.5 C 28.5 27.5, 24 27.5, 20 30 Z" fill="#f6dfe7" />
      <circle cx="13" cy="7" r="2" fill="var(--teamwork)" />
      <circle cx="20" cy="5.5" r="2" fill="var(--love)" />
      <circle cx="27" cy="7" r="2" fill="var(--resilience)" />
    </svg>
  );
}

// Decorative pattern for project cards without a photo yet.
export function PagePattern() {
  const colors = ["var(--empathy)", "var(--resilience)", "var(--love)", "var(--teamwork)"];
  return (
    <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {Array.from({ length: 9 }).map((_, i) => (
        <path
          key={i}
          d={`M-20 ${40 + i * 26} C 100 ${10 + i * 26}, 260 ${80 + i * 26}, 420 ${30 + i * 26}`}
          stroke={colors[i % 4]}
          strokeOpacity=".28"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}
