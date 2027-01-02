import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import QuoteForm from "@/components/QuoteForm";
import JsonLd from "@/components/JsonLd";
import Guides from "@/components/Guides";
import { serviceSchema } from "@/lib/schema";

// Commercial service pages share the layout of /services/commercial-roof-cleaning.

type Pair = [string, string];
type Photo = { src: string; alt: string; caption: string; width?: number; height?: number };

export type CommercialService = {
  slug: string;
  name: string;
  title: string;
  description: string;
  kicker: string;
  h1: string;
  intro: string;
  proof: string;
  hero: Omit<Photo, "caption">;
  stock?: Photo[];
  serviceHeading: string;
  service: ReactNode;
  included: string[];
  problemsHeading: string;
  problems: string[];
  steps: Pair[];
  table: { heading: string; answer: string; head: string[]; rows: string[][]; note?: ReactNode };
  work: { heading: string; text: ReactNode; photos: Photo[]; quote?: { text: string; by: string } };
  benefits: Pair[];
  faqs: Pair[];
  guides: string[];
  others: { href: string; label: string }[];
};

export function commercialMetadata(p: CommercialService): Metadata {
  const url = `https://washzilla.co.uk/services/${p.slug}`;
  const { title, description } = p;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", images: ["/og-image.jpg"], title, description, url },
    twitter: { card: "summary_large_image", images: ["/og-image.jpg"], title, description },
  };
}

const eyebrow = "font-display text-lg uppercase tracking-widest text-accent";

