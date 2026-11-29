"use client";

import { useEffect, useState, type FormEvent } from "react";

const enquiryLabels: Record<string, string> = {
  quote: "Request a quote",
  product: "Product enquiry",
  sds: "Request an SDS",
  technical: "Technical support",
  visit: "Facility visit",
};

export function ContactForm() {
  const [enquiry, setEnquiry] = useState("Other");
  const [product, setProduct] = useState("");
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    setEnquiry(enquiryLabels[query.get("topic") ?? ""] ?? "Other");
    setProduct(query.get("product") ?? "");
  }, []);
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Website enquiry: ${String(form.get("enquiry") || "General enquiry")}${product ? ` - ${product}` : ""}`);
    const body = encodeURIComponent(
      `Name: ${form.get("firstName")} ${form.get("lastName")}\nEmail: ${form.get("email")}\nCompany: ${form.get("company")}\nPhone: ${form.get("phone")}\nEnquiry: ${form.get("enquiry")}\nProduct: ${form.get("product")}\n\n${form.get("message")}`
    );
    window.location.href = `mailto:info@cinalt.com?subject=${subject}&body=${body}`;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>First name<input name="firstName" autoComplete="given-name" required /></label>
        <label>Last name<input name="lastName" autoComplete="family-name" required /></label>
      </div>
      <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
      <label>Company<input name="company" autoComplete="organization" /></label>
      <label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" /></label>
      <label>Enquiry type<select name="enquiry" value={enquiry} onChange={(event) => setEnquiry(event.target.value)}><option>Request a quote</option><option>Product enquiry</option><option>Request an SDS</option><option>Technical support</option><option>Facility visit</option><option>Other</option></select></label>
      <label>Product or service<input name="product" value={product} onChange={(event) => setProduct(event.target.value)} /></label>
      <label>Your message<textarea name="message" rows={5} required /></label>
      <button className="button button-primary" type="submit">Prepare email enquiry <span aria-hidden="true">→</span></button>
      <p className="form-note">Your email app will open with your message ready to send.</p>
    </form>
  );
}
