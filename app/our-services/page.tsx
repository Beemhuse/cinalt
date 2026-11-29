import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { SiteImage } from "@/components/site-image";

export const metadata: Metadata = { title: "Our Services", description: "Discover CINALT blending, toll production, chemical procurement, laboratory analysis, fluid monitoring, warehousing and subsea training." };

const services = [
  "Automated blending of oil-based and water-based oilfield and industrial chemicals",
  "Third-party toll blending and local production support",
  "Procurement and supply of specialty and commodity chemicals",
  "Fluid monitoring programmes and after-sales support",
  "Laboratory analysis, sample testing and result interpretation",
  "Professional warehousing to protect product condition",
  "Supply-chain coordination and delivery through Lagos and Port Harcourt assets",
  "Training and development for subsea practitioners",
];

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Our services" title="Technical support beyond the product." description="From blending and laboratory analysis to fluid monitoring, warehousing and subsea training, CINALT supports customers through the product lifecycle." image="/images/laboratory.webp" />
      <section className="section">
        <div className="shell service-intro-grid"><div><SectionHeading eyebrow="How we support you" title="From blending and testing to delivery and after-sales care." body="We bring local capability and specialist product knowledge together to support the full operating cycle." /><Link className="button button-primary" href="/contact-us?topic=technical">Discuss your requirements <span aria-hidden="true">→</span></Link></div><div className="service-image"><SiteImage src="/images/operations-lab.webp" alt="Cinalt laboratory and production operations" width={900} height={600} /></div></div>
      </section>
      <section className="section light-section">
        <div className="shell">
          <SectionHeading eyebrow="Our capabilities" title="Support for your operation at every stage." />
          <div className="service-list-grid">{services.map((text, i) => <article key={text}><span>0{i + 1}</span><p>{text}</p></article>)}</div>
        </div>
      </section>
      <section className="section safety-section">
        <div className="shell safety-grid"><div><p className="eyebrow">Safe use and product stewardship</p><h2>Safety data sheets</h2><p>We are committed to protecting human health and the environment. Our Safety Data Sheets provide guidance on the safe use, storage and disposal of products.</p><p>SDS for products manufactured by MacDermid Offshore Solutions and Wilhelmsen Ships Service are available upon request.</p><Link className="text-link" href="/contact-us?topic=sds">Request an SDS <span aria-hidden="true">→</span></Link></div><SiteImage src="/images/laboratory.webp" alt="Laboratory analysis supports safe product use" width={900} height={600} /></div>
      </section>
    </>
  );
}
