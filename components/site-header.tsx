"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  ["Home", "/"],
  ["About Us", "/about-us/"],
  ["Products", "/our-products/"],
  ["Services", "/our-services/"],
  ["Our Facility", "/facilities/"],
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    let previous = window.scrollY;
    const onScroll = () => {
      const current = window.scrollY;
      setSolid(current > 40);
      setHidden(current > 200 && current > previous + 2);
      if (current < 80 || current < previous - 2) setHidden(false);
      previous = current;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href.replace(/\/$/, "")));

  return (
    <header className={`site-header ${solid || open ? "is-solid" : ""} ${hidden && !open ? "header-hidden" : ""}`}>
      <div className="shell nav-inner">
        <Link href="/" aria-label="Cinalt Resources home" className="brand" onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/cinalt-logo-white.svg" alt="Cinalt Resources Nigeria Limited" width={150} height={62} />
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
          {links.map(([label, href]) => (
            <Link key={href} href={href} aria-current={isCurrent(href) ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <Link href="/contact-us?topic=quote" className="button button-light nav-contact" data-cursor="Quote" onClick={() => setOpen(false)}>
            Request a quote <span aria-hidden="true">→</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
