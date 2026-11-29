import { SiteImage } from "@/components/site-image";

export function PageHero({ eyebrow, title, description, image = "/images/oilfield-hero.webp" }: {
  eyebrow?: string; title: string; description: string; image?: string;
}) {
  return (
    <section className="page-hero">
      <SiteImage src={image} alt="" className="page-hero-image" fill priority sizes="100vw" />
      <div className="page-hero-overlay" aria-hidden="true" />
      <div className="shell page-hero-inner">
        {eyebrow && <p className="eyebrow light-eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        <p className="page-hero-copy">{description}</p>
      </div>
    </section>
  );
}
