import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { businessSchema } from "@/lib/schema";
import { areaPages } from "@/lib/areas";
import { roofAreas, site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Roof Cleaning Areas Across the West Midlands | Washzilla" },
  description: "Roof cleaning areas covered by Washzilla, from Birmingham, Coventry and Wolverhampton to Tamworth, Rugby and Redditch. Find your town and get a quote.",
  alternates: { canonical: `${site.url}/areas` },
  openGraph: { type: "website", url: `${site.url}/areas`, title: "Roof Cleaning Areas Across the West Midlands | Washzilla", description: "Roof cleaning areas covered by Washzilla, from Birmingham, Coventry and Wolverhampton to Tamworth, Rugby and Redditch. Find your town and get a quote.", images: ["/og-image.jpg"] },
  twitter: { card: "summary_large_image", title: "Roof Cleaning Areas Across the West Midlands | Washzilla", description: "Roof cleaning areas covered by Washzilla, from Birmingham, Coventry and Wolverhampton to Tamworth, Rugby and Redditch. Find your town and get a quote.", images: ["/og-image.jpg"] },
};

export default function AreasPage() {
  return (
    <>
    <JsonLd data={businessSchema} />
    <section className="mx-auto max-w-7xl px-4 py-24">
      <p className="mb-4 inline-block bg-accent px-3 py-1 font-display text-lg uppercase text-accent-foreground">Areas</p>
      <h1 className="max-w-4xl text-5xl md:text-7xl">
        {"Roof cleaning "}
        <span className="text-accent">areas.</span>
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">We clean roofs across Birmingham and the West Midlands. Pick your area to see how we work there.</p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {roofAreas.map((a) => (
          <li key={a.href}>
            <Link className="block h-full border-2 border-border p-6 hover:border-accent" href={a.href}>
              <h2 className="block font-display text-2xl uppercase">Roof Cleaning {a.town}</h2>
              <span className="mt-2 block text-muted-foreground">{areaPages.find((p) => a.href.endsWith(`/${p.slug}`))?.kicker ?? "Our main roof cleaning page"}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link className="mt-10 inline-block bg-accent px-6 py-3 font-display text-xl uppercase text-accent-foreground shadow-block-blue" href="/contact">Get a free quote</Link>
    </section>
    </>
  );
}
