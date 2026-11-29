import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { SiteImage } from "@/components/site-image";

export const metadata: Metadata = { title: "About Us", description: "Learn about CINALT Resources Limited, a 100% Nigerian-owned chemical manufacturer and specialty-fluid partner within Prime Atlantic Group." };

const values = [
  ["Consistency", "Documented processes, detailed execution and predictable results."],
  ["Integrity", "Alignment of communications and deliverables to all stakeholders."],
  ["New thinking", "Constantly refreshing our knowledge through active learning and innovation."],
  ["Altruism", "Treating our stakeholders and communities with equity, respect and honesty."],
  ["Leadership", "Providing industry support and guidance in our areas of expertise."],
  ["Talent management", "Identifying, selecting and developing people for the roles they perform."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About CINALT" title="Local expertise. Global partnerships." description="A Nigerian-owned chemical manufacturer and specialty-fluid partner serving energy, marine, manufacturing and recycling operations." image="/images/warehouse.webp" />
      <section className="section">
        <div className="shell split-section">
          <div className="split-image"><SiteImage src="/images/operations-team.webp" alt="Cinalt team at a warehouse facility" width={900} height={650} /></div>
          <div>
            <SectionHeading eyebrow="Who we are" title="Built around the needs of Nigerian industry." />
            <p className="body-copy">CINALT Resources Limited is 100% Nigerian-owned and managed, and part of the Prime Atlantic Group. We manufacture oilfield chemicals and source commodity and specialty chemicals for oil and gas, marine, manufacturing and recycling customers.</p>
            <p className="body-copy">Our work combines a 10,000-litre local blending plant, laboratory services, fluid monitoring and nationwide distribution. CINALT is the authorised Nigerian distributor for MacDermid Offshore Solutions and Wilhelmsen Ships Service.</p>
          </div>
        </div>
      </section>
      <section className="mission-section">
        <div className="shell mission-grid">
          <article><p className="eyebrow light-eyebrow">Our role</p><h2>Deliver specialty chemicals and fluids that support safe, reliable operations.</h2></article>
          <article><p className="eyebrow light-eyebrow">Our approach</p><h2>Pair global product knowledge with local manufacturing, analysis and customer support.</h2></article>
        </div>
      </section>
      <section className="section values-section">
        <div className="shell">
          <SectionHeading eyebrow="How we work" title="Our core values" body="The principles behind how we serve customers, partners and the communities around us." />
          <div className="values-grid">
            {values.map(([title, text], i) => <article className="value-card" key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </div>
      </section>
      <section className="section light-section">
        <div className="shell">
          <SectionHeading eyebrow="Why choose Cinalt" title="Reliable products, backed by local support." />
          <div className="usp-grid">
            <article><span className="usp-icon">01</span><h3>Local manufacturing</h3><p>Automated blending for oil-based and water-based oilfield and industrial chemicals.</p></article>
            <article><span className="usp-icon">02</span><h3>Technical service</h3><p>Fluid monitoring, laboratory analysis, result interpretation and after-sales support.</p></article>
            <article><span className="usp-icon">03</span><h3>Global partnerships</h3><p>Authorised access to specialist offshore, drilling and marine product portfolios.</p></article>
            <article><span className="usp-icon">04</span><h3>Reliable distribution</h3><p>Distribution assets in Lagos and Port Harcourt, with logistics support for customers nationwide.</p></article>
          </div>
          <p className="prime-atlantic-link">CINALT is part of the <a href="https://primeatlanticgroup.com/service/cinalt-resources-nigeria-limited/" target="_blank" rel="noreferrer">Prime Atlantic Group <span aria-hidden="true">↗</span></a>.</p>
          <div className="about-cta"><a className="button button-primary" href="/facilities">See our facility <span aria-hidden="true">→</span></a><a className="text-link" href="/contact-us">Contact Cinalt <span aria-hidden="true">→</span></a></div>
        </div>
      </section>
    </>
  );
}
