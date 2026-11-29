"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { MagneticButton } from "@/components/motion-system";
import { SiteImage } from "@/components/site-image";

/* ---------------- Hero slider ---------------- */
const slides = [
  {
    image: "/images/oilfield-plant.webp",
    eyebrow: "Cinalt Resources Limited",
    lines: ["Oilfield chemicals.", "Fluids that perform."],
    copy: "Nigerian-made oilfield chemicals and specialist fluid solutions for energy, marine, manufacturing and recycling operations.",
    tag: "Production · Flow assurance · Asset integrity",
  },
  {
    image: "/images/blending-plant.webp",
    eyebrow: "Local blending capability",
    lines: ["Blended in Nigeria.", "Built for the field."],
    copy: "Our automated blending plant produces oil-based and water-based oilfield and industrial chemicals, backed by laboratory analysis.",
    tag: "10,000-litre automated blending plant",
  },
  {
    image: "/images/marine-supply.webp",
    eyebrow: "Authorised distributor",
    lines: ["Subsea and marine.", "Supplied locally."],
    copy: "Authorised Nigerian distributor for MacDermid Offshore Solutions and Wilhelmsen Ships Service, with in-country technical support.",
    tag: "MacDermid · Wilhelmsen",
  },
];
const SLIDE_MS = 7000;

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [dir, setDir] = useState(1);
  const [hidden, setHidden] = useState(false);
  const drag = useRef<{ x: number; y: number } | null>(null);

  const go = useCallback((next: number, direction = 1) => {
    setIndex((current) => {
      const target = (next + slides.length) % slides.length;
      if (target === current) return current;
      setLeaving(current);
      setDir(direction);
      return target;
    });
  }, []);

  // Autoplay: every 7 seconds, always. Only waits while the browser tab is hidden.
  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);
  useEffect(() => {
    if (hidden) return;
    const t = window.setTimeout(() => go(index + 1, 1), SLIDE_MS);
    return () => window.clearTimeout(t);
  }, [index, hidden, go]);

  // Swipe / drag to change slides.
  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    drag.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const start = drag.current;
    drag.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - start.y)) go(index + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  };

  const slide = slides[index];
  return (
    <section
      className={`ax-hero ${hidden ? "is-paused" : ""}`}
      data-dir={dir}
      aria-roledescription="carousel"
      aria-label="Cinalt highlights"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => { drag.current = null; }}
    >
      {slides.map((s, i) => (
        <div key={s.image} className={`ax-hero-slide ${i === index ? "is-active" : i === leaving ? "is-leaving" : ""}`} aria-hidden={i !== index}>
          <SiteImage src={s.image} alt="" priority={i === 0} sizes="100vw" width={1600} height={1100} />
        </div>
      ))}
      <div className="shell ax-hero-inner">
        <Link href="/facilities/" className="ax-hero-card" data-cursor="Facility">
          <SiteImage src="/images/blending-line.webp" alt="" width={240} height={180} sizes="112px" />
          <span><b>10,000 L local blending</b><small>See our plant and laboratory</small></span>
          <i aria-hidden="true">→</i>
        </Link>
        <div className="ax-hero-content" key={index} aria-live="polite">
          <p className="eyebrow light-eyebrow">{slide.eyebrow}</p>
          <h1>
            <span className="ln"><span>{slide.lines[0]}</span></span>
            <span className="ln"><span className="accent">{slide.lines[1]}</span></span>
          </h1>
          <p className="ax-hero-copy">{slide.copy}</p>
          <div className="button-row">
            <MagneticButton className="button button-primary" href="/our-products">Explore our products <span aria-hidden="true">→</span></MagneticButton>
            <MagneticButton className="button button-ghost" href="/contact-us" label="Talk">Talk to our team <span aria-hidden="true">→</span></MagneticButton>
          </div>
        </div>
      </div>
      <div className="ax-hero-rail">
        <button className="ax-round" type="button" aria-label="Next slide" onClick={() => go(index + 1, 1)}>→</button>
        <button className="ax-round" type="button" aria-label="Previous slide" onClick={() => go(index - 1, -1)}>←</button>
      </div>
      <div className="ax-hero-foot">
        <div className="shell">
          <span className="ax-count"><b>{String(index + 1).padStart(2, "0")}</b> <span>/ {String(slides.length).padStart(2, "0")}</span></span>
          <div className="ax-bars">
            {slides.map((s, i) => (
              <button
                key={s.image}
                type="button"
                aria-label={`Show slide ${i + 1}`}
                aria-current={i === index}
                className={i === index ? "is-active" : i < index ? "is-done" : ""}
                style={{ ["--dur" as string]: `${SLIDE_MS}ms` }}
                onClick={() => go(i, i < index ? -1 : 1)}
              ><i key={i === index ? `a${index}` : "i"} /></button>
            ))}
          </div>
          <span className="ax-hero-tag">{slide.tag}</span>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Capability grid ---------------- */
