import type { Metadata } from "next";
import { PaperPlane } from "@/components/Doodles";
import { site } from "@/content/site";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <PageHeader doodle={<PaperPlane style={{ width: 220 }} />} label="Contact us" title={<>Let&apos;s write the next story <em>together</em></>} intro={site.contactIntro} />
      <section className="section" style={{ paddingTop: 16 }}>
        <div className="container grid grid-2">
          <div className="card contact-card fold" style={{ borderTop: "6px solid var(--resilience)" }}>
            <span className="chapter-label">Email</span>
            <h3 style={{ fontSize: "1.5rem" }}><a href={`mailto:${site.email}`}>{site.email}</a></h3>
            <p className="muted" style={{ margin: 0 }}>Schools and prospective students are welcome to get in touch.</p>
          </div>
          <div className="card contact-card fold" style={{ borderTop: "6px solid var(--love)" }}>
            <span className="chapter-label">Postal Address</span>
            <address style={{ fontStyle: "normal", fontSize: "1.15rem" }}>
              {site.address.map((l) => <div key={l}>{l}</div>)}
            </address>
          </div>
        </div>
      </section>
    </>
  );
}
