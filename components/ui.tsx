export function initials(name: string) {
  const clean = name.replace(/^(Prof\.|Dr\.|Mr\.|Ms\.)\s*/, "").trim();
  const parts = clean.split(/\s+/);
  return (parts[0][0] + (parts[1]?.[0] ?? "")).toUpperCase();
}

export function Avatar({ name, photo, large }: { name: string; photo?: string; large?: boolean }) {
  return (
    <div className={`avatar ${large ? "avatar-lg" : ""}`}>
      {photo ? <img src={photo} alt={name} /> : <span aria-hidden="true">{initials(name)}</span>}
    </div>
  );
}

export function PageHeader({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <section className="page-header">
      <div className="container">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
      </div>
    </section>
  );
}

export function StatusBadge({ status }: { status: "Active" | "Finished" }) {
  return <span className={`badge ${status === "Active" ? "badge-active" : "badge-finished"}`}>{status}</span>;
}

export function ExtLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  );
}
