import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = { title: "Contact Us", description: "Contact CINALT Resources for product enquiries, quotations, safety data sheets, technical support and facility visits." };

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact CINALT" title="Talk to our product and technical team." description="Ask about oilfield chemicals, subsea and marine fluids, local blending, laboratory analysis or distribution support." image="/images/warehouse.webp" />
      <section className="section contact-section">
        <div className="shell contact-grid">
          <div className="contact-form-panel"><p className="eyebrow">Send us a message</p><h2>How can we support your operation?</h2><ContactForm /></div>
          <div className="contact-details">
            <p className="eyebrow">Get in touch</p><h2>Talk with our team.</h2>
            <div className="contact-detail-item"><span className="detail-label">Email support</span><a href="mailto:info@cinalt.com">info@cinalt.com</a></div>
            <div className="contact-detail-item"><span className="detail-label">Lagos office</span><p>1st/2nd Floor, TCF Tower<br />33 Adeola Hopewell Street<br />Victoria Island, Lagos</p><a href="https://maps.google.com/?q=TCF+Tower+33+Adeola+Hopewell+Street+Victoria+Island+Lagos" target="_blank" rel="noreferrer">Open in Maps ↗</a></div>
            <div className="contact-detail-item"><span className="detail-label">Port Harcourt office</span><p>Trans Amadi Facilities Limited<br />Plot 129–132, Trans Amadi Layout<br />Former Michelin Yard, Port Harcourt</p><a href="https://maps.google.com/?q=Trans+Amadi+Facilities+Limited+Plot+129+132+Trans+Amadi+Layout+Port+Harcourt" target="_blank" rel="noreferrer">Open in Maps ↗</a></div>
            <div className="contact-detail-item"><span className="detail-label">Telephone</span><a href="tel:+2342014606130">+234 (0201) 460 6130</a><a href="tel:+2342019064100">+234 (0201) 906 4100</a><a href="tel:+23484557121">+234 (8) 455 7121</a></div>
          </div>
        </div>
      </section>
    </>
  );
}
