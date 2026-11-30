import type { Metadata } from "next";
import { resources } from "@/content/resources";
import { ExtLink, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Resources" };

export default function Resources() {
  return (
    <>
      <PageHeader title="Self-Learning Resources" />
      <section className="section">
        <div className="container grid grid-2">
          {resources.map((r) => (
            <article key={r.title} className="card">
              {r.image && <img src={r.image} alt={r.title} className="card-img" />}
              <div className="card-body">
                <span className="value-label">{r.value}</span>
                <h3 style={{ marginTop: 8, fontSize: "1.4rem" }}>{r.title}</h3>
                <p>{r.summary}</p>
                <p className="lesson">{r.lesson}</p>
                <span className="spacer" />
                <div>
                  <ExtLink href={r.url} className="btn btn-primary btn-sm">Start Learning ↗</ExtLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
