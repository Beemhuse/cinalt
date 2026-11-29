import Link from "next/link";
import { CookieSettingsButton } from "@/components/cookie-consent";

const nav = [
  ["About Us", "/about-us/"],
  ["Our Products", "/our-products/"],
  ["Our Services", "/our-services/"],
  ["Our Facility", "/facilities/"],
  ["Contact", "/contact-us/"],
  ["Privacy Notice", "/privacy-policy/"],
  ["Cookie Policy", "/cookie-policy/"],
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-top">
        <h2 data-split>Specialty chemistry, backed by local capability.</h2>
        <Link href="/contact-us/" className="footer-corner" aria-label="Contact Cinalt" data-cursor="Contact"><span aria-hidden="true">↗</span></Link>
      </div>
      <div className="shell footer-grid">
        <div className="footer-brand-block">
          <Link href="/" className="footer-logo" aria-label="Cinalt Resources home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/cinalt-logo-white.svg" alt="CINALT Resources Nigeria Limited, Fluids & Offshore Solutions" width={170} height={71} />
          </Link>
          <p>Specialty chemicals and offshore solutions, backed by local production and technical support.</p>
          <p className="footer-parent">A <a href="https://primeatlanticnigeria.com" target="_blank" rel="noreferrer">Prime Atlantic company <span aria-hidden="true">↗</span></a></p>
          <Link className="button button-light" href="/contact-us?topic=quote">Get a quote <span aria-hidden="true">→</span></Link>
        </div>
        <div>
          <p className="footer-heading">Quick links</p>
          <ul className="footer-links">
            {nav.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}
          </ul>
        </div>
        <div>
          <p className="footer-heading">Lagos office</p>
          <p>1st/2nd Floor, TCF Tower<br />33 Adeola Hopewell Street<br />Victoria Island, Lagos</p>
          <a href="tel:+2342014606130">+234 (0201) 460 6130</a>
          <a className="footer-email" href="mailto:info@cinalt.com">info@cinalt.com</a>
          <a href="https://maps.google.com/?q=TCF+Tower+33+Adeola+Hopewell+Street+Victoria+Island+Lagos" target="_blank" rel="noreferrer">Open in Maps ↗</a>
        </div>
        <div>
          <p className="footer-heading">Port Harcourt office</p>
          <p>Trans Amadi Facilities Limited<br />Plot 129–132, Trans Amadi Layout<br />Former Michelin Yard, Port Harcourt</p>
          <a href="tel:+23484557121">+234 (8) 455 7121</a>
          <a href="https://maps.google.com/?q=Trans+Amadi+Facilities+Limited+Plot+129+132+Trans+Amadi+Layout+Port+Harcourt" target="_blank" rel="noreferrer">Open in Maps ↗</a>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} Cinalt Resources Limited. A Prime Atlantic company.</span>
        <span className="footer-legal"><Link href="/privacy-policy/">Privacy Notice</Link><Link href="/cookie-policy/">Cookie Policy</Link><CookieSettingsButton /></span>
      </div>
    </footer>
  );
}
