import type { Metadata } from "next";
import { resources } from "@/content/resources";
import { ExtLink, PageHeader, valueColor } from "@/components/ui";

export const metadata: Metadata = { title: "Resources" };

export default function Resources() {
  return (
    <>
      <PageHeader label="Self-Learning Resources" title={<>Four stories, <em>four values</em></>} />
      <section className="section" style={{ paddingTop: 16 }}>
        <div className="container" style={{ display: "grid", gap: 28 }}>
          {resources.map((r) => {
            const c = { "--c": valueColor[r.value] } as React.CSSProperties;
            return (
              <article key={r.title} className="card" style={c}>
                <div className="story">
                  <ExtLink href={r.url} className="book" style={c}>
                    {r.image ? (
                      <img src={r.image} alt={r.title} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
                    ) : (
                      <>
                        <span className="value">{r.value}</span>
                        <h3>{r.title}</h3>
                        <span className="read">Start Learning ↗</span>
                      </>
                    )}
                  </ExtLink>
                  <div>
                    <span className="value-label">{r.value}</span>
                    <h3>{r.title}</h3>
                    <p style={{ color: "var(--ink-2)", marginTop: 12 }}>{r.summary}</p>
                    <p className="lesson">{r.lesson}</p>
                    <ExtLink href={r.url} className="btn btn-primary btn-sm">Start Learning ↗</ExtLink>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
