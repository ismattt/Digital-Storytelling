import Link from "next/link";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { resources } from "@/content/resources";
import { StatusBadge } from "@/components/ui";
import YouTube from "@/components/YouTube";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">{site.department}</span>
            <h1>{site.heading}</h1>
            <p className="hero-lead">{site.mission}</p>
            <div className="hero-actions">
              <Link href="/projects" className="btn btn-primary">Projects</Link>
              <Link href="/about" className="btn btn-outline">About us</Link>
            </div>
          </div>
          <YouTube id={site.homeVideo} title={site.heading} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Projects</h2>
            <Link href="/projects" className="link-arrow">All projects →</Link>
          </div>
          <div className="grid grid-2">
            {projects.map((p) => (
              <div key={p.title} className="card">
                <div className="card-body">
                  <div className="meta-row">
                    <StatusBadge status={p.status} />
                    <span className="grant">{p.grant}</span>
                  </div>
                  <h3>{p.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <h2>Self-Learning Resources</h2>
            <Link href="/resources" className="link-arrow">All resources →</Link>
          </div>
          <div className="grid grid-4">
            {resources.map((r) => (
              <a key={r.title} href={r.url} target="_blank" rel="noreferrer" className="card" style={{ textDecoration: "none" }}>
                <div className="card-body">
                  <span className="value-label">{r.value}</span>
                  <h3 style={{ marginTop: 8 }}>{r.title}</h3>
                  <span className="spacer" />
                  <span className="link-arrow">Start Learning ↗</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta">
            <div>
              <h2>Contact us</h2>
              <p>{site.contactIntro}</p>
            </div>
            <a href={`mailto:${site.email}`} className="btn">Email us</a>
          </div>
        </div>
      </section>
    </>
  );
}
