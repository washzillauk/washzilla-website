import { site } from "@/lib/site";

export const business = {
  "@type": "LocalBusiness",
  "@id": `${site.url}/#localbusiness`,
  name: site.name,
  url: `${site.url}/`,
  image: `${site.url}/og-image.jpg`,
  telephone: "+447745424130",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Hayling Close, Rubery",
    addressLocality: "Birmingham",
    postalCode: "B45 0HG",
    addressCountry: "GB",
  },
  sameAs: [site.facebook, site.instagram],
};

export const businessSchema = { "@context": "https://schema.org", ...business };

export function serviceSchema(slug: string, name: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: name,
    url: `${site.url}/services/${slug}`,
    areaServed: ["Birmingham", "West Midlands"],
    provider: business,
  };
}
