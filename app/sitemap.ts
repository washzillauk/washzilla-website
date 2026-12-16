import type { MetadataRoute } from "next";
import { services, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/services", ...services.map((s) => `/services/${s.slug}`), "/services/commercial-roof-cleaning", "/case-studies", "/gallery", "/contact"];
  return paths.map((path) => ({ url: `${site.url}${path || "/"}` }));
}
