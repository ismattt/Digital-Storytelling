import type { Metadata } from "next";
import { site } from "@/content/site";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <PageHeader title="Contact us" intro={site.contactIntro} />
      <section className="section">
        <div className="container grid grid-2">
          <div className="card contact-card">
            <span className="eyebrow">Postal Address</span>
            <address style={{ fontStyle: "normal", fontSize: "1.1rem" }}>
              {site.address.map((l) => <div key={l}>{l}</div>)}
            </address>
          </div>
          <div className="card contact-card">
            <span className="eyebrow">Email</span>
            <h3><a href={`mailto:${site.email}`}>{site.email}</a></h3>
          </div>
        </div>
      </section>
    </>
  );
}
