import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { SiteImage } from "@/components/site-image";
import { MagneticButton, Counter } from "@/components/motion-system";

const strengths = [
  { n: "01", title: "100% Nigerian-owned and managed", text: "Local knowledge and international partnerships support energy, marine and industrial customers." },
  { n: "02", title: "10,000-litre blending capacity", text: "Automated production supports oil-based and water-based oilfield and industrial chemicals." },
  { n: "03", title: "Technical support in-country", text: "Laboratory analysis, fluid monitoring and after-sales support help customers manage chemical performance." },
  { n: "04", title: "Distribution across Nigeria", text: "Lagos and Port Harcourt assets and logistics support help move products closer to customers." },
];

const capabilities = [
  { title: "Oilfield chemicals", text: "Demulsifiers, pour point depressants, corrosion and scale inhibitors, sodium hypochlorite and more.", image: "/images/oilfield-plant.webp", href: "/our-products#oilfield-chemicals" },
  { title: "Subsea control fluids", text: "Production control, BOP and motion compensator fluids with specialist technical support.", image: "/images/macdermid-lab.webp", href: "/our-products#macdermid" },
  { title: "Marine solutions", text: "Cleaning and water treatment chemicals, ropes, welding consumables and vessel maintenance products.", image: "/images/marine-supply.webp", href: "/our-products#wilhelmsen" },
  { title: "Recycling chemicals", text: "Washing chemicals, detergents, antifoams and separation agents for plastic recycling operations.", image: "/images/laboratory.webp", href: "/our-products#plastic-recycling" },
];

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <SiteImage className="home-hero-image" src="/images/oilfield-hero.webp" alt="Industrial oilfield and chemical production facility" fill priority sizes="100vw" />
        <div className="home-hero-overlay" aria-hidden="true" />
        <div className="shell home-hero-content">
          <p className="eyebrow light-eyebrow">CINALT RESOURCES LIMITED</p>
          <h1>Oilfield chemicals.<br /><em>Fluids that perform.</em></h1>
          <p className="hero-copy">Nigerian-made oilfield chemicals and specialist fluid solutions for energy, marine, manufacturing and recycling operations.</p>
          <div className="button-row">
            <MagneticButton className="button button-primary" href="/our-products">Explore our products <span aria-hidden="true">→</span></MagneticButton>
            <MagneticButton className="button button-ghost" href="/contact-us">Talk to our team <span aria-hidden="true">→</span></MagneticButton>
          </div>
          <div className="hero-proof"><span className="proof-line" /> Nigerian-owned. Made and supported locally. Connected globally.</div>
        </div>
        <div className="hero-scroll">LOCAL BLENDING <span /> 10,000 L</div>
      </section>

      <section className="section section-intro-block">
        <div className="shell intro-grid">
          <div className="intro-image-wrap">
            <SiteImage className="intro-image" src="/images/blending-plant.webp" alt="Cinalt chemical blending equipment" width={1100} height={800} />
            <div className="image-caption"><span className="caption-mark" /> 10,000 litres of local blending capacity</div>
          </div>
          <div className="intro-copy">
            <SectionHeading eyebrow="Who we are" title="Specialty chemistry, backed by local capability." />
            <p>CINALT Resources Limited is 100% Nigerian-owned and managed. We manufacture oilfield chemicals and source commodity and specialty products for energy, marine, manufacturing and recycling operations.</p>
            <p>Our offer brings together local blending, laboratory analysis, fluid monitoring, technical support and distribution, with specialist products from international partners.</p>
            <Link className="text-link" href="/about-us">About Cinalt <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="strength-band">
        <div className="shell strength-grid">
          {strengths.map((item) => (
            <article className="strength-card" key={item.n}>
              <span className="strength-number">{item.n}</span>
              <h3>{item.n === "02" ? <><Counter value={10000} label="litres blending capacity" />-litre blending capacity</> : item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section capability-section">
        <div className="shell">
          <div className="section-row">
            <SectionHeading eyebrow="What we do" title="Products and technical support for complex operations." body="From production chemicals and subsea fluids to marine maintenance and recycling, our teams help customers choose and manage fit-for-purpose products." />
            <Link className="text-link section-side-link" href="/our-services">Explore our services <span aria-hidden="true">→</span></Link>
          </div>
          <div className="capability-grid">
            {capabilities.map((item, index) => (
              <Link className="capability-card" href={item.href} key={item.title}>
                <div className="capability-image"><SiteImage src={item.image} alt="" width={900} height={600} /><span>0{index + 1}</span></div>
                <div className="capability-content"><h3>{item.title}</h3><p>{item.text}</p><span className="card-arrow">Explore <b aria-hidden="true">→</b></span></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="partner-section">
        <div className="shell partner-inner">
          <div><p className="eyebrow">Trusted relationships</p><h2>Working with recognised global partners.</h2></div>
          <div className="partner-logos">
            <Link href="/our-products#macdermid" aria-label="Explore MacDermid products"><SiteImage src="/images/macdermid.png" alt="MacDermid Offshore Solutions" width={360} height={100} /></Link>
            <Link href="/our-products#wilhelmsen" aria-label="Explore Wilhelmsen products"><SiteImage src="/images/wilhelmsen.png" alt="Wilhelmsen Ships Service" width={360} height={100} /></Link>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div className="shell home-cta-inner">
          <div><p className="eyebrow light-eyebrow">Let’s work together</p><h2>Looking for a dependable chemical and offshore solutions partner?</h2></div>
          <div className="button-row"><MagneticButton className="button button-light" href="/contact-us">Start a conversation <span aria-hidden="true">→</span></MagneticButton><a className="button button-ghost" href="tel:+2342014606130">Call Lagos <span aria-hidden="true">☎</span></a></div>
        </div>
      </section>
    </>
  );
}
