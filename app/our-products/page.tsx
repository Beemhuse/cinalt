import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import Link from "next/link";
import { SiteImage } from "@/components/site-image";

export const metadata: Metadata = { title: "Our Products", description: "Explore CINALT oilfield chemicals, MacDermid subsea fluids, Wilhelmsen marine products and plastic recycling chemicals." };

const oilfield = [
  { title: "Production optimisation", text: "Demulsifiers, deoilers and reverse demulsifiers, antifoams and foamers for oil, gas, amine, glycol and seawater systems." },
  { title: "Flow assurance", text: "Pour point depressants (PPDs), scale inhibitors for carbonate and sulphate systems, and scale dissolvers." },
  { title: "Asset integrity", text: "Corrosion inhibitors, biocides, oxygen scavengers, H₂S scavengers and hydrotest products." },
  { title: "Commodity and gas treatment", text: "Tri-ethylene glycol, mono-ethylene glycol, methanol, hydrochloric acid, sodium hypochlorite and aMDEA." },
];

const macdermid = [
  ["Subsea control fluids", "Oceanic water-based hydraulic fluids for modern subsea production control systems."],
  ["Blow-out prevention fluids", "Erifon fluids for blow-out preventer and hydraulic compensator systems used in drilling operations."],
  ["Motion compensator fluids", "Explosion-resistant fluids for riser tensioner, drill string compensator and related systems."],
  ["Flushing, testing and storage", "Fluids developed with offshore component manufacturers for umbilicals and equipment."],
  ["Ancillary and specialty products", "Leak tracers, cleaning products, specialty greases and rust preventives."],
];

const wilhelmsen = [
  "Cleaning solutions for decks, cargo holds, galleys and toilets",
  "Water and fuel treatment products and test kits",
  "Boiler treatment chemicals and test kits",
  "Sewage treatment products",
  "Welding and surface preparation equipment",
  "Refrigeration solutions and refrigerants",
  "Marine ropes and mooring solutions",
  "Equipment and tools for vessel maintenance",
];

const recycling = [
  "Plastic washing chemicals",
  "Antifoams",
  "Detergents",
  "Separation agents",
];

export default function ProductsPage() {
  return (
    <>
      <PageHero eyebrow="Our products" title="Chemical solutions for real operating conditions." description="Our portfolio spans locally blended oilfield chemicals, subsea production and drilling fluids, marine maintenance products and plastic recycling chemicals." image="/images/product-chemicals.webp" />
      <section className="section product-intro">
        <div className="shell product-intro-grid"><SectionHeading eyebrow="Product portfolio" title="The right chemistry, from production to vessel." body="CINALT supports offshore and onshore operators, subsea drilling and production teams, marine fleets, manufacturers and plastic recyclers." /><div className="product-intro-aside"><p>Our product specialists help customers understand operating conditions and choose appropriate products, application support and monitoring options.</p><Link className="text-link" href="/contact-us?topic=product">Ask about a product <span aria-hidden="true">→</span></Link></div></div>
      </section>
      <nav className="product-index shell" aria-label="Product categories">
        <a href="#oilfield-chemicals">01 <span>Oilfield</span></a>
        <a href="#macdermid">02 <span>MacDermid</span></a>
        <a href="#wilhelmsen">03 <span>Wilhelmsen</span></a>
        <a href="#plastic-recycling">04 <span>Recycling</span></a>
      </nav>
      <section className="section product-section">
        <div className="shell">
          <div className="product-section-heading" id="oilfield-chemicals"><span className="section-index">01</span><div><p className="eyebrow">Made and supported locally</p><h2>Oilfield chemicals</h2><p>Chemical treatment, application technologies and technical services for oil and gas exploration and production facilities.</p></div><SiteImage src="/images/oilfield-plant.webp" alt="Oilfield production infrastructure" width={700} height={500} /></div>
          <div className="product-cards">{oilfield.map((p, i) => <article className="product-card" key={p.title}><span>0{i + 1}</span><h3>{p.title}</h3><p>{p.text}</p></article>)}</div>
          <Link className="text-link" href="/contact-us?topic=product&product=Oilfield%20chemicals">Ask about oilfield chemicals <span aria-hidden="true">→</span></Link>
        </div>
      </section>
      <section className="section light-section product-section">
        <div className="shell">
          <div className="product-section-heading" id="macdermid"><span className="section-index">02</span><div><p className="eyebrow">Authorised Nigerian distributor</p><h2>MacDermid Offshore Solutions</h2><p>Specialty chemicals and technical services for offshore oil production and drilling, including the OCEANIC®, ERIFON® and PELAGIC® fluid portfolios.</p></div><SiteImage src="/images/macdermid-lab.webp" alt="Offshore chemical laboratory analysis" width={700} height={500} /></div>
          <div className="product-list-grid">{macdermid.map(([title, text], i) => <article key={title}><span className="list-mark">0{i + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
          <p className="product-support-note"><strong>Fluid monitoring support</strong> Cinalt and MacDermid provide laboratory analysis for used oil samples through our Fluid Monitoring Programme.</p>
          <Link className="text-link" href="/contact-us?topic=product&product=MacDermid%20Offshore%20Solutions">Ask about MacDermid products <span aria-hidden="true">→</span></Link>
        </div>
      </section>
      <section className="section product-section">
        <div className="shell">
          <div className="product-section-heading" id="wilhelmsen"><span className="section-index">03</span><div><p className="eyebrow">Authorised Nigerian distributor</p><h2>Wilhelmsen Ships Service</h2><p>Marine products for vessel operation and maintenance, including Unitor™, Nalfleet™, Navadan™, Timm™ and Klüber™ brands.</p></div><SiteImage src="/images/marine-supply.webp" alt="Marine supply and logistics" width={700} height={500} /></div>
          <div className="marine-products">{wilhelmsen.map((item, i) => <div className="marine-product" key={item}><span>0{i + 1}</span><p>{item}</p></div>)}</div>
          <Link className="text-link" href="/contact-us?topic=product&product=Wilhelmsen%20marine%20products">Ask about Wilhelmsen products <span aria-hidden="true">→</span></Link>
        </div>
      </section>
      <section className="section light-section product-section">
        <div className="shell">
          <div className="product-section-heading" id="plastic-recycling"><span className="section-index">04</span><div><p className="eyebrow">Industrial and recycling applications</p><h2>Plastic recycling chemicals</h2><p>Process chemicals to support washing and separation stages in plastic recycling operations.</p></div><SiteImage src="/images/product-chemicals.webp" alt="Chemical products for industrial processing" width={700} height={500} /></div>
          <div className="marine-products">{recycling.map((item, i) => <div className="marine-product" key={item}><span>0{i + 1}</span><p>{item}</p></div>)}</div>
          <Link className="text-link" href="/contact-us?topic=product&product=Plastic%20recycling%20chemicals">Ask about recycling chemicals <span aria-hidden="true">→</span></Link>
        </div>
      </section>
      <section className="home-cta"><div className="shell home-cta-inner"><div><p className="eyebrow light-eyebrow">Need technical or product information?</p><h2>Our team can help you find the right solution.</h2></div><Link className="button button-light" href="/contact-us?topic=technical">Contact Cinalt <span aria-hidden="true">→</span></Link></div></section>
    </>
  );
}
