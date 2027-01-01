import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SectorPage from "@/components/SectorPage";
import { sectorMetadata } from "@/lib/page-meta";
import { sectors } from "@/lib/sectors";

type Props = { params: Promise<{ sector: string }> };

export function generateStaticParams() {
  return sectors.map((s) => ({ sector: s.slug }));
}

const find = async (params: Props["params"]) => {
  const { sector } = await params;
  return sectors.find((s) => s.slug === sector);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await find(params);
  return page ? sectorMetadata(page) : {};
}

export default async function Page({ params }: Props) {
  const page = await find(params);
  if (!page) notFound();
  return <SectorPage page={page} />;
}
