import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { milestones, team } from "@/content/team";
import { projects } from "@/content/projects";
import { publications, recognition, media, research } from "@/content/publications";
import { Avatar, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "About" };

export default function About() {
  const director = team.find((p) => p.group === "director")!;
  const members = team.filter((p) => p.group === "members");
  const investigators = team.filter((p) => p.group === "investigators");
  const active = projects.filter((p) => p.status === "Active").length;

  return (
    <>
      <PageHeader eyebrow="About us" title="Who we are and what we do" />

      {/* 1. Mission and impact */}
      <section className="section-tight" style={{ paddingTop: 56 }}>
        <div className="container">
          <div className="mission">
            <div>
              <span className="eyebrow">Our mission</span>
              <h2>Stories that help students grow</h2>
              <p style={{ fontSize: "1.1rem" }}>{site.mission}</p>
            </div>
            <div className="stats">
              <div className="stat"><strong>{projects.length}</strong><span>funded research projects</span></div>
              <div className="stat"><strong>{active}</strong><span>projects running now</span></div>
              <div className="stat"><strong>{publications.length}+</strong><span>recent publications</span></div>
              <div className="stat"><strong>4</strong><span>core values taught through stories</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Team */}
      <section className="section" id="team">
        <div className="container">
          <span className="eyebrow">Our team</span>
          <h2>The people behind the research</h2>

          <div className="card" style={{ marginTop: 32, padding: 40 }}>
            <div className="director">
              <Avatar name={director.name} photo={director.photo} large />
              <div>
                <span className="eyebrow" style={{ marginBottom: 4 }}>{director.role}</span>
                <h3 style={{ fontSize: "1.8rem" }}>{director.name}</h3>
                <p className="muted" style={{ marginBottom: 0 }}>{director.title}</p>
                <div className="tags">{director.focus?.map((f) => <span key={f} className="tag">{f}</span>)}</div>
                <p>{director.bio}</p>
                {director.profileUrl && (
                  <a href={director.profileUrl} className="link-arrow" target="_blank" rel="noreferrer">CityU Scholars profile →</a>
                )}
              </div>
            </div>
          </div>

          <h3 style={{ marginTop: 48 }}>Lab members</h3>
          <div className="grid grid-3">
            {members.map((p) => (
              <div key={p.name} className="card">
                <div className="person">
                  <Avatar name={p.name} photo={p.photo} />
                  <div>
                    <h3>{p.name}</h3>
                    <p className="role">{p.role}</p>
                  </div>
                </div>
                {p.focus && <div className="tags" style={{ marginBottom: 0 }}>{p.focus.map((f) => <span key={f} className="tag">{f}</span>)}</div>}
              </div>
            ))}
          </div>

          <h3 style={{ marginTop: 48 }}>Collaborators and co-investigators</h3>
          <div className="grid grid-3">
            {investigators.map((p) => (
              <div key={p.name} className="card" style={{ padding: 20 }}>
                <div className="person">
                  <Avatar name={p.name} photo={p.photo} />
                  <div>
                    <h3>{p.name}</h3>
                    <p className="role">{p.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Milestones */}
      <section className="section section-alt" id="milestones">
        <div className="container two-col">
          <div>
            <span className="eyebrow">Our journey</span>
            <h2>Research milestones</h2>
            <ol className="timeline" style={{ marginTop: 32 }}>
              {milestones.map((m, i) => (
                <li key={m.title} className={i === milestones.length - 1 ? "future" : ""}>
                  <span className="when">{m.date}</span>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <aside>
            <div className="side-box">
              <h4>Recognition</h4>
              <ul className="list">
                {recognition.map((r) => (
                  <li key={r.title} style={{ padding: "14px 0" }}>
                    <span className="pub-title" style={{ fontSize: "1rem" }}>{r.title}</span>
                    <span className="pub-meta">{r.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="side-box" style={{ marginTop: 24 }}>
              <h4>Related research</h4>
              {research.map((r) => (
                <div key={r.title}>
                  <p style={{ fontWeight: 600, marginBottom: 8 }}>{r.title}</p>
                  <ul style={{ paddingLeft: "1.1em", margin: 0, fontSize: "0.95rem", color: "var(--ink-2)" }}>
                    {r.items.map((it) => <li key={it} style={{ marginBottom: 6 }}>{it}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <div className="side-box" style={{ marginTop: 24 }}>
              <h4>In the media</h4>
              {media.map((m) => (
                <p key={m.title} style={{ fontSize: "0.95rem" }}>
                  <strong>{m.outlet}</strong><br />{m.title}
                </p>
              ))}
              <Link href="/publications" className="link-arrow">Publications and coverage →</Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
