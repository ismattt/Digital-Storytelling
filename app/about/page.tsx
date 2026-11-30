import type { Metadata } from "next";
import { director, members } from "@/content/team";
import { research, outputs, teaching, knowledgeTransfer } from "@/content/about";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { Avatar, ExtLink, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "About us" };

const sections = [
  { id: "director", label: "Lab Director" },
  { id: "members", label: "Lab Members" },
  { id: "research", label: "Research" },
  { id: "outputs", label: "Lab-related Outputs" },
  { id: "teaching", label: "Teaching" },
  { id: "knowledge-transfer", label: "Knowledge Transfer" },
];

export default function About() {
  return (
    <>
      <PageHeader title="About us" />
      <nav className="subnav" aria-label="About us sections">
        <div className="container">
          {sections.map((s) => <a key={s.id} href={`#${s.id}`}>{s.label}</a>)}
        </div>
      </nav>

      <section className="section" id="director">
        <div className="container">
          <div className="mission" style={{ marginBottom: 56 }}>
            <div>
              <span className="eyebrow">Our mission</span>
              <h2>{site.heading}</h2>
              <p>{site.mission}</p>
            </div>
            <div className="stats">
              <div className="stat"><strong>{projects.length}</strong><span>funded projects</span></div>
              <div className="stat"><strong>{projects.filter((p) => p.status === "Active").length}</strong><span>active projects</span></div>
              <div className="stat"><strong>{outputs.length}</strong><span>recent publications</span></div>
              <div className="stat"><strong>4</strong><span>self-learning story resources</span></div>
            </div>
          </div>
          <span className="eyebrow">Lab Director</span>
          <div className="card" style={{ marginTop: 12 }}>
            <div className="director">
              <Avatar name={director.name} photo={director.photo} large />
              <div>
                <h2>{director.name}</h2>
                {director.description.map((d) => <p key={d} style={{ color: "var(--ink-2)" }}>{d}</p>)}
                <ExtLink href={director.profileUrl} className="btn btn-primary btn-sm">View Profile ↗</ExtLink>
              </div>
            </div>
          </div>

          <div id="members" style={{ marginTop: 56 }}>
            <span className="eyebrow">Lab Members</span>
            <div className="grid grid-2" style={{ marginTop: 12 }}>
              {members.map((m) => (
                <div key={m.name} className="card">
                  <div className="person">
                    <Avatar name={m.name} photo={m.photo} />
                    <div>
                      <h3>{m.name}</h3>
                      <p style={{ color: "var(--ink-2)" }}>{m.title}</p>
                      <p className="muted">{m.org}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt" id="research">
        <div className="container">
          <h2>Research</h2>
          <ul className="item-list" style={{ marginTop: 24 }}>
            {research.map((r) => (
              <li key={r.title} style={{ gridTemplateColumns: "1fr" }}>
                <h3>{r.title}</h3>
                <div className="chip-links">
                  {r.links.map((l) => <ExtLink key={l.label} href={l.url} className="chip-link">{l.label} ↗</ExtLink>)}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="outputs">
        <div className="container">
          <h2>Lab-related Outputs</h2>
          <div className="grid grid-2" style={{ marginTop: 24 }}>
            {outputs.map((o) => (
              <article key={o.title} className="card">
                <div className="output">
                  {o.image ? <img src={o.image} alt={o.title} /> : <div />}
                  <div>
                    <span className="type">{o.type} · {o.year}</span>
                    <h3>{o.title}</h3>
                    <p className="cite">{o.authors} ({o.year}). <em>{o.source}</em></p>
                    {o.url && <ExtLink href={o.url} className="link-arrow">View publication ↗</ExtLink>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt" id="teaching">
        <div className="container">
          <h2>Teaching</h2>
          <ul className="item-list" style={{ marginTop: 24 }}>
            {teaching.map((t) => (
              <li key={t.title}>
                <h3>{t.title}</h3>
                <div className="chip-links">
                  {t.links.map((l) => <ExtLink key={l.label} href={l.url} className="chip-link">{l.label} ↗</ExtLink>)}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="knowledge-transfer">
        <div className="container">
          <h2>Knowledge Transfer</h2>
          <div style={{ marginTop: 24 }}>
            {knowledgeTransfer.map((k) => (
              <div key={k.title} className="kt-group">
                <h3>{k.title}</h3>
                <div className="chip-links">
                  {k.links.map((l) => <ExtLink key={l.label} href={l.url} className="chip-link">{l.label} ↗</ExtLink>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
