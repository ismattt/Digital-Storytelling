import type { Metadata } from "next";
import { publications, media } from "@/content/publications";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Publications" };

export default function Publications() {
  const years = [...new Set(publications.map((p) => p.year))].sort((a, b) => b - a);
  return (
    <>
      <PageHeader eyebrow="Research outputs" title="Publications" lead="Journal articles and book chapters from the lab." />
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container two-col">
          <div>
            {years.map((y) => (
              <div key={y}>
                <h2 className="pub-year">{y}</h2>
                <ul className="list">
                  {publications.filter((p) => p.year === y).map((p) => (
                    <li key={p.title}>
                      {p.url ? (
                        <a href={p.url} target="_blank" rel="noreferrer" className="pub-title">{p.title}</a>
                      ) : (
                        <span className="pub-title">{p.title}</span>
                      )}
                      <span className="pub-meta">
                        {p.authors} ({p.year}). <em>{p.venue}</em> · {p.type}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <aside style={{ marginTop: 40 }}>
            <div className="side-box">
              <h4>Media coverage</h4>
              {media.map((m) => (
                <p key={m.title} style={{ fontSize: "0.95rem" }}>
                  <strong>{m.outlet}</strong> <span className="badge">{m.lang}</span>
                  <br />
                  {m.title}
                </p>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
