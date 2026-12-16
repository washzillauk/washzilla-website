import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AreaPage from "@/components/AreaPage";
import { areaPages } from "@/lib/areas";

type Props = { params: Promise<{ service: string; town: string }> };

export function generateStaticParams() {
  return areaPages.map((a) => ({ service: a.service, town: a.slug }));
}

const find = async (params: Props["params"]) => {
  const { service, town } = await params;
  return areaPages.find((a) => a.service === service && a.slug === town);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const area = await find(params);
  if (!area) return {};
  const url = `https://washzilla.co.uk/services/${area.service}/${area.slug}`;
  const { title, description } = area;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", title, description, url, images: ["/og-image.jpg"] },
    twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
  };
}

export default async function Page({ params }: Props) {
  const area = await find(params);
  if (!area) notFound();
  return <AreaPage area={area} />;
}
