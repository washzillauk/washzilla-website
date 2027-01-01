import Link from "next/link";
import { posts } from "@/lib/posts";

export default function Guides({ slugs }: { slugs: string[] }) {
  const list = slugs.map((s) => posts.find((p) => p.slug === s)).filter((p) => !!p);
  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <h2 className="text-3xl md:text-4xl">Guides</h2>
      <ul className="mt-4 space-y-2">
        {list.map((p) => <li key={p.slug}><Link className="underline" href={`/blog/${p.slug}`}>{p.title}</Link></li>)}
      </ul>
    </section>
  );
}
