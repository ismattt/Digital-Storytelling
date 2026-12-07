import Link from "next/link";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { resources } from "@/content/resources";
import { outputs, knowledgeTransfer } from "@/content/about";
import { Chapter, ExtLink, Scribble, StatusBadge, valueColor } from "@/components/ui";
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

      {/* At a glance: who we are, what we do, what we have achieved */}
      <section className="section-sm glance-wrap">
        <div className="container">
          <div className="glance">
            <div className="glance-text">
              <span className="chapter-label">At a glance</span>
              <dl>
                <div><dt>Who we are</dt><dd>A research and teaching team in the Department of English at CityU, led by Prof. YU Baohua.</dd></div>
                <div><dt>What we do</dt><dd>We use digital storytelling and new technologies to support language learning, values education and intercultural understanding.</dd></div>
                <div><dt>What we have achieved</dt><dd>Funded projects with local schools, published research, and free story resources for teachers and learners.</dd></div>
              </dl>
            </div>
            <ul className="stats">
              <li><strong>{projects.length}</strong><span>funded projects</span></li>
              <li><strong>{outputs.length}</strong><span>publications</span></li>
              <li><strong>{knowledgeTransfer.length}</strong><span>media stories</span></li>
              <li><strong>Top 2%</strong><span>scientists list, Stanford (Prof. Yu)</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Video */}
      <section className="section band">
        <div className="container video-wrap">
          <div style={{ position: "relative" }}>
            <Chapter n="Chapter 1" title={<>See digital storytelling <em>in action</em></>} />
            <SpeechBubble className="d-bubble" />
          </div>
          <YouTube id={site.homeVideo} title={site.heading} />
        </div>
      </section>

      {/* Values: the four stories */}
      <section className="section">
        <div className="container">
          <Chapter
            n="Chapter 2"
            title={<>Exploring values through <em>digital storytelling</em></>}
            intro="Our research and teaching cover a broad range of values. The stories below are a few examples of how one story can open up a conversation about one value."
            aside={<Link href="/resources" className="link-arrow">More resources →</Link>}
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

      {/* Projects: compact list, full cards live on the Projects page */}
      <section className="section band">
        <div className="container">
          <Chapter n="Chapter 3" title={<>Our <em>projects</em></>} />
          <ol className="project-list">
            {projects.map((p, i) => (
              <li key={p.title}>
                <span className="project-no">No. {String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{p.title}</h3>
                  <span className="grant">{p.grant}</span>
                </div>
                <StatusBadge status={p.status} />
              </li>
            ))}
          </ol>
          <div style={{ marginTop: 32 }}>
            <Link href="/projects" className="btn btn-primary">See all projects</Link>
          </div>
        </div>
      </section>

      {/* Where to start: paths for different visitors */}
      <section className="section">
        <div className="container">
          <Chapter n="Where to start" title={<>Find what <em>you need</em></>} />
          <div className="grid grid-4 audience">
            <Link href="/resources" className="card fold"><div className="card-body">
              <h3>Teachers</h3><p>Ready-made story resources and ideas for bringing digital storytelling into class.</p>
              <span className="spacer" /><span className="link-arrow">Story resources →</span>
            </div></Link>
            <Link href="/resources" className="card fold"><div className="card-body">
              <h3>Students</h3><p>Self-learning stories you can explore at your own pace.</p>
              <span className="spacer" /><span className="link-arrow">Start learning →</span>
            </div></Link>
            <Link href="/about#outputs" className="card fold"><div className="card-body">
              <h3>Researchers</h3><p>Our publications, research highlights and the projects behind them.</p>
              <span className="spacer" /><span className="link-arrow">Read our work →</span>
            </div></Link>
            <Link href="/contact" className="card fold"><div className="card-body">
              <h3>Collaborators</h3><p>Schools and partners interested in running a project with us.</p>
              <span className="spacer" /><span className="link-arrow">Get in touch →</span>
            </div></Link>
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
