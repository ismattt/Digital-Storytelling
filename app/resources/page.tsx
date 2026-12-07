import type { Metadata } from "next";
import { BookStack, Star } from "@/components/Doodles";
import { resources } from "@/content/resources";
import { ExtLink, PageHeader, valueColor } from "@/components/ui";

export const metadata: Metadata = { title: "Resources" };

export default function Resources() {
  return (
    <>
      <PageHeader doodle={<><BookStack style={{ width: 170 }} /><Star style={{ width: 30 }} color="var(--love)" /></>} label="Self-Learning Resources" title={<>Exploring values <em>through stories</em></>} intro="Our research and teaching cover a broad range of values. These stories are a few examples, each built around one value, that learners can explore on their own." />
      <section className="section" style={{ paddingTop: 16 }}>
        <div className="container" style={{ display: "grid", gap: 28 }}>
          {resources.map((r) => {
            const c = { "--c": valueColor[r.value] } as React.CSSProperties;
            return (
              <article key={r.title} className="card" style={c}>
                <div className="story">
                  <ExtLink href={r.url} className={r.image ? "cover-book" : "book"} style={c}>
                    {r.image ? (
                      <img src={r.image} alt={`${r.title} book cover`} />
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
