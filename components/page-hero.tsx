import Link from "next/link";
import { SiteImage } from "@/components/site-image";

export function PageHero({ eyebrow, title, description, image = "/images/warehouse.webp" }: {
  eyebrow?: string; title: string; description: string; image?: string;
}) {
  return (
    <section className="page-hero">
      <SiteImage src={image} alt="" className="page-hero-image" priority sizes="100vw" width={1600} height={1100} />
      <div className="page-hero-overlay" aria-hidden="true" />
      <div className="shell page-hero-inner">
        <div>
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><i aria-hidden="true" /><span>{eyebrow ?? title}</span>
          </nav>
          <h1><span className="ln"><span>{title}</span></span></h1>
        </div>
        <p className="page-hero-copy">{description}</p>
      </div>
    </section>
  );
}
