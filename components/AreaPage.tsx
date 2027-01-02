import Image from "next/image";
import Link from "next/link";
import QuoteForm from "@/components/QuoteForm";
import RoofExtras from "@/components/RoofExtras";
import JsonLd from "@/components/JsonLd";
import { business } from "@/lib/schema";
import { services, site } from "@/lib/site";
import { areaPages, type AreaPage as Area, type Block } from "@/lib/areas";

const tones = {
  dark: { wrap: "", muted: "text-muted-foreground", box: "border-border bg-card" },
  card: { wrap: "bg-card", muted: "text-muted-foreground", box: "border-border bg-background" },
  paper: { wrap: "bg-paper text-ink", muted: "", box: "border-ink" },
};

function Section({ block }: { block: Block }) {
  const tone = tones[block.tone ?? "dark"];
  const heading = <h2 className="text-4xl md:text-5xl">{block.h}</h2>;
  const intro = block.p?.map((p) => (
    <p key={p} className={`mt-5 max-w-3xl text-lg ${tone.muted}`}>{p}</p>
  ));
  let body = null;
  if (block.t === "areas") {
    body = (
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {block.items.map(([name, note]) => (
          <div key={name} className={`border-2 p-6 ${tone.box}`}>
            <h3 className="text-2xl">{name}</h3>
            <p className={`mt-2 ${tone.muted}`}>{note}</p>
          </div>
        ))}
      </div>
    );
  }
  if (block.t === "steps") {
    body = (
      <ol className="mt-8 space-y-4">
        {block.items.map(([name, note], i) => (
          <li key={name} className={`flex gap-5 border-l-8 border-accent border-y-0 border-r-0 p-5 ${tone.box}`}>
            <span className="font-display text-4xl text-accent">{i + 1}</span>
            <div>
              <h3 className="text-2xl">{name}</h3>
              <p className={`mt-1 ${tone.muted}`}>{note}</p>
            </div>
          </li>
        ))}
      </ol>
    );
  }
  if (block.t === "table") {
    body = (
      <div className="mt-8 overflow-x-auto">
        <table className={`w-full border-collapse text-left ${block.head.length > 2 ? "min-w-[34rem]" : ""}`}>
          <thead>
            <tr>
              {block.head.map((c) => (
                <th key={c} className="border-b-4 border-accent p-3 font-display text-xl uppercase">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row) => (
              <tr key={row[0]}>
                {row.map((c, i) =>
                  i === 0 ? (
                    <th key={c} className="border-b border-border p-3 align-top">{c}</th>
                  ) : (
                    <td key={i} className={`border-b border-border p-3 align-top ${tone.muted}`}>{c}</td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if (block.t === "photos") {
    body = (
      <div className={`mt-8 grid gap-6 sm:grid-cols-2 ${block.imgs.length > 2 ? "lg:grid-cols-3" : ""}`}>
        {block.imgs.map(([file, caption]) => (
          <figure key={file} className={`overflow-hidden border-2 ${tone.box}`}>
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src={`/media/${file}`} alt={caption} width="1200" height="1600" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            <figcaption className="p-4 font-display text-xl uppercase">{caption}</figcaption>
          </figure>
        ))}
      </div>
    );
  }
  if (block.t === "quote") {
    body = (
      <figure className={`mt-8 border-t-8 border-accent p-8 ${tone.box}`}>
        <blockquote className={`text-xl ${tone.muted}`}>{block.quote}</blockquote>
        <figcaption className="mt-4 font-display text-xl uppercase">{block.by} · Google review</figcaption>
      </figure>
    );
  }
  if (block.t === "reviews") {
    body = (
      <div className={`mt-8 grid gap-6 ${block.items.length > 2 ? "lg:grid-cols-3" : "sm:grid-cols-2"}`}>
        {block.items.map(([quote, by]) => (
          <figure key={by} className={`border-t-8 border-accent p-6 ${tone.box}`}>
            <p className="text-accent" aria-label="5 out of 5 stars">★★★★★</p>
            <blockquote className={`mt-3 text-lg ${tone.muted}`}>{quote}</blockquote>
            <figcaption className="mt-4 font-display text-xl uppercase">{by} · Google review</figcaption>
          </figure>
        ))}
      </div>
    );
  }
  return (
    <section className={tone.wrap}>
      <div className="mx-auto max-w-5xl px-4 py-16">
        {heading}
        {intro}
        {body}
      </div>
    </section>
  );
}

export default function AreaPage({ area }: { area: Area }) {
  const service = services.find((s) => s.slug === area.service)!;
  const path = `/services/${area.service}/${area.slug}`;
  const sameService = areaPages.filter((a) => a.service === area.service && a.slug !== area.slug);
  const sameTown = areaPages.filter((a) => a.slug === area.slug && a.service !== area.service);
  const link = "border-2 border-border px-4 py-2 font-display uppercase hover:border-accent hover:text-accent";

  const hero = (
    <>
      <p className="mb-4 inline-block bg-accent px-3 py-1 font-display text-lg uppercase text-accent-foreground">{area.kicker}</p>
      <h1 className="text-5xl md:text-7xl">{area.h1}</h1>
      <p className="mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">{area.intro}</p>
      <p className="mt-4 font-display text-xl uppercase text-primary">★★★★★ 5.0 from 9 Google reviews</p>
      <div className="mt-6 flex flex-wrap gap-4">
        <a href="#quote" className="bg-accent px-6 py-3 font-display text-xl uppercase text-accent-foreground shadow-block-blue">Get a free quote</a>
        <a href={site.phoneHref} className="border-2 border-foreground px-6 py-3 font-display text-xl uppercase">Call {site.phone}</a>
      </div>
    </>
  );
  const image = <Image sizes="100vw" src={`/media/${area.hero[0]}`} alt={area.hero[1]} width="1200" height="1600" fetchPriority="high" loading="eager" className="absolute inset-0 h-full w-full object-cover" />;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `${service.name} ${area.town}`,
          serviceType: service.name,
          url: `${site.url}${path}`,
          areaServed: area.town,
          provider: business,
        }}
      />
      <div data-area>
        {area.layout === "split" ? (
          <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 lg:grid-cols-2">
            <div>{hero}</div>
            <div className="relative aspect-[4/5] border-4 border-primary shadow-block">{image}</div>
          </section>
        ) : (
          <section className="relative overflow-hidden">
            {image}
            <div className="absolute inset-0 bg-hero-fade" />
            <div className="relative mx-auto max-w-7xl px-4 py-24 md:py-32">
              <div className="max-w-3xl">{hero}</div>
            </div>
          </section>
        )}

        {area.blocks.map((block) => (
          <Section key={block.h} block={block} />
        ))}

        {area.service === "roof-cleaning" && <RoofExtras />}

        <section className="mx-auto max-w-4xl px-4 py-16">
          <h2 className="text-4xl md:text-5xl">{area.faqTitle}</h2>
          <div className="mt-8 space-y-4">
            {area.faqs.map(([q, a]) => (
              <details key={q} className="border-2 border-border bg-card p-6 open:border-primary">
                <summary className="cursor-pointer font-display text-2xl uppercase">{q}</summary>
                <p className="mt-4 text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <section id="quote" className="mx-auto max-w-3xl scroll-mt-28 px-4 py-16">
        <QuoteForm />
      </section>

      <nav aria-label="Related pages" className="mx-auto max-w-7xl px-4 pb-20">
        <div className="flex flex-wrap gap-3">
          <Link className={link} href={`/services/${area.service}`}>{service.name}: main page</Link>
          {sameTown.map((a) => (
            <Link key={a.service} className={link} href={`/services/${a.service}/${a.slug}`}>
              {services.find((s) => s.slug === a.service)!.name} {a.town}
            </Link>
          ))}
          {sameService.map((a) => (
            <Link key={a.slug} className={link} href={`/services/${a.service}/${a.slug}`}>
              {service.name} {a.town}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
