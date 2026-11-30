import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { resources } from "@/content/resources";
import { PageHeader, StatusBadge, ValueTag } from "@/components/ui";
import YouTube from "@/components/YouTube";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: getProject(slug)?.shortTitle ?? "Project" };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const isValues = p.slug === "grf";
  const hasDetails = !!(p.rationale || p.implementation || p.members);

  return (
    <>
      <PageHeader crumbs={[{ href: "/projects", label: "Projects" }]} eyebrow={p.grant} title={p.title} />

      <section className="section">
        <div className="container two-col">
          <div className="prose">
            <h2 style={{ fontSize: "1.6rem" }}>About this project</h2>
            <p style={{ fontSize: "1.1rem" }}>{p.summary}</p>

            {p.rationale && (
              <>
                <h3 style={{ marginTop: 32 }}>Why this project</h3>
                <ul>{p.rationale.map((r) => <li key={r}>{r}</li>)}</ul>
              </>
            )}

            {p.aims && (
              <>
                <h3 style={{ marginTop: 32 }}>{isValues ? "Core values" : "Areas of growth"}</h3>
                <div className="chip-row">
                  {p.aims.map((a) => (isValues ? <ValueTag key={a} value={a} /> : <span key={a} className="chip">{a}</span>))}
                </div>
              </>
            )}

            {p.implementation && (
              <>
                <h3 style={{ marginTop: 32 }}>How it was carried out</h3>
                <ul>{p.implementation.map((r) => <li key={r}>{r}</li>)}</ul>
              </>
            )}

            {!hasDetails && (
              <p className="note" style={{ marginTop: 24 }}>
                Draft note: more details for this project (aims, team, outcomes) will be added once the team shares them.
              </p>
            )}
          </div>

          <aside>
            <div className="side-box">
              <h4>Status</h4>
              <p><StatusBadge status={p.status} /></p>
              <h4>Funding</h4>
              <p>{p.grant}</p>
              {p.links && (
                <>
                  <h4>Links</h4>
                  <ul className="list" style={{ marginBottom: 0 }}>
                    {p.links.map((l) => (
                      <li key={l.url} style={{ padding: "10px 0" }}>
                        <a href={l.url} target="_blank" rel="noreferrer" className="link-arrow">{l.label} ↗</a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </aside>
        </div>
      </section>

      {p.members && (
        <section className="section section-alt">
          <div className="container">
            <h2 style={{ fontSize: "1.6rem" }}>Project team</h2>
            <div className="grid grid-3" style={{ marginTop: 24 }}>
              {p.members.map((m) => (
                <div key={m.name} className="card" style={{ padding: 20 }}>
                  <h3 style={{ fontSize: "1.05rem", marginBottom: 2 }}>{m.name}</h3>
                  <p className="muted" style={{ margin: 0, fontSize: "0.92rem" }}>{m.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {isValues && (
        <section className="section">
          <div className="container">
            <div className="section-head">
              <h2 style={{ fontSize: "1.6rem" }}>Teaching resources</h2>
              <Link href="/resources" className="link-arrow">All resources →</Link>
            </div>
            <div className="grid grid-4">
              {resources.map((r) => (
                <div key={r.title} className="card" style={{ padding: 20 }}>
                  <ValueTag value={r.value} />
                  <h3 style={{ marginTop: 12, fontSize: "1.1rem" }}>{r.title}</h3>
                  <p style={{ margin: 0 }}>{r.lesson}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.videos && (
        <section className="section">
          <div className="container">
            <h2 style={{ fontSize: "1.6rem" }}>Project sharing</h2>
            <div className="grid grid-2" style={{ marginTop: 24 }}>
              {p.videos.map((v) => (
                <div key={v.youtubeId}>
                  <YouTube id={v.youtubeId} title={v.title} />
                  <p style={{ marginTop: 10, fontWeight: 600 }}>{v.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
