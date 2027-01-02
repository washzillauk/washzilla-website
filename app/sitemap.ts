import type { MetadataRoute } from "next";
import { areaPages } from "@/lib/areas";
import { livePosts } from "@/lib/live";
import { cladding, sectors } from "@/lib/sectors";
import { services, site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await livePosts();
  const paths = ["", "/about", "/areas", "/services", ...services.map((s) => `/services/${s.slug}`), "/services/commercial-roof-cleaning", "/services/commercial-gutter-cleaning", "/services/render-cleaning", "/services/graffiti-removal", cladding.path, ...sectors.map((s) => s.path), "/case-studies", "/gallery", "/contact", ...areaPages.map((a) => `/services/${a.service}/${a.slug}`), "/blog", ...posts.map((p) => `/blog/${p.slug}`)];
  return paths.map((path) => ({ url: `${site.url}${path || "/"}` }));
}