const icons = [
  <svg key="0" viewBox="0 0 40 40" className="ax-icon" aria-hidden="true"><circle cx="15" cy="23" r="12" fill="currentColor" /><circle className="r" cx="27" cy="14" r="9" /></svg>,
  <svg key="1" viewBox="0 0 40 40" className="ax-icon" aria-hidden="true"><circle cx="20" cy="20" r="14" fill="none" stroke="currentColor" strokeWidth="2.5" /><path d="M20 6a14 14 0 0 1 0 28z" fill="currentColor" /><circle className="r" cx="31" cy="9" r="5" /></svg>,
  <svg key="2" viewBox="0 0 40 40" className="ax-icon" aria-hidden="true"><rect x="4" y="10" width="20" height="20" fill="currentColor" /><rect x="17" y="4" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" /><rect className="r" x="27" y="27" width="9" height="9" /></svg>,
  <svg key="3" viewBox="0 0 40 40" className="ax-icon" aria-hidden="true"><path d="M4 34 20 6l16 28z" fill="none" stroke="currentColor" strokeWidth="2.5" /><circle className="r" cx="20" cy="25" r="6" /></svg>,
  <svg key="4" viewBox="0 0 40 40" className="ax-icon" aria-hidden="true"><rect x="13" y="4" width="14" height="10" fill="currentColor" /><path d="M15 14v8L7 34h26l-8-12v-8" fill="none" stroke="currentColor" strokeWidth="2.5" /><circle className="r" cx="20" cy="29" r="4" /></svg>,
  <svg key="5" viewBox="0 0 40 40" className="ax-icon" aria-hidden="true"><rect x="4" y="16" width="22" height="14" fill="currentColor" /><path d="M26 20h6l4 5v5H26z" fill="none" stroke="currentColor" strokeWidth="2.5" /><circle className="r" cx="11" cy="33" r="4" /><circle className="r" cx="31" cy="33" r="4" /></svg>,
];

const capabilities = [
  { title: "Oilfield chemicals", text: "Demulsifiers, pour point depressants, corrosion and scale inhibitors, sodium hypochlorite and more.", image: "/images/oilfield-plant.webp", href: "/our-products#oilfield-chemicals" },
  { title: "Subsea control fluids", text: "Production control, BOP and motion compensator fluids with specialist technical support.", image: "/images/macdermid-lab.webp", href: "/our-products#macdermid" },
  { title: "Marine solutions", text: "Cleaning and water treatment chemicals, ropes, welding consumables and vessel maintenance products.", image: "/images/marine-supply.webp", href: "/our-products#wilhelmsen" },
  { title: "Recycling chemicals", text: "Washing chemicals, detergents, antifoams and separation agents for plastic recycling operations.", image: "/images/product-chemicals.webp", href: "/our-products#plastic-recycling" },
  { title: "Laboratory analysis", text: "Sample testing, fluid monitoring programmes and result interpretation from our in-house laboratory.", image: "/images/lab-technician.webp", href: "/our-services" },
  { title: "Warehousing & logistics", text: "Professional warehousing and delivery through our Lagos and Port Harcourt assets.", image: "/images/warehouse.webp", href: "/facilities" },
];

export function CapabilityGrid() {
  const [active, setActive] = useState(0);
  return (
    <div className="ax-cap">
      <div className="ax-cap-grid">
        {capabilities.map((c, i) => (
          <article
            key={c.title}
            className={`ax-cap-item ${i === active ? "is-active" : ""}`}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            data-reveal
          >
            {icons[i]}
            <h3>{c.title}</h3>
            <p>{c.text}</p>
            <Link className="text-link" href={c.href}>View more <span aria-hidden="true">→</span></Link>
          </article>
        ))}
      </div>
      <figure className="ax-cap-media" style={{ margin: 0 }}>
        {capabilities.map((c, i) => (
          <SiteImage key={c.image} src={c.image} alt={i === active ? c.title : ""} className={i === active ? "is-active" : ""} width={1100} height={1300} sizes="(max-width: 1080px) 100vw, 40vw" />
        ))}
        <figcaption>{capabilities[active].title}</figcaption>
      </figure>
    </div>
  );
}

