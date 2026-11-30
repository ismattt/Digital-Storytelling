import Link from "next/link";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { resources } from "@/content/resources";
import { outputs } from "@/content/about";
import { Chapter, ExtLink, PagePattern, Scribble, StatusBadge, valueColor } from "@/components/ui";
import YouTube from "@/components/YouTube";
import { BookStack, PaperPlane, SpeechBubble, Star } from "@/components/Doodles";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="hero-kicker">{site.department}</span>
            <h1>
              Digital Storytelling in <em>Culture, Value</em> &amp; <Scribble>Language</Scribble> Education
            </h1>
            <p className="hero-lead">{site.mission}</p>
            <div className="hero-actions">
              <Link href="/projects" className="btn btn-primary">Explore our projects</Link>
              <Link href="/resources" className="btn btn-outline">Self-Learning Resources</Link>
            </div>
          </div>
          <div className="collage">
            <PaperPlane className="d-plane" />
            <Star className="d-star-1" />
            <Star className="d-star-2" color="var(--empathy)" />
            <BookStack className="d-books" />
            <figure className="snap snap-1">
              <img src="/images/project-crac.jpg" alt="Primary school students taking part in a digital storytelling session" />
              <figcaption>Positive and Life Education</figcaption>
            </figure>
            <figure className="snap snap-2">
              <img src="/images/project-qef.jpg" alt="QEF project photo" />
              <figcaption>QEF project</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Values: the four stories */}
      <section className="section band">
        <div className="container">
          <Chapter
            n="Chapter 1"
            title={<>Four values, <em>four stories</em></>}
            aside={<Link href="/resources" className="link-arrow">All resources →</Link>}
          />
          <div className="shelf">
            {resources.map((r) => (
              <ExtLink key={r.title} href={r.url} className="book" style={{ "--c": valueColor[r.value] } as React.CSSProperties}>
                {r.image && <img src={r.image} alt="" className="book-cover" />}
                <span className="value">{r.value}</span>
                <h3>{r.title}</h3>
                <p>{r.lesson}</p>
                <span className="read">Start Learning ↗</span>
              </ExtLink>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="section">
        <div className="container">
          <Chapter
            n="Chapter 2"
            title={<>Our <em>projects</em></>}
            aside={<Link href="/projects" className="link-arrow">All projects →</Link>}
          />
          <div className="grid grid-2">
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
                  <p className="grant">Grant Received: {p.grant}</p>
                  <span className="spacer" />
                  {p.url && <div><ExtLink href={p.url} className="btn btn-outline btn-sm">Explore more ↗</ExtLink></div>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Video */}
      <section className="section band">
        <div className="container video-wrap">
          <div style={{ position: "relative" }}>
            <Chapter n="Chapter 3" title={<>See digital storytelling <em>in action</em></>} />
            <SpeechBubble className="d-bubble" />
          </div>
          <YouTube id={site.homeVideo} title={site.heading} />
        </div>
      </section>

      {/* Outputs */}
      <section className="section">
        <div className="container">
          <Chapter
            n="Chapter 4"
            title={<>From the <em>lab</em></>}
            aside={<Link href="/about#outputs" className="link-arrow">Lab-related Outputs →</Link>}
          />
          <div className="covers">
            {outputs.map((o) => {
              const inner = (
                <>
                  <div className="cover-img">{o.image && <img src={o.image} alt={o.title} />}</div>
                  <span className="type">{o.type} · {o.year}</span>
                  <h3>{o.title}</h3>
                  <p className="cite">{o.authors} ({o.year})</p>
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

      {/* Contact */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="endpage">
            <PaperPlane className="d-end-plane" />
            <div className="dots" aria-hidden="true">
              {Object.values(valueColor).map((c) => <span key={c} style={{ background: c }} />)}
            </div>
            <div>
              <span className="chapter-label" style={{ color: "#f0a9c0" }}>The next chapter</span>
              <h2>Write the next story <em>with us</em></h2>
              <p>{site.contactIntro}</p>
            </div>
            <Link href="/contact" className="btn">Contact us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
