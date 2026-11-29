import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { SiteImage } from "@/components/site-image";
import { Counter } from "@/components/motion-system";
import { CapabilityGrid, HeroSlider, Marquee, PartnerSlider, WhyRows } from "@/components/home-interactive";

const stats = [
  { title: "Nigerian-owned", text: "Owned and managed in Nigeria, and part of the Prime Atlantic Group.", value: 100, suffix: "%" },
  { title: "Blending capacity", text: "Automated stainless-steel plant for oil-based and water-based chemicals.", value: 10000, suffix: "L" },
  { title: "Operating bases", text: "Offices and distribution assets in Lagos and Port Harcourt.", value: 2, suffix: "" },
  { title: "Industries served", text: "Energy, marine, manufacturing and plastic recycling operations.", value: 4, suffix: "" },
];

const marquee = ["Demulsifiers", "Scale inhibitors", "Corrosion inhibitors", "Pour point depressants", "Subsea control fluids", "BOP fluids", "Marine water treatment", "Recycling chemicals"];

export default function HomePage() {
  return (
    <>
      <HeroSlider />

      <section className="section">
        <div className="shell ax-about">
          <div className="ax-about-stat">
            <div>
              <div className="ax-big"><Counter value={10000} label="litres blending capacity" /><sup>L</sup></div>
              <p className="ax-big-label">Local blending capacity</p>
            </div>
            <div className="ax-bases">
              <div className="ax-bases-dots" aria-hidden="true"><span>LOS</span><span>PHC</span></div>
              <p>Two operating bases<small>Lagos and Port Harcourt</small></p>
            </div>
          </div>
          <div className="ax-about-copy">
            <p className="eyebrow">Who we are</p>
            <h2 data-split>Specialty chemistry, backed by local capability, for energy, marine, manufacturing and recycling.</h2>
            <p>CINALT Resources Limited is 100% Nigerian-owned and managed. We manufacture oilfield chemicals and source commodity and specialty products, bringing together local blending, laboratory analysis, fluid monitoring, technical support and distribution.</p>
            <Link className="button button-primary" href="/about-us">About Cinalt <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="shell">
          <div className="split-head">
            <SectionHeading eyebrow="What we do" title="Products and technical support for complex operations." />
            <Link className="button button-primary" href="/our-services">Explore services <span aria-hidden="true">→</span></Link>
          </div>
          <CapabilityGrid />
        </div>
      </section>

      <Marquee items={marquee} />

      <section className="section">
        <div className="shell">
          <div className="ax-stats-head" data-reveal>
            <p className="eyebrow">Cinalt in numbers</p>
            <h2 data-split>Local production and support you can plan around.</h2>
          </div>
          <div className="ax-stats">
            {stats.map((s) => (
              <article className="ax-stat" key={s.title} data-reveal>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <strong><Counter value={s.value} label={s.title} />{s.suffix && <small>{s.suffix}</small>}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="dark-section ax-partners">
        <div className="shell">
          <div className="split-head">
            <SectionHeading eyebrow="Trusted relationships" title="Global partners, local supply." />
            <Link className="button button-light" href="/our-products">View all products <span aria-hidden="true">→</span></Link>
          </div>
          <PartnerSlider />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="split-head">
            <SectionHeading eyebrow="Why Cinalt" title="Reliable products, backed by local support." />
            <Link className="button button-primary" href="/facilities">See our facility <span aria-hidden="true">→</span></Link>
          </div>
          <WhyRows />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="shell ax-partner">
          <div className="ax-partner-img" data-img-reveal>
            <SiteImage src="/images/operations-lab.webp" alt="Cinalt laboratory and operations team" width={1100} height={900} sizes="(max-width: 900px) 100vw, 42vw" />
          </div>
          <div className="ax-partner-body">
            <h2 data-split>Your chemical and offshore solutions partner.</h2>
            <div className="indent">
              <p>Our product specialists help you understand operating conditions and choose the right products, application support and monitoring options.</p>
              <div className="ax-logos">
                <Link href="/our-products#macdermid" aria-label="Explore MacDermid products"><SiteImage src="/images/macdermid.png" alt="MacDermid Offshore Solutions" width={360} height={100} sizes="160px" /></Link>
                <Link href="/our-products#wilhelmsen" aria-label="Explore Wilhelmsen products"><SiteImage src="/images/wilhelmsen.png" alt="Wilhelmsen Ships Service" width={360} height={100} sizes="160px" /></Link>
              </div>
              <div className="button-row">
                <Link className="button button-primary" href="/contact-us">Start a conversation <span aria-hidden="true">→</span></Link>
                <a className="button button-outline" href="tel:+2342014606130">Call Lagos <span aria-hidden="true">☎</span></a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
