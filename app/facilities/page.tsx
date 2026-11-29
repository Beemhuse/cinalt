import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { SiteImage } from "@/components/site-image";

export const metadata: Metadata = { title: "Our Facility", description: "Learn about CINALT’s automated stainless-steel chemical blending plant with 10,000-litre capacity and local laboratory support." };

export default function FacilitiesPage() {
  return (
    <>
      <PageHero eyebrow="Our facility" title="Local production. Practical capability." description="Our blending plant, laboratory and distribution network help us meet customer requirements with local expertise and international reach." image="/images/blending-plant.webp" />
      <section className="section facility-lead">
        <div className="shell facility-lead-grid"><div><SectionHeading eyebrow="Cinalt chemical blending plant" title="Built to formulate and manufacture in-country." /><p className="body-copy">Cinalt’s automated stainless-steel blending plant has a production capacity of 10,000 litres of oilfield and industrial chemicals, including water-based and oil-based products. It also has a manual operating mode and a sample collection point for laboratory analysis.</p><p className="body-copy">The plant strengthens local production capability and supports Nigerian-developed products, while drawing on international partners and supply chains.</p></div><div className="capacity-card"><span className="capacity-number">10,000</span><span className="capacity-unit">litres</span><p>production capacity for oilfield and industrial chemicals</p><span className="capacity-rule" />
          <span className="capacity-foot">Automated and manual blending capability</span></div></div>
      </section>
      <section className="image-story-section">
        <div className="shell image-story-grid">
          <SiteImage src="/images/blending-line.webp" alt="Cinalt chemical blending line" width={1000} height={700} />
          <div><p className="eyebrow light-eyebrow">Quality and control</p><h2>Manufacturing that meets the demands of the field.</h2><p>Automation and control support timely production and consistent quality. Our laboratory supports technical formulation, research, sample analysis and production chemistry simulations.</p></div>
        </div>
      </section>
      <section className="section facility-gallery-section">
        <div className="shell"><SectionHeading eyebrow="Our operations" title="A network designed to support customers." body="We manage offices and distribution assets in Lagos and Port Harcourt, backed by logistics providers and technology that support reliable delivery." />
          <div className="facility-gallery"><figure><SiteImage src="/images/warehouse.webp" alt="Cinalt warehouse" width={700} height={480} /><figcaption>Warehouse and distribution</figcaption></figure><figure><SiteImage src="/images/lab-technician.webp" alt="Technician working in a laboratory" width={700} height={480} /><figcaption>Laboratory analysis</figcaption></figure><figure><SiteImage src="/images/blending-plant.webp" alt="Chemical blending equipment" width={700} height={480} /><figcaption>Blending operations</figcaption></figure></div>
        </div>
      </section>
      <section className="facility-local-content"><div className="shell local-content-inner"><div><p className="eyebrow light-eyebrow">Local content</p><h2>Building Nigerian capability through local operations.</h2></div><div><p>Through our partnerships and local operations, we support the development of Nigerian talent through knowledge transfer and thought leadership. We firmly support the Nigerian Content Act in the oil and gas industry.</p><Link className="button button-light" href="/contact-us?topic=visit">Arrange a facility visit <span aria-hidden="true">→</span></Link></div></div></section>
    </>
  );
}
