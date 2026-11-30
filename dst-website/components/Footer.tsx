import Link from "next/link";
import { nav, site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>{site.name}</h4>
            <p style={{ maxWidth: 420 }}>{site.tagline}. A research lab in the {site.department}.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              {nav.slice(1).map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <p style={{ marginBottom: 8 }}>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <p style={{ fontSize: "0.92rem" }}>{site.address.join(", ")}</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Digital Storytelling Lab, City University of Hong Kong</span>
          <span>Draft v0.1</span>
        </div>
      </div>
    </footer>
  );
}
