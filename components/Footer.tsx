import Link from "next/link";
import { nav, site } from "@/content/site";
import { valueColor } from "@/components/ui";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>{site.name}</h4>
            <p style={{ maxWidth: 400, margin: 0 }}>{site.department}</p>
            <div className="footer-values" aria-hidden="true">
              {Object.values(valueColor).map((c) => <span key={c} style={{ background: c }} />)}
            </div>
          </div>
          <div>
            <h4>Pages</h4>
            <ul>
              {nav.map((n) => (
                <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <p style={{ marginBottom: 8 }}><a href={`mailto:${site.email}`}>{site.email}</a></p>
            <p style={{ fontSize: ".92rem" }}>{site.address.join(", ")}</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span>Draft v0.4</span>
        </div>
      </div>
    </footer>
  );
}
