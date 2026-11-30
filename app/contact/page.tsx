import type { Metadata } from "next";
import { site } from "@/content/site";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Contact us"
        title="Let's work together"
        lead="We welcome schools that want to bring our digital storytelling projects into their classrooms. If you're a prospective student interested in joining the team, we'd love to hear from you too."
      />
      <section className="section">
        <div className="container grid grid-2">
          <div className="card contact-card">
            <span className="eyebrow">Email</span>
            <h3><a href={`mailto:${site.email}`}>{site.email}</a></h3>
            <p className="muted" style={{ margin: 0 }}>The best way to reach the team.</p>
          </div>
          <div className="card contact-card">
            <span className="eyebrow">Postal address</span>
            <address style={{ fontStyle: "normal", fontSize: "1.1rem" }}>
              {site.address.map((l) => <div key={l}>{l}</div>)}
            </address>
          </div>
        </div>
      </section>
    </>
  );
}
