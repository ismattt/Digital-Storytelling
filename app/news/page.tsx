import type { Metadata } from "next";
import { events, news } from "@/content/news";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "News & Events" };

export default function News() {
  return (
    <>
      <PageHeader eyebrow="Updates" title="News & events" lead="Workshops, briefings and news about our projects." />
      <section className="section" style={{ paddingTop: 48 }}>
        <div className="container grid grid-2" style={{ gap: 56 }}>
          <div>
            <h2 style={{ fontSize: "1.6rem" }}>Events</h2>
            <ul className="list">
              {events.map((e) => (
                <li key={e.title} style={{ display: "flex", gap: 20 }}>
                  <div style={{ minWidth: 76, textAlign: "center", background: "var(--card)", border: "1px solid var(--line)", borderRadius: 12, padding: "8px 4px", height: "fit-content" }}>
                    <div style={{ fontFamily: "var(--serif)", fontSize: "1.6rem", lineHeight: 1 }}>{e.date.split(" ")[0]}</div>
                    <div className="muted" style={{ fontSize: "0.8rem", fontWeight: 700 }}>{e.date.split(" ").slice(1).join(" ")}</div>
                  </div>
                  <div>
                    <span className="pub-title">{e.title}</span>
                    <span className="pub-meta">{[e.time, e.place].filter(Boolean).join(" · ")}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 style={{ fontSize: "1.6rem" }}>In the news</h2>
            <ul className="list">
              {news.map((n) => (
                <li key={n.url}>
                  <a href={n.url} target="_blank" rel="noreferrer" className="pub-title">{n.title} ↗</a>
                  <span className="pub-meta">{n.source}{n.date ? ` · ${n.date}` : ""}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
