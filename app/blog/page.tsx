import type { Metadata } from "next";
import Link from "next/link";

// Hidden from search until the first post is published: then remove `robots` and add /blog to app/sitemap.ts.
export const metadata: Metadata = {
  title: { absolute: "Exterior Cleaning Blog | Washzilla" },
  description: "Exterior cleaning advice from Washzilla in Birmingham and the West Midlands.",
  alternates: { canonical: "https://washzilla.co.uk/blog" },
  robots: { index: false, follow: true },
};

export default function BlogPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24">
      <p className="mb-4 inline-block bg-accent px-3 py-1 font-display text-lg uppercase text-accent-foreground">Blogs</p>
      <h1 className="max-w-4xl text-5xl md:text-7xl">
        {"Washzilla "}
        <span className="text-accent">blog.</span>
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">Our first posts are on the way. In the meantime, see real jobs in our case studies or ask us for a free quote.</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link className="bg-accent px-6 py-3 font-display text-xl uppercase text-accent-foreground shadow-block-blue" href="/contact">Get a free quote</Link>
        <Link className="border-2 border-foreground px-6 py-3 font-display text-xl uppercase" href="/case-studies">Case studies</Link>
      </div>
    </section>
  );
}