export default function CommercialServicePage({ page: p }: { page: CommercialService }) {
  return (
    <>
      <JsonLd data={serviceSchema(p.slug, p.name)} />
      <section className="relative overflow-hidden">
        <Image sizes="100vw" src={`/media/${p.hero.src}`} width={p.hero.width ?? 1200} height={p.hero.height ?? 1600} fetchPriority="high" loading="eager" alt={p.hero.alt} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-fade" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-24 grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="mb-3"><Link href="/services" className="text-sm underline">All services</Link></p>
            <p className="mb-4 inline-block bg-accent px-3 py-1 font-display text-lg uppercase text-accent-foreground">{p.kicker}</p>
            <h1 className="max-w-4xl text-5xl md:text-6xl lg:text-7xl">{p.h1}</h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">{p.intro}</p>
            <p className="mt-4 font-semibold">{p.proof}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link className="inline-flex items-center justify-center gap-2 px-6 py-3 font-display text-xl uppercase tracking-wide transition-transform hover:-translate-y-0.5 bg-accent text-accent-foreground shadow-block-blue" href="/contact">Get a free quote</Link>
              <a href="tel:+447745424130" className="inline-flex items-center gap-2 border-2 border-foreground px-6 py-3 font-display text-xl uppercase">Call now</a>
            </div>
          </div>
          <QuoteForm compact />
        </div>
      </section>
      <div className="overflow-hidden border-y-4 border-ink bg-primary py-3 text-primary-foreground">
        <div className="marquee flex w-max gap-12">
          <span className="flex items-center gap-2 font-display text-xl uppercase">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star h-5 w-5" aria-hidden="true">
              <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
            </svg>
            5-star rated
          </span>
          <span className="flex items-center gap-2 font-display text-xl uppercase">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock h-5 w-5" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
            Fast quotes
          </span>
          <span className="flex items-center gap-2 font-display text-xl uppercase">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-camera h-5 w-5" aria-hidden="true">
              <path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" />
              <circle cx="12" cy="13" r="3" />
            </svg>
            Before & after photos
          </span>
          <span className="flex items-center gap-2 font-display text-xl uppercase">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check h-5 w-5" aria-hidden="true">
              <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            No damage guarantee
          </span>
          <span className="flex items-center gap-2 font-display text-xl uppercase">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star h-5 w-5" aria-hidden="true">
              <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
            </svg>
            Domestic & commercial
          </span>
          <span className="flex items-center gap-2 font-display text-xl uppercase">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star h-5 w-5" aria-hidden="true">
              <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
            </svg>
            5-star rated
          </span>
          <span className="flex items-center gap-2 font-display text-xl uppercase">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock h-5 w-5" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
            Fast quotes
          </span>
          <span className="flex items-center gap-2 font-display text-xl uppercase">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-camera h-5 w-5" aria-hidden="true">
              <path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" />
              <circle cx="12" cy="13" r="3" />
            </svg>
            Before & after photos
          </span>
          <span className="flex items-center gap-2 font-display text-xl uppercase">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check h-5 w-5" aria-hidden="true">
              <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            No damage guarantee
          </span>
          <span className="flex items-center gap-2 font-display text-xl uppercase">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star h-5 w-5" aria-hidden="true">
              <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
            </svg>
            Domestic & commercial
          </span>
        </div>
      </div>
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-24 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="max-w-3xl">
            <p className={eyebrow}>The service</p>
            <h2 className="mt-2 text-4xl md:text-6xl">{p.serviceHeading}</h2>
          </div>
          <div className="mt-8 space-y-5 text-lg text-muted-foreground">{p.service}</div>
        </div>
        <aside className="h-fit border-4 border-accent bg-card p-8 shadow-block-blue">
          <h3 className="text-3xl">What&apos;s included</h3>
          <ul className="mt-6 space-y-3">
            {p.included.map((i) => <li key={i} className="flex gap-3">{i}</li>)}
          </ul>
          <Link className="mt-8 block bg-accent py-4 text-center font-display text-xl uppercase text-accent-foreground" href="/contact">Get a free quote</Link>
        </aside>
      </section>
      {p.stock && (
        <section className="mx-auto grid max-w-5xl gap-6 px-4 pb-24 sm:grid-cols-2">
          {p.stock.map((f) => (
            <figure key={f.src} className="overflow-hidden border-2 border-border bg-card">
              <Image sizes="(min-width: 640px) 50vw, 100vw" src={`/media/${f.src}`} width={900} height={1200} alt={f.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <figcaption className="p-4 text-sm text-muted-foreground">Stock photo: {f.caption}</figcaption>
            </figure>
          ))}
        </section>
      )}
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-7xl px-4 py-24">
          <p className={eyebrow}>Problems we fix</p>
          <h2 className="mt-2 text-4xl md:text-6xl">{p.problemsHeading}</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {p.problems.map((i) => <div key={i} className="flex items-center gap-4 border-4 border-ink p-5 font-display text-2xl uppercase">{i}</div>)}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className={eyebrow}>Our process</p>
          <h2 className="mt-2 text-4xl md:text-6xl">How we attack it</h2>
        </div>
        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 md:grid-cols-4">
          {p.steps.map(([h, text], i) => (
            <div key={h} className="relative border-2 border-border bg-card p-8">
              <span className="absolute -top-6 left-6 bg-primary px-3 font-display text-4xl text-primary-foreground">{i + 1}</span>
              <h3 className="mt-4 text-2xl">{h}</h3>
              <p className="mt-3 text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-4 pb-24">
        <h2 className="text-4xl md:text-5xl">{p.table.heading}</h2>
        <p className="mt-5 text-lg text-muted-foreground">{p.table.answer}</p>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full border-2 border-border text-left">
            <thead><tr>{p.table.head.map((h) => <th key={h} className="border-2 border-border bg-card p-4 font-display text-xl uppercase">{h}</th>)}</tr></thead>
            <tbody>{p.table.rows.map((row) => <tr key={row[0]}>{row.map((c) => <td key={c} className="border-2 border-border p-4 align-top">{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        {p.table.note && <p className="mt-4 text-sm text-muted-foreground">{p.table.note}</p>}
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-24">
        <div className="max-w-3xl">
          <p className={eyebrow}>On the job</p>
          <h2 className="mt-2 text-4xl md:text-6xl">{p.work.heading}</h2>
          <div className="mt-6 space-y-4 text-lg text-muted-foreground">{p.work.text}</div>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {p.work.photos.map((f) => (
            <figure key={f.src} className="overflow-hidden border-2 border-border bg-card">
              <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src={`/media/${f.src}`} width={f.width ?? 1200} height={f.height ?? 1600} alt={f.alt} loading="lazy" className="aspect-[3/4] w-full object-cover" />
              <figcaption className="p-4 font-display text-xl uppercase">{f.caption}</figcaption>
            </figure>
          ))}
        </div>
        {p.work.quote && (
          <blockquote className="mt-10 max-w-3xl border-l-8 border-accent bg-card p-6 text-lg">
            <p>&ldquo;{p.work.quote.text}&rdquo;</p>
            <footer className="mt-3 font-display uppercase text-accent">{p.work.quote.by}</footer>
          </blockquote>
        )}
      </section>
      <section className="bg-card">
        <div className="mx-auto max-w-7xl px-4 py-24">
          <div className="max-w-3xl">
            <p className={eyebrow}>Why it matters</p>
            <h2 className="mt-2 text-4xl md:text-6xl">The benefits</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {p.benefits.map(([h, text]) => (
              <div key={h} className="border-t-8 border-accent bg-background p-8">
                <h3 className="text-3xl">{h}</h3>
                <p className="mt-3 text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-4 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className={eyebrow}>Got questions?</p>
          <h2 className="mt-2 text-4xl md:text-6xl">FAQs</h2>
        </div>
        <div className="mt-12 space-y-4">
          {p.faqs.map(([q, a], i) => (
            <details key={q} open={i === 0} className="group border-2 border-border bg-card p-6 open:border-primary">
              <summary className="cursor-pointer list-none font-display text-2xl uppercase">{q}</summary>
              <p className="mt-4 text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </section>
      <Guides slugs={p.guides} />
      <section className="mx-auto max-w-7xl px-4 pb-24">
        <h2 className="text-4xl">Other services</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {p.others.map((o) => <Link key={o.href} className="group flex items-center justify-between border-2 border-border p-5 font-display text-xl uppercase hover:border-accent hover:text-accent" href={o.href}>{o.label}</Link>)}
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-24 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="font-display text-lg uppercase tracking-widest text-accent">Get in touch</p>
          <h2 className="mt-2 text-4xl md:text-6xl">Talk to Washzilla</h2>
          <p className="mt-6 text-lg text-muted-foreground">Prefer a quick chat? Give us a call or drop us a message on Facebook with a few photos of the area you'd like cleaning. The more photos, the more accurate your quote.</p>
          <div className="mt-10 space-y-4">
            <a href="tel:+447745424130" rel="noreferrer">
              <div className="flex items-center gap-4 border-2 border-border bg-card p-5 hover:border-primary">
                <span className="bg-primary p-3 text-primary-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone h-6 w-6" aria-hidden="true">
                    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                  </svg>
                </span>
                <div>
                  <p className="font-display uppercase text-accent">Call us</p>
                  <p className="text-lg font-semibold">07745 424130</p>
                </div>
              </div>
            </a>
            <a href="mailto:hello@washzilla.co.uk" rel="noreferrer">
              <div className="flex items-center gap-4 border-2 border-border bg-card p-5 hover:border-primary">
                <span className="bg-primary p-3 text-primary-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail h-6 w-6" aria-hidden="true">
                    <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                  </svg>
                </span>
                <div>
                  <p className="font-display uppercase text-accent">Email</p>
                  <p className="text-lg font-semibold">hello@washzilla.co.uk</p>
                </div>
              </div>
            </a>
            <a href="https://www.facebook.com/WashzillaUK" target="_blank" rel="noreferrer">
              <div className="flex items-center gap-4 border-2 border-border bg-card p-5 hover:border-primary">
                <span className="bg-primary p-3 text-primary-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook h-6 w-6" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </span>
                <div>
                  <p className="font-display uppercase text-accent">Facebook</p>
                  <p className="text-lg font-semibold">Message WashzillaUK</p>
                </div>
              </div>
            </a>
            <a href="https://www.instagram.com/washzilla_uk/" target="_blank" rel="noreferrer">
              <div className="flex items-center gap-4 border-2 border-border bg-card p-5 hover:border-primary">
                <span className="bg-primary p-3 text-primary-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram h-6 w-6" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </span>
                <div>
                  <p className="font-display uppercase text-accent">Instagram</p>
                  <p className="text-lg font-semibold">@washzilla_uk</p>
                </div>
              </div>
            </a>
            <div>
              <div className="flex items-center gap-4 border-2 border-border bg-card p-5 hover:border-primary">
                <span className="bg-primary p-3 text-primary-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-6 w-6" aria-hidden="true">
                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <div>
                  <p className="font-display uppercase text-accent">Coverage</p>
                  <p className="text-lg font-semibold">Domestic & commercial — ask about your area</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-10 border-l-8 border-accent bg-card p-6">
            <h3 className="text-2xl">Opening hours</h3>
            <p className="mt-2 text-muted-foreground">Open 24 hours, 7 days a week</p>
          </div>
        </div>
        <QuoteForm />
      </section>
      <section className="border-y-4 border-primary bg-ink">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-lg uppercase tracking-widest text-accent">Find us</p>
            <h2 className="mt-2 max-w-2xl text-3xl md:text-5xl">
              {"Based in Rubery. "}
              <span className="text-primary">Unleashed across Birmingham & the West Midlands.</span>
            </h2>
            <p className="mt-3 flex flex-wrap items-center gap-2 text-muted-foreground">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-4 w-4 shrink-0 text-primary" aria-hidden="true">
                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              Hayling Close, Rubery, Birmingham B45 0HG
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <p className="flex items-center gap-2 font-display text-xl uppercase">
              <span className="flex text-primary" role="img" aria-label="5 out of 5 stars">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star h-5 w-5 fill-current" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star h-5 w-5 fill-current" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star h-5 w-5 fill-current" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star h-5 w-5 fill-current" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star h-5 w-5 fill-current" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
              </span>
              5.0
              {" from "}
              9
              {" Google reviews"}
            </p>
            <p className="text-sm text-muted-foreground">
              {"Review snapshot checked "}
              2 January 2027
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={"https://www.google.com/maps/dir/?api=1&destination=52.400783,-2.021999"} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-accent px-6 py-3 font-display text-xl uppercase text-accent-foreground shadow-block-blue transition-transform hover:-translate-y-0.5">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-navigation h-5 w-5" aria-hidden="true">
                  <polygon points="3 11 22 2 13 21 11 13 3 11" />
                </svg>
                Get directions
              </a>
              <a href="https://share.google/Pv8kUGbLj3HsYZGTg" target="_blank" rel="noreferrer" className={"inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-background shadow-sm h-auto rounded-none border-2 border-foreground px-6 py-3 font-display text-xl uppercase hover:bg-foreground hover:text-ink"}>Business & reviews</a>
            </div>
          </div>
        </div>
        <iframe title="Washzilla Exterior Cleaning on Google Maps" src={"https://www.google.com/maps?cid=29120706148586138&z=16&output=embed"} className="h-[320px] w-full border-0 md:h-[480px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </section>
      <section className="relative overflow-hidden bg-accent text-accent-foreground">
        <div className="stripes absolute inset-x-0 top-0 h-3" />
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 py-16 md:flex-row md:items-center">
          <div>
            <h2 className="text-5xl md:text-7xl">Ready to unleash the beast?</h2>
            <p className="mt-3 max-w-xl text-lg font-medium">Send us a few photos and we'll come back with a no-obligation quote — usually within 24 hours.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link className="bg-ink px-8 py-4 font-display text-2xl uppercase text-foreground shadow-block-blue" href="/contact">Get my quote</Link>
            <a href="tel:+447745424130" className="border-2 border-ink px-8 py-4 font-display text-2xl uppercase text-ink">07745 424130</a>
          </div>
        </div>
      </section>
    </>
  );
}
