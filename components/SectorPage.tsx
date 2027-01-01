import Image from "next/image";
import Link from "next/link";
import QuoteForm from "@/components/QuoteForm";
import JsonLd from "@/components/JsonLd";
import { business } from "@/lib/schema";
import { site } from "@/lib/site";
import { cladding, sectors, type Sector } from "@/lib/sectors";

const h2 = "text-4xl md:text-5xl";

export default function SectorPage({ page }: { page: Sector }) {
  const others = [cladding, ...sectors].filter((s) => s.slug !== page.slug);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.h1,
    url: `${site.url}${page.path}`,
    areaServed: ["Birmingham", "West Midlands"],
    provider: business,
  };
  return (
    <>
      <JsonLd data={schema} />
      <section className="relative overflow-hidden">
        <Image sizes="100vw" src={`/media/${page.image}`} width="1200" height="1600" fetchPriority="high" loading="eager" alt={page.alt} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-fade" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 md:py-24 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="mb-3"><Link href="/services/commercial-exterior-cleaning" className="text-sm underline">All commercial cleaning</Link></p>
            <h1 className="max-w-4xl text-5xl md:text-6xl">{page.h1}</h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">{page.intro}</p>
            <p className="mt-4 text-muted-foreground">Fully insured. Free quote. Based in Rubery, Birmingham.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link className="bg-accent px-6 py-3 font-display text-xl uppercase text-accent-foreground shadow-block-blue" href="/contact">Get a free quote</Link>
              <a className="border-2 border-foreground px-6 py-3 font-display text-xl uppercase" href={site.phoneHref}>{site.phone}</a>
            </div>
          </div>
          <QuoteForm compact />
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-4 py-16 text-lg">
        <h2 className={h2}>{page.why.h}</h2>
        {page.why.p.map((p) => <p key={p} className="mt-5 text-muted-foreground">{p}</p>)}
      </section>
      <section className="bg-card">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <h2 className={h2}>What we clean</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {page.areas.map(([name, note]) => (
              <div key={name} className="border-2 border-border bg-background p-6">
                <h3 className="text-2xl">{name}</h3>
                <p className="mt-2 text-muted-foreground">{note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-4 py-16 text-lg">
        <h2 className={h2}>{page.planning.h}</h2>
        <p className="mt-5 text-muted-foreground">{page.planning.p}</p>
        <h2 className={`${h2} mt-16`}>FAQs</h2>
        <div className="mt-6 space-y-3">
          {page.faqs.map(([q, a]) => (
            <details key={q} className="border-2 border-border p-5">
              <summary className="cursor-pointer list-none font-display text-2xl uppercase">{q}</summary>
              <p className="mt-3 text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-24">
        <h2 className="text-3xl">Other commercial cleaning</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {others.map((s) => <li key={s.slug}><Link className="block border-2 border-border px-4 py-2 hover:border-accent" href={s.path}>{s.name}</Link></li>)}
          <li><Link className="block border-2 border-border px-4 py-2 hover:border-accent" href="/services/commercial-roof-cleaning">Commercial roof cleaning</Link></li>
        </ul>
      </section>
    </>
  );
}
