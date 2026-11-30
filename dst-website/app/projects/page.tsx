import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/content/projects";
import { PageHeader, StatusBadge } from "@/components/ui";

export const metadata: Metadata = { title: "Projects" };

export default function Projects() {
  const groups = [
    { label: "Active projects", items: projects.filter((p) => p.status === "Active") },
    { label: "Completed projects", items: projects.filter((p) => p.status === "Finished") },
  ];
  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Projects"
        lead="Funded research bringing digital storytelling into English and value education, from primary classrooms to teacher training."
      />
      {groups.map((g) => (
        <section key={g.label} className="section-tight">
          <div className="container">
            <h2 style={{ fontSize: "1.5rem", marginBottom: 24 }}>{g.label}</h2>
            <div className="grid grid-2">
              {g.items.map((p) => (
                <Link key={p.slug} href={`/projects/${p.slug}`} className="card card-link">
                  <div className="meta-row">
                    <StatusBadge status={p.status} />
                    <span className="grant">{p.grant}</span>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                  <span className="spacer" />
                  <span className="link-arrow">Explore project →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}
      <div style={{ height: 48 }} />
    </>
  );
}
