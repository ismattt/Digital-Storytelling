import Link from "next/link";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { publications } from "@/content/publications";
import { events, news } from "@/content/news";
import { StatusBadge, valueColor } from "@/components/ui";
import StoryArt from "@/components/StoryArt";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">{site.department}</span>
            <h1>
              Digital storytelling in <em>culture, value</em> and language education
            </h1>
            <p className="lead">{site.mission}</p>
            <div className="hero-actions">
              <Link href="/projects" className="btn btn-primary">Explore our projects</Link>
              <Link href="/resources" className="btn btn-ghost">Free story resources</Link>
            </div>
          </div>
          <StoryArt />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">What we teach through stories</span>
              <h2>Four core values</h2>
            </div>
            <Link href="/resources" className="link-arrow">See the story resources →</Link>
          </div>
          <div className="grid grid-4">
            {site.values.map((v) => (
              <div key={v.name} className="card value-card" style={{ ["--c" as string]: valueColor[v.name] }}>
                <h3>{v.name}</h3>
                <p style={{ margin: 0 }}>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Research</span>
              <h2>Our projects</h2>
            </div>
            <Link href="/projects" className="link-arrow">All projects →</Link>
          </div>
          <div className="grid grid-2">
            {projects.map((p) => (
              <Link key={p.slug} href={`/projects/${p.slug}`} className="card card-link">
                <div className="meta-row">
                  <StatusBadge status={p.status} />
                  <span className="grant">{p.grant}</span>
                </div>
                <h3>{p.shortTitle}</h3>
                <p>{p.summary}</p>
                <span className="spacer" />
                <span className="link-arrow">Read more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container grid grid-2" style={{ gap: 56 }}>
          <div>
            <span className="eyebrow">Latest</span>
            <h2>News & events</h2>
            <ul className="list">
              {events.slice(0, 2).map((e) => (
                <li key={e.title}>
                  <span className="pub-title">{e.title}</span>
                  <span className="pub-meta">{e.date}{e.time ? ` · ${e.time}` : ""}</span>
                </li>
              ))}
              {news.slice(0, 1).map((n) => (
                <li key={n.url}>
                  <a href={n.url} target="_blank" rel="noreferrer" className="pub-title">{n.title}</a>
                  <span className="pub-meta">{n.source}</span>
                </li>
              ))}
            </ul>
            <p style={{ marginTop: 20 }}><Link href="/news" className="link-arrow">All news & events →</Link></p>
          </div>
          <div>
            <span className="eyebrow">Recent publications</span>
            <h2>From the lab</h2>
            <ul className="list">
              {publications.slice(0, 3).map((p) => (
                <li key={p.title}>
                  <span className="pub-title">{p.title}</span>
                  <span className="pub-meta">{p.authors} ({p.year}). <em>{p.venue}</em></span>
                </li>
              ))}
            </ul>
            <p style={{ marginTop: 20 }}><Link href="/publications" className="link-arrow">All publications →</Link></p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta">
            <div>
              <h2>Work with us</h2>
              <p>We welcome schools that want to bring our projects into their classrooms, and students who want to join the team.</p>
            </div>
            <Link href="/contact" className="btn">Get in touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}
