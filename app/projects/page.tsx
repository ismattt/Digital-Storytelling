import type { Metadata } from "next";
import { Pencil, Star } from "@/components/Doodles";
import { projects } from "@/content/projects";
import { ExtLink, PagePattern, PageHeader, StatusBadge } from "@/components/ui";

export const metadata: Metadata = { title: "Projects" };

export default function Projects() {
  return (
    <>
      <PageHeader doodle={<><Pencil style={{ width: 150 }} /><Star style={{ width: 30 }} color="var(--resilience)" /></>} label="Projects" title={<>Research that brings stories <em>into classrooms</em></>} />
      <section className="section" style={{ paddingTop: 16 }}>
        <div className="container grid grid-2">
          {projects.map((p, i) => (
            <article key={p.title} className="card">
              {p.image ? (
                <img src={p.image} alt="" className="project-img" />
              ) : (
                <div className="project-wip"><PagePattern /><span>Work in progress</span></div>
              )}
              <div className="card-body">
                <div className="meta-row">
                  <span className="project-no">No. {String(i + 1).padStart(2, "0")}</span>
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
