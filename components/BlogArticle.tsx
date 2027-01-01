import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import JsonLd from "@/components/JsonLd";
import { livePosts } from "@/lib/live";
import { business } from "@/lib/schema";
import { site } from "@/lib/site";
import type { Block, Post } from "@/lib/blog/types";

const th = "border-b-2 border-primary p-3 text-left font-display uppercase";
const td = "border-b border-border p-3 align-top";

// Turns "[text](url)" and "**bold**" into links and bold text.
function inline(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      return href.startsWith("/") ? (
        <Link key={i} className="underline" href={href}>{label}</Link>
      ) : (
        <a key={i} className="underline" href={href} target="_blank" rel="noreferrer">{label}</a>
      );
    }
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    return bold ? <strong key={i}>{bold[1]}</strong> : part;
  });
}

function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case "p":
      return <p>{inline(b.x)}</p>;
    case "ul":
      return <ul className="list-disc space-y-2 pl-6">{b.items.map((x, i) => <li key={i}>{inline(x)}</li>)}</ul>;
    case "ol":
      return <ol className="list-decimal space-y-2 pl-6">{b.items.map((x, i) => <li key={i}>{inline(x)}</li>)}</ol>;
    case "table":
      return (
        <div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm sm:text-base">
              <thead>
                <tr>{b.head.map((h) => <th key={h} className={th}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {b.rows.map(([first, ...rest]) => (
                  <tr key={first}>
                    <th className={`${td} text-left`}>{first}</th>
                    {rest.map((c, i) => <td key={i} className={td}>{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {b.note && <p className="mt-3 text-base text-muted-foreground">{inline(b.note)}</p>}
        </div>
      );
    case "img":
      return (
        <figure className="border-2 border-border bg-card">
          <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src={`/media/${b.src}`} alt={b.alt} width="1200" height="1600" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <figcaption className="p-4 text-muted-foreground">{b.cap}</figcaption>
        </figure>
      );
    case "quote":
      return (
        <figure className="border-t-8 border-accent bg-card p-6">
          <blockquote>{b.x}</blockquote>
          <figcaption className="mt-3 font-display uppercase">{b.by}</figcaption>
        </figure>
      );
  }
}

export default async function BlogArticle({ post }: { post: Post }) {
  const url = `${site.url}/blog/${post.slug}`;
  const heroSrc = `/media/${post.hero}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: `${site.url}${post.heroIsPhoto ? heroSrc : "/og-image.jpg"}`,
    datePublished: post.date,
    author: { "@type": "Person", name: "Josh", jobTitle: "Owner, Washzilla", url: `${site.url}/about` },
    publisher: business,
    mainEntityOfPage: url,
  };
  const posts = await livePosts();
  const related = post.related.map((s) => posts.find((p) => p.slug === s)).filter((p) => !!p);
  const nice = new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  return (
    <>
      <JsonLd data={schema} />
      <article className="mx-auto max-w-3xl px-4 py-16 text-lg">
        <header className="space-y-5">
          <p className="inline-block bg-accent px-3 py-1 font-display text-lg uppercase text-accent-foreground">{post.category}</p>
          <h1 className="text-5xl md:text-7xl">{post.title}</h1>
          <p className="border-l-8 border-accent bg-card p-6">
            <strong>Quick answer:</strong> {inline(post.quick)}
          </p>
          <p className="text-base text-muted-foreground">By Josh, owner of Washzilla, Rubery · {nice} · Sources are linked in the text.</p>
          <Image sizes="(min-width: 896px) 896px, 100vw" src={heroSrc} alt={post.heroAlt} width="1200" height="1600" fetchPriority="high" loading="eager" className="aspect-[16/9] w-full border-2 border-border object-cover" />
          <nav aria-label="Contents" className="border-2 border-border p-6">
            <p className="font-display text-xl uppercase">In this post</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {post.sections.map((s) => <li key={s.id}><a className="underline" href={`#${s.id}`}>{s.h}</a></li>)}
              <li><a className="underline" href="#faq">FAQ</a></li>
            </ul>
          </nav>
        </header>

        {post.sections.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-24 space-y-5">
            <h2 className="pt-10 text-3xl md:text-5xl">{s.h}</h2>
            {s.blocks.map((b, i) => <BlockView key={i} b={b} />)}
          </section>
        ))}

        <section id="faq" className="scroll-mt-24 space-y-5">
          <h2 className="pt-10 text-3xl md:text-5xl">FAQ</h2>
          {post.faqs.map(([q, a]) => (
            <div key={q}>
              <h3 className="text-2xl">{q}</h3>
              <p className="mt-2 text-muted-foreground">{inline(a)}</p>
            </div>
          ))}
        </section>

        <aside className="mt-16 border-4 border-primary bg-card p-8">
          <h2 className="text-3xl md:text-4xl">Want a fixed price for yours?</h2>
          <p className="mt-3">Send us a few photos and we will quote the job. No obligation. See our <Link className="underline" href={post.service.href}>{post.service.label}</Link> page for how we work.</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link className="bg-accent px-6 py-3 font-display text-xl uppercase text-accent-foreground shadow-block-blue" href="/contact">Get a free quote</Link>
            <a className="border-2 border-foreground px-6 py-3 font-display text-xl uppercase" href={site.phoneHref}>{site.phone}</a>
          </div>
        </aside>

        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="text-3xl">More from the blog</h2>
            <ul className="mt-4 space-y-2">
              {related.map((p) => <li key={p.slug}><Link className="underline" href={`/blog/${p.slug}`}>{p.title}</Link></li>)}
            </ul>
          </section>
        )}

        <aside className="mt-8 border-t-2 border-border pt-6 text-base text-muted-foreground">
          <p><strong className="text-foreground">About the author:</strong> Josh owns Washzilla, an exterior cleaning business in Rubery, Birmingham. <Link className="underline" href="/about">More about Washzilla</Link>.</p>
        </aside>
      </article>
    </>
  );
}
