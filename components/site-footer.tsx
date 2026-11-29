import Link from "next/link";
import { SiteImage } from "@/components/site-image";

const nav = [
  ["About Us", "/about-us/"],
  ["Our Products", "/our-products/"],
  ["Our Services", "/our-services/"],
  ["Our Facility", "/facilities/"],
  ["Contact", "/contact-us/"],
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand-block">
          <Link href="/" className="footer-logo" aria-label="Cinalt Resources home">
            <SiteImage src="/images/cinalt-company-logo.jpg" alt="CINALT Resources Nigeria Limited, Fluids & Offshore Solutions" width={430} height={180} sizes="220px" />
          </Link>
          <p>Specialty chemicals and offshore solutions, backed by local production and technical support.</p>
          <p className="footer-parent">A <a href="https://primeatlanticgroup.com/service/cinalt-resources-nigeria-limited/" target="_blank" rel="noreferrer">Prime Atlantic company <span aria-hidden="true">↗</span></a></p>
          <a className="footer-email" href="mailto:info@cinalt.com">info@cinalt.com</a>
        </div>
        <div>
          <p className="footer-heading">Explore</p>
          <ul className="footer-links">
            {nav.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}
          </ul>
        </div>
        <div>
          <p className="footer-heading">Lagos Office</p>
          <p>1st/2nd Floor, TCF Tower<br />33 Adeola Hopewell Street<br />Victoria Island, Lagos</p>
          <a className="footer-map" href="https://maps.google.com/?q=TCF+Tower+33+Adeola+Hopewell+Street+Victoria+Island+Lagos" target="_blank" rel="noreferrer">Open in Maps ↗</a>
          <a href="tel:+2342014606130">+234 (0201) 460 6130</a>
        </div>
        <div>
          <p className="footer-heading">Port Harcourt Office</p>
          <p>Trans Amadi Facilities Limited<br />Plot 129–132, Trans Amadi Layout<br />Former Michelin Yard, Port Harcourt</p>
          <a className="footer-map" href="https://maps.google.com/?q=Trans+Amadi+Facilities+Limited+Plot+129+132+Trans+Amadi+Layout+Port+Harcourt" target="_blank" rel="noreferrer">Open in Maps ↗</a>
          <a href="tel:+23484557121">+234 (8) 455 7121</a>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} Cinalt Resources Limited. A Prime Atlantic company.</span>
        <Link href="/privacy-policy/">Privacy Policy</Link>
      </div>
    </footer>
  );
}
