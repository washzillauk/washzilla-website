import GuideList from "@/components/GuideList";
import { posts } from "@/lib/posts";

export default function Guides({ slugs }: { slugs: string[] }) {
  const items = slugs.map((s) => posts.find((p) => p.slug === s)).filter((p) => !!p).map(({ slug, title, date }) => ({ slug, title, date }));
  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <h2 className="text-3xl md:text-4xl">Guides</h2>
      <GuideList items={items} />
    </section>
  );
}
