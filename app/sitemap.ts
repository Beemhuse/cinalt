import type { MetadataRoute } from "next";

const base = "https://cinalt.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about-us", "/our-products", "/our-services", "/facilities", "/contact-us", "/privacy-policy", "/cookie-policy"].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
