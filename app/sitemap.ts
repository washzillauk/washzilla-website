import type { MetadataRoute } from "next";
import { areaPages } from "@/lib/areas";
import { services, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/areas", "/services", ...services.map((s) => `/services/${s.slug}`), "/services/commercial-roof-cleaning", "/case-studies", "/gallery", "/contact", ...areaPages.map((a) => `/services/${a.service}/${a.slug}`)];
  return paths.map((path) => ({ url: `${site.url}${path || "/"}` }));
}
