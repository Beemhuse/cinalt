import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Cursor, MobileActionBar, MotionShell, Preloader, ScrollProgress } from "@/components/motion-system";
import { CookieConsent } from "@/components/cookie-consent";
import "@fontsource-variable/archivo/standard.css";
import "@fontsource-variable/inter-tight/index.css";
import "./globals.css";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "Cinalt Resources | Specialty Chemicals & Offshore Solutions",
    template: "%s | Cinalt Resources",
  },
  description:
    "Nigerian manufacturers and distributors of oilfield, marine and specialty chemicals, supported by local blending, laboratory analysis and nationwide logistics.",
  metadataBase: new URL("https://cinalt.com"),
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: "CINALT Resources Limited",
    title: "CINALT Resources | Specialty Chemicals & Offshore Solutions",
    description: "Nigerian-owned manufacturer and distributor of oilfield, subsea, marine and recycling chemicals.",
    images: ["/images/blending-plant.webp"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const companySchema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": "https://cinalt.com/#organization", name: "CINALT Resources Limited", url: "https://cinalt.com", logo: "https://cinalt.com/images/cinalt-company-logo.jpg", email: "info@cinalt.com", parentOrganization: { "@type": "Organization", name: "Prime Atlantic Group", url: "https://primeatlanticnigeria.com" } },
      { "@type": "LocalBusiness", name: "CINALT Resources Limited - Lagos Office", parentOrganization: { "@id": "https://cinalt.com/#organization" }, address: { "@type": "PostalAddress", streetAddress: "1st/2nd Floor, TCF Tower, 33 Adeola Hopewell Street, Victoria Island", addressLocality: "Lagos", addressCountry: "NG" }, telephone: "+2342014606130" },
      { "@type": "LocalBusiness", name: "CINALT Resources Limited - Port Harcourt Office", parentOrganization: { "@id": "https://cinalt.com/#organization" }, address: { "@type": "PostalAddress", streetAddress: "Trans Amadi Facilities Limited, Plot 129-132, Trans Amadi Layout, Former Michelin Yard", addressLocality: "Port Harcourt", addressCountry: "NG" }, telephone: "+23484557121" },
    ],
  };
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(companySchema) }} />
        <Preloader />
        <ScrollProgress />
        <Cursor />
        <SiteHeader />
        <MotionShell><main>{children}</main></MotionShell>
        <SiteFooter />
        <MobileActionBar />
        <CookieConsent />
      </body>
    </html>
  );
}
