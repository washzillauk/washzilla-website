import type { Metadata } from "next";
import { site } from "@/lib/site";
import type { Sector } from "@/lib/sectors";

export function sectorMetadata({ title, description, path }: Sector): Metadata {
  const url = `${site.url}${path}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", title, description, url, images: ["/og-image.jpg"] },
    twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
  };
}
