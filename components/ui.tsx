import Link from "next/link";
import type { ReactNode } from "react";

export const valueColor: Record<string, string> = {
  Empathy: "var(--empathy)",
  Resilience: "var(--resilience)",
  Love: "var(--love)",
  Teamwork: "var(--teamwork)",
};

export function initials(name: string) {
  const clean = name.replace(/^(Prof\.|Dr\.|Mr\.|Ms\.)\s*/, "").replace(/\(.*?\)/g, "").trim();
  const parts = clean.split(/\s+/);
  return (parts[0][0] + (parts[1]?.[0] ?? "")).toUpperCase();
}

export function Avatar({ name, photo, large }: { name: string; photo?: string; large?: boolean }) {
  return (
    <div className={`avatar ${large ? "avatar-lg" : ""}`} aria-hidden={!photo}>
      {photo ? <img src={photo} alt={name} /> : initials(name)}
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  lead,
  crumbs,
}: {
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  crumbs?: { href: string; label: string }[];
}) {
  return (
    <section className="page-header">
      <div className="container">
        {crumbs && (
          <div className="breadcrumb">
            {crumbs.map((c) => (
              <span key={c.href}>
                <Link href={c.href}>{c.label}</Link>
                {" / "}
              </span>
            ))}
          </div>
        )}
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 style={title.length > 90 ? { fontSize: "clamp(1.8rem, 3.6vw, 2.6rem)" } : undefined}>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  );
}

export function StatusBadge({ status }: { status: "Active" | "Finished" }) {
  return <span className={`badge ${status === "Active" ? "badge-active" : "badge-finished"}`}>{status}</span>;
}

export function ValueTag({ value }: { value: string }) {
  return (
    <span className="value-tag" style={{ ["--c" as string]: valueColor[value] }}>
      {value}
    </span>
  );
}
