"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SiteImage } from "@/components/site-image";

const links = [
  ["About Us", "/about-us/"],
  ["Products", "/our-products/"],
  ["Services", "/our-services/"],
  ["Our Facility", "/facilities/"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let previous = window.scrollY;
    const onScroll = () => {
      const current = window.scrollY;
      setHidden(current > 150 && current > previous + 2);
      if (current < 80 || current < previous - 2) setHidden(false);
      previous = current;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <div className="utility-bar">
        <div className="shell utility-inner">
          <span>Specialty chemicals. Local expertise. Reliable delivery.</span>
          <div className="utility-links">
            <a href="mailto:info@cinalt.com">info@cinalt.com</a>
            <span className="utility-divider" />
            <a href="tel:+2342014606130">+234 (0201) 460 6130</a>
          </div>
        </div>
      </div>
      <header className={`site-header ${hidden ? "header-hidden" : ""}`}>
        <div className="shell nav-inner">
          <Link href="/" aria-label="Cinalt Resources home" className="brand" onClick={() => setOpen(false)}>
            <SiteImage src="/images/cinalt-company-logo.jpg" alt="Cinalt Resources Limited" width={430} height={180} sizes="172px" priority />
          </Link>
          <button
            className={`menu-toggle ${open ? "is-open" : ""}`}
            type="button"
            aria-expanded={open}
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen((value) => !value)}
          >
            <span /><span /><span />
          </button>
          <nav className={`main-nav ${open ? "nav-open" : ""}`} aria-label="Main navigation">
            <Link href="/" onClick={() => setOpen(false)}>Home</Link>
            {links.map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>
            ))}
            <Link href="/contact-us?topic=quote" className="nav-contact" onClick={() => setOpen(false)}>
              Request a quote <span aria-hidden="true">→</span>
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
