import type { Metadata } from "next";
import { SpeechBubble, Star } from "@/components/Doodles";
import { director, members } from "@/content/team";
import { research, outputs, teaching, knowledgeTransfer } from "@/content/about";
import { projects } from "@/content/projects";
import { resources } from "@/content/resources";
import { site } from "@/content/site";
import { Avatar, Chapter, ExtLink, PageHeader, initials } from "@/components/ui";

export const metadata: Metadata = { title: "About us" };

const sections = [
  { id: "mission", label: "Our Mission" },
  { id: "director", label: "Lab Director" },
  { id: "members", label: "Lab Members" },
  { id: "research", label: "Research" },
  { id: "outputs", label: "Lab-related Outputs" },
  { id: "teaching", label: "Teaching" },
  { id: "knowledge-transfer", label: "Knowledge Transfer" },
];

const memberColors = ["var(--resilience)", "var(--love)", "var(--empathy)", "var(--teamwork)"];

export default function About() {
  const stats = [
    { n: projects.length, label: "funded projects", c: "var(--berry)" },
    { n: projects.filter((p) => p.status === "Active").length, label: "active projects", c: "var(--resilience)" },
    { n: outputs.length, label: "recent publications", c: "var(--love)" },
    { n: resources.length, label: "self-learning story resources", c: "var(--teamwork)" },
  ];

  return (
    <>
      <PageHeader doodle={<><SpeechBubble style={{ width: 130 }} /><Star style={{ width: 34, marginLeft: -8 }} /></>} label="About us" title={<>The people and research behind <em>the stories</em></>} />
      <nav className="subnav" aria-label="About us sections">
        <div className="container">
          {sections.map((s) => <a key={s.id} href={`#${s.id}`}>{s.label}</a>)}
        </div>
      </nav>

      {/* Mission */}
      <section className="section-sm" id="mission" style={{ paddingTop: 56 }}>
        <div className="container">
          <div className="mission">
            <div>
              <span className="chapter-label">Our mission</span>
              <blockquote>{site.mission}</blockquote>
            </div>
            <div className="stats">
              {stats.map((s) => (
                <div key={s.label} className="stat" style={{ "--c": s.c } as React.CSSProperties}>
                  <strong>{s.n}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Director */}
      <section className="section" id="director">
        <div className="container">
          <Chapter n="Lab Director" title={director.name} />
          <div className="director">
            <figure className="polaroid" style={{ margin: 0 }}>
              {director.photo ? (
                <img src={director.photo} alt={director.name} />
              ) : (
                <div className="initials">{initials(director.name)}</div>
              )}
              <figcaption>{director.role}</figcaption>
            </figure>
            <div>
              {director.description.map((d) => (
                <p key={d} style={{ fontSize: "1.15rem", color: "var(--ink-2)" }}>{d}</p>
              ))}
              <ExtLink href={director.profileUrl} className="btn btn-primary" >View Profile ↗</ExtLink>
            </div>
          </div>

          <div id="members" style={{ marginTop: 88 }}>
            <Chapter n="Lab Members" title={<>Our <em>team</em></>} />
            <div className="grid grid-2">
              {members.map((m, i) => (
                <div key={m.name} className="card fold">
                  <div className="person">
                    <Avatar name={m.name} photo={m.photo} color={memberColors[i % memberColors.length]} />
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

      {/* Research */}
      <section className="section band" id="research">
        <div className="container">
          <Chapter n="Research" title={<>Research <em>highlights</em></>} />
          <ul className="item-list">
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

      {/* Outputs */}
      <section className="section" id="outputs">
        <div className="container">
          <Chapter n="Lab-related Outputs" title={<>Publications</>} />
          <div className="covers">
            {outputs.map((o) => {
              const inner = (
                <>
                  <div className="cover-img">{o.image && <img src={o.image} alt={o.title} />}</div>
                  <span className="type">{o.type} · {o.year}</span>
                  <h3>{o.title}</h3>
                  <p className="cite">{o.authors} ({o.year}). <em>{o.source}</em></p>
                </>
              );
              return o.url ? (
                <ExtLink key={o.title} href={o.url} className="cover-item">{inner}</ExtLink>
              ) : (
                <div key={o.title} className="cover-item">{inner}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Teaching */}
      <section className="section band" id="teaching">
        <div className="container">
          <Chapter n="Teaching" title={<>Teaching <em>recognition</em></>} />
          <ul className="item-list">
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

      {/* Knowledge transfer */}
      <section className="section" id="knowledge-transfer">
        <div className="container">
          <Chapter n="Knowledge Transfer" title={<>In the <em>media</em></>} />
          <ul className="item-list">
            {knowledgeTransfer.map((k) => (
              <li key={k.title} style={{ gridTemplateColumns: "1fr" }}>
                <h3>{k.title}</h3>
                <div className="chip-links">
                  {k.links.map((l) => <ExtLink key={l.label} href={l.url} className="chip-link">{l.label} ↗</ExtLink>)}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