/* ---------------- Partner slider ---------------- */
const partners = [
  {
    logo: "/images/macdermid.png", name: "MacDermid Offshore Solutions", image: "/images/macdermid-lab.webp", href: "/our-products#macdermid",
    text: "Authorised Nigerian distributor of specialty chemicals and technical services for offshore production and drilling.",
    points: ["Subsea production control fluids", "Blow-out preventer fluids", "Motion compensator fluids"],
  },
  {
    logo: "/images/wilhelmsen.png", name: "Wilhelmsen Ships Service", image: "/images/marine-supply.webp", href: "/our-products#wilhelmsen",
    text: "Authorised Nigerian distributor of marine products for vessel operation and maintenance.",
    points: ["Water, fuel and boiler treatment", "Welding and surface preparation", "Marine ropes and mooring solutions"],
  },
  {
    logo: null, name: "Cinalt blending plant", image: "/images/blending-plant.webp", href: "/facilities",
    text: "Our automated stainless-steel plant formulates and manufactures oilfield and industrial chemicals in-country.",
    points: ["10,000-litre production capacity", "Automated and manual operating modes", "Sample point for laboratory analysis"],
  },
];

export function PartnerSlider() {
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const go = (next: number) => { setPrev(index); setIndex((next + partners.length) % partners.length); };
  return (
    <div className="ax-slider">
      <div className="ax-slider-text">
        {partners.map((p, i) => (
          <div key={p.name} className={`ax-slide-copy ${i === index ? "is-active" : ""}`} aria-hidden={i !== index}>
            {p.logo
              ? <span className="ax-logo"><SiteImage src={p.logo} alt={p.name} width={360} height={100} sizes="180px" /></span>
              : <span className="eyebrow light-eyebrow">Made in Nigeria</span>}
            <h3>{p.name}</h3>
            <p>{p.text}</p>
            <ul>{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
            <Link className="text-link" href={p.href} style={{ color: "#fff" }} tabIndex={i === index ? 0 : -1}>Learn more <span aria-hidden="true">→</span></Link>
          </div>
        ))}
        <div className="ax-slider-nav">
          <button type="button" aria-label="Previous" onClick={() => go(index - 1)}>←</button>
          <button type="button" aria-label="Next" onClick={() => go(index + 1)}>→</button>
          <span><b>{String(index + 1).padStart(2, "0")}</b> / {String(partners.length).padStart(2, "0")}</span>
        </div>
      </div>
      <div className="ax-slider-media">
        {partners.map((p, i) => (
          <SiteImage key={p.image} src={p.image} alt={i === index ? p.name : ""} className={i === index ? "is-active" : i === prev ? "was-active" : ""} width={1200} height={900} sizes="(max-width: 900px) 100vw, 55vw" />
        ))}
      </div>
    </div>
  );
}

/* ---------------- Why rows ---------------- */
const reasons = [
  { title: "100% Nigerian-owned", text: "Local knowledge and international partnerships support energy, marine and industrial customers.", image: "/images/operations-team.webp" },
  { title: "Local blending capacity", text: "Automated production supports oil-based and water-based oilfield and industrial chemicals.", image: "/images/blending-line.webp" },
  { title: "Technical support in-country", text: "Laboratory analysis, fluid monitoring and after-sales support help customers manage chemical performance.", image: "/images/operations-lab.webp" },
  { title: "Distribution across Nigeria", text: "Lagos and Port Harcourt assets and logistics support help move products closer to customers.", image: "/images/warehouse.webp" },
];

export function WhyRows() {
  const [active, setActive] = useState(0);
  return (
    <div className="ax-why">
      <div className="ax-why-media">
        {reasons.map((r, i) => (
          <SiteImage key={r.image} src={r.image} alt={i === active ? r.title : ""} className={i === active ? "is-active" : ""} width={900} height={950} sizes="(max-width: 1080px) 100vw, 35vw" />
        ))}
      </div>
      <ul className="ax-rows">
        {reasons.map((r, i) => (
          <li key={r.title} className={`ax-row ${i === active ? "is-active" : ""}`} onMouseEnter={() => setActive(i)} tabIndex={0} onFocus={() => setActive(i)}>
            <h3>{r.title}</h3>
            <p>{r.text}</p>
            <i aria-hidden="true">↗</i>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Marquee({ items }: { items: string[] }) {
  const track = (hidden: boolean) => (
    <div className="ax-marquee-track" aria-hidden={hidden || undefined}>
      {items.map((item) => <span key={item} style={{ display: "contents" }}><span>{item}</span><i /></span>)}
    </div>
  );
  return <div className="ax-marquee">{track(false)}{track(true)}</div>;
}
