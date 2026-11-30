import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { ExtLink, PageHeader, StatusBadge } from "@/components/ui";

export const metadata: Metadata = { title: "Projects" };

export default function Projects() {
  return (
    <>
      <PageHeader title="Projects" />
      <section className="section">
        <div className="container grid grid-2">
          {projects.map((p) => (
            <article key={p.title} className="card">
              {p.image ? <img src={p.image} alt="" className="card-img" /> : <div className="card-img-empty">Work in progress</div>}
              <div className="card-body">
                <div className="meta-row">
                  <StatusBadge status={p.status} />
                </div>
                <h3>{p.title}</h3>
                <p className="grant" style={{ marginBottom: 20 }}>Grant Received: {p.grant}</p>
                <span className="spacer" />
                {p.url && (
                  <div>
                    <ExtLink href={p.url} className="btn btn-outline btn-sm">Explore more ↗</ExtLink>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
