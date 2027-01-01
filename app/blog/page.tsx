import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { businessSchema } from "@/lib/schema";
import { livePosts } from "@/lib/live";

export const metadata: Metadata = {
  title: { absolute: "Exterior Cleaning Advice and Price Guides | Washzilla" },
  description: "Exterior cleaning advice from Washzilla in Birmingham and the West Midlands: real prices, guides for roofs, gutters and driveways, and what to avoid.",
  alternates: { canonical: "https://washzilla.co.uk/blog" },
  openGraph: { type: "website", url: "https://washzilla.co.uk/blog", title: "Exterior Cleaning Advice and Price Guides | Washzilla", description: "Exterior cleaning advice from Washzilla in Birmingham and the West Midlands: real prices, guides for roofs, gutters and driveways, and what to avoid.", images: ["/og-image.jpg"] },
  twitter: { card: "summary_large_image", title: "Exterior Cleaning Advice and Price Guides | Washzilla", description: "Exterior cleaning advice from Washzilla in Birmingham and the West Midlands: real prices, guides for roofs, gutters and driveways, and what to avoid.", images: ["/og-image.jpg"] },
};

export default async function BlogPage() {
  const posts = await livePosts();
  return (
    <>
    <JsonLd data={businessSchema} />
    <section className="mx-auto max-w-7xl px-4 py-24">
      <p className="mb-4 inline-block bg-accent px-3 py-1 font-display text-lg uppercase text-accent-foreground">Blogs</p>
      <h1 className="max-w-4xl text-5xl md:text-7xl">
        {"Washzilla "}
        <span className="text-accent">blog.</span>
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">Straight answers about exterior cleaning, with a bit of monster on the side.</p>
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="block border-2 border-border bg-card hover:border-accent">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src={post.image} alt={post.alt} width="1200" height="1600" loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <div className="p-6">
              <p className="mb-2 font-display text-lg uppercase tracking-widest text-accent">{post.category}</p>
              <h2 className="text-2xl">{post.title}</h2>
              <p className="mt-3 text-muted-foreground">{post.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-12 flex flex-wrap gap-4">
        <Link className="bg-accent px-6 py-3 font-display text-xl uppercase text-accent-foreground shadow-block-blue" href="/contact">Get a free quote</Link>
        <Link className="border-2 border-foreground px-6 py-3 font-display text-xl uppercase" href="/case-studies">Case studies</Link>
      </div>
    </section>
    </>
  );
}
