import type { Metadata } from "next";
import { resources } from "@/content/resources";
import { PageHeader, ValueTag, valueColor } from "@/components/ui";

export const metadata: Metadata = { title: "Resources" };

export default function Resources() {
  return (
    <>
      <PageHeader
        eyebrow="Self-learning resources"
        title="Stories for learning English and values"
        lead="Each story comes with free online learning activities built around one core value. Open a story to start learning."
      />
      <section className="section">
        <div className="container grid grid-4">
          {resources.map((r) => (
            <article key={r.title} className="card" style={{ padding: 20 }}>
              <div className="cover" style={{ ["--c" as string]: valueColor[r.value] }}>
                <span>{r.value}</span>
                <strong>{r.title}</strong>
              </div>
              <ValueTag value={r.value} />
              <h3 style={{ marginTop: 12 }}>{r.title}</h3>
              <p>{r.summary}</p>
              <p style={{ fontStyle: "italic", color: "var(--ink)" }}>{r.lesson}</p>
              <span className="spacer" />
              <a href={r.url} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ justifyContent: "center" }}>
                Start learning ↗
              </a>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
