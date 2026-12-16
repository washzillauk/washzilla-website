import type { Metadata } from "next";
import Link from "next/link";
import QuoteForm from "@/components/QuoteForm";
import JsonLd from "@/components/JsonLd";
import { serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  "title": {
    "absolute": "Roof Cleaning Birmingham | Moss Removal | Washzilla"
  },
  "description": "Roof cleaning in Birmingham with safe moss removal and a soft-wash treatment that protects your tiles. Fully insured. Get your free quote today.",
  "alternates": {
    "canonical": "https://washzilla.co.uk/services/roof-cleaning"
  },
  "openGraph": {
    "type": "website",
    "images": ["/og-image.jpg"],
    "title": "Roof Cleaning | Washzilla",
    "description": "Safe moss removal and soft-wash treatment that protects your tiles. Professional roof cleaning from Washzilla — free quotes, fully insured.",
    "url": "https://washzilla.co.uk/services/roof-cleaning"
  },
  "twitter": {
    "card": "summary_large_image",
    "images": ["/og-image.jpg"],
    "title": "Roof Cleaning | Washzilla",
    "description": "Safe moss removal and soft-wash treatment that protects your tiles. Professional roof cleaning from Washzilla — free quotes, fully insured."
  }
};

export default function RoofCleaningPage() {
  return (
    <>
      <JsonLd data={serviceSchema("roof-cleaning", "Roof Cleaning")} />
      <section className="relative overflow-hidden">
        <img src="/media/washzilla-clean-porch-roof-and-gutter-line.webp" width="1200" height="1600" fetchPriority="high" alt="Clean porch roof and gutter line" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-fade" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-24 grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="mb-4 inline-block bg-accent px-3 py-1 font-display text-lg uppercase text-accent-foreground">Kill the moss. Save the roof.</p>
            <h1 className="max-w-4xl text-5xl md:text-7xl lg:text-8xl">Roof cleaning in Birmingham</h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">Safe roof moss removal and a soft-wash treatment that protects your tiles. Based in Rubery, working across Birmingham and the West Midlands.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link className="inline-flex items-center justify-center gap-2 px-6 py-3 font-display text-xl uppercase tracking-wide transition-transform hover:-translate-y-0.5 bg-accent text-accent-foreground shadow-block-blue" href="/contact">Get a free quote</Link>
              <a href="tel:+447745424130" className="inline-flex items-center gap-2 border-2 border-foreground px-6 py-3 font-display text-xl uppercase">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone h-5 w-5" aria-hidden="true">
                  <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                </svg>
                Call now
              </a>
            </div>
          </div>
          <QuoteForm compact />
        </div>
      </section>
      <div className="overflow-hidden border-y-4 border-ink bg-primary py-3 text-primary-foreground">
        <div className="marquee flex w-max gap-12">
          <span className="flex items-center gap-2 font-display text-xl uppercase">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check h-5 w-5" aria-hidden="true">
              <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            Fully insured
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
          <span className="flex items-center gap-2 font-display text-xl uppercase">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check h-5 w-5" aria-hidden="true">
              <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            Fully insured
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
            <p className="font-display text-lg uppercase tracking-widest text-accent">The service</p>
            <h2 className="mt-2 text-4xl md:text-6xl">Roof moss removal and soft wash roof cleaning</h2>
          </div>
          <div className="mt-8 space-y-5 text-lg text-muted-foreground">
            <p>Moss on a roof isn't just ugly — it's destructive. It holds water against your tiles, lifts them as it grows, blocks gutters and in winter the trapped moisture freezes and cracks tiles from within. Left alone, a mossy roof becomes an expensive roof.</p>
            <p>Washzilla is a Rubery roof cleaning company. Our roof cleaning services remove moss by hand scraping and controlled brushing, never blasting tiles with high pressure that strips their protective surface. We then apply a soft-wash biocide roof treatment that kills spores, lichen and algae right down to the root, so the roof keeps getting cleaner for weeks after we leave.</p>
            <p>We finish by clearing all debris from the gutters and downpipes — so the moss we've removed doesn't end up blocking your drainage.</p>
          </div>
        </div>
        <aside className="h-fit border-4 border-accent bg-card p-8 shadow-block-blue">
          <h3 className="text-3xl">What's included</h3>
          <ul className="mt-6 space-y-3">
            <li className="flex gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              Pre-clean roof inspection
            </li>
            <li className="flex gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              Manual moss removal
            </li>
            <li className="flex gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              Soft-wash biocide
            </li>
            <li className="flex gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              Gutter & downpipe clear-out
            </li>
            <li className="flex gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              Ground-level tidy up
            </li>
            <li className="flex gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              Before & after photos
            </li>
          </ul>
          <Link className="mt-8 block bg-accent py-4 text-center font-display text-xl uppercase text-accent-foreground" href="/contact">Get a free quote</Link>
        </aside>
      </section>
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-7xl px-4 py-24">
          <p className="font-display text-lg uppercase tracking-widest text-accent">Problems we fix</p>
          <h2 className="mt-2 text-5xl md:text-6xl">The enemy</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-center gap-4 border-4 border-ink p-5 font-display text-2xl uppercase">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-triangle-alert h-7 w-7 shrink-0 text-accent" aria-hidden="true">
                <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
                <path d="M12 9v4" />
                <path d="M12 17h.01" />
              </svg>
              Thick moss growth
            </div>
            <div className="flex items-center gap-4 border-4 border-ink p-5 font-display text-2xl uppercase">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-triangle-alert h-7 w-7 shrink-0 text-accent" aria-hidden="true">
                <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
                <path d="M12 9v4" />
                <path d="M12 17h.01" />
              </svg>
              Lichen & algae
            </div>
            <div className="flex items-center gap-4 border-4 border-ink p-5 font-display text-2xl uppercase">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-triangle-alert h-7 w-7 shrink-0 text-accent" aria-hidden="true">
                <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
                <path d="M12 9v4" />
                <path d="M12 17h.01" />
              </svg>
              Lifted or damaged tiles
            </div>
            <div className="flex items-center gap-4 border-4 border-ink p-5 font-display text-2xl uppercase">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-triangle-alert h-7 w-7 shrink-0 text-accent" aria-hidden="true">
                <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
                <path d="M12 9v4" />
                <path d="M12 17h.01" />
              </svg>
              Blocked gutters from roof debris
            </div>
            <div className="flex items-center gap-4 border-4 border-ink p-5 font-display text-2xl uppercase">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-triangle-alert h-7 w-7 shrink-0 text-accent" aria-hidden="true">
                <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
                <path d="M12 9v4" />
                <path d="M12 17h.01" />
              </svg>
              Dark streaking
            </div>
            <div className="flex items-center gap-4 border-4 border-ink p-5 font-display text-2xl uppercase">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-triangle-alert h-7 w-7 shrink-0 text-accent" aria-hidden="true">
                <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
                <path d="M12 9v4" />
                <path d="M12 17h.01" />
              </svg>
              Water ingress risk
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-display text-lg uppercase tracking-widest text-accent">Our process</p>
          <h2 className="mt-2 text-4xl md:text-6xl">How we attack it</h2>
        </div>
        <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground relative mt-10 block h-auto w-full overflow-hidden rounded-none border-2 border-primary p-0"} aria-label="Enlarge The 7-step Washzilla roof restoration system">
          <img src="/media/washzilla-roof-seven-steps.webp" width="1536" height="1024" alt="The 7-step Washzilla roof restoration system" loading="lazy" className="h-auto w-full" />
          <span className="absolute right-3 top-3 bg-background p-2 text-primary">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-expand" aria-hidden="true">
              <path d="m15 15 6 6" />
              <path d="m15 9 6-6" />
              <path d="M21 16v5h-5" />
              <path d="M21 8V3h-5" />
              <path d="M3 16v5h5" />
              <path d="m3 21 6-6" />
              <path d="M3 8V3h5" />
              <path d="M9 9 3 3" />
            </svg>
          </span>
        </button>
        <dialog aria-label="The 7-step Washzilla roof restoration system" className="fixed inset-0 m-auto h-dvh max-h-none w-screen max-w-none overflow-auto bg-ink p-4 text-foreground backdrop:bg-ink/95">
          <button className={"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 w-9 fixed right-4 top-4 z-10"} aria-label="Close guide">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x" aria-hidden="true">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
          <img src="/media/washzilla-roof-seven-steps.webp" width="1536" height="1024" alt="The 7-step Washzilla roof restoration system" className="mx-auto mt-12 w-full min-w-[1100px] max-w-7xl" />
        </dialog>
        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          <div className="relative border-2 border-border bg-card p-8">
            <span className="absolute -top-6 left-6 bg-primary px-3 font-display text-4xl text-primary-foreground">1</span>
            <h3 className="mt-4 text-2xl">Zilla analysis</h3>
            <p className="mt-3 text-muted-foreground">A detailed roof assessment identifies organic growth, surface conditions and areas of concern.</p>
          </div>
          <div className="relative border-2 border-border bg-card p-8">
            <span className="absolute -top-6 left-6 bg-primary px-3 font-display text-4xl text-primary-foreground">2</span>
            <h3 className="mt-4 text-2xl">Bio scrape removal</h3>
            <p className="mt-3 text-muted-foreground">We manually remove heavy moss, lichen and organic build-up so treatments can work effectively.</p>
          </div>
          <div className="relative border-2 border-border bg-card p-8">
            <span className="absolute -top-6 left-6 bg-primary px-3 font-display text-4xl text-primary-foreground">3</span>
            <h3 className="mt-4 text-2xl">Pre treatment</h3>
            <p className="mt-3 text-muted-foreground">A roof-safe solution breaks down remaining organic growth at the root level.</p>
          </div>
          <div className="relative border-2 border-border bg-card p-8">
            <span className="absolute -top-6 left-6 bg-primary px-3 font-display text-4xl text-primary-foreground">4</span>
            <h3 className="mt-4 text-2xl">Low pressure cleaning</h3>
            <p className="mt-3 text-muted-foreground">Controlled low pressure gently lifts and removes loosened contaminants without damaging the roof.</p>
          </div>
          <div className="relative border-2 border-border bg-card p-8">
            <span className="absolute -top-6 left-6 bg-primary px-3 font-display text-4xl text-primary-foreground">5</span>
            <h3 className="mt-4 text-2xl">Neutralisation Zilla rinse</h3>
            <p className="mt-3 text-muted-foreground">We neutralise the surface and rinse deeply to remove residues and restore a clean, balanced state.</p>
          </div>
          <div className="relative border-2 border-border bg-card p-8">
            <span className="absolute -top-6 left-6 bg-primary px-3 font-display text-4xl text-primary-foreground">6</span>
            <h3 className="mt-4 text-2xl">Biocide treatment</h3>
            <p className="mt-3 text-muted-foreground">Professional biocide targets remaining spores and helps protect against regrowth.</p>
          </div>
          <div className="relative border-2 border-border bg-card p-8">
            <span className="absolute -top-6 left-6 bg-primary px-3 font-display text-4xl text-primary-foreground">7</span>
            <h3 className="mt-4 text-2xl">Final Zilla inspection</h3>
            <p className="mt-3 text-muted-foreground">A thorough quality inspection checks every inch against the Zilla standard.</p>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-24">
        <div className="max-w-3xl">
          <p className="font-display text-lg uppercase tracking-widest text-accent">On the job</p>
          <h2 className="mt-2 text-4xl md:text-6xl">The Washzilla finish</h2>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <figure className="overflow-hidden border-2 border-border bg-card">
            <img src="/media/washzilla-tiled-roof-in-sunlight.webp" width="1200" height="1600" alt="Tiled roof in sunlight" loading="lazy" className="aspect-[3/4] w-full object-cover" />
            <figcaption className="p-4 font-display text-xl uppercase">Tiled roof in sunlight</figcaption>
          </figure>
          <figure className="overflow-hidden border-2 border-border bg-card">
            <img src="/media/washzilla-clean-tiled-roof-at-sunset.webp" width="1200" height="1600" alt="Clean tiled roof at sunset" loading="lazy" className="aspect-[3/4] w-full object-cover" />
            <figcaption className="p-4 font-display text-xl uppercase">Clean tiled roof at sunset</figcaption>
          </figure>
          <figure className="overflow-hidden border-2 border-border bg-card">
            <img src="/media/washzilla-clean-roof-tiles-and-ridge.webp" width="1200" height="1600" alt="Clean roof tiles and ridge" loading="lazy" className="aspect-[3/4] w-full object-cover" />
            <figcaption className="p-4 font-display text-xl uppercase">Clean roof tiles and ridge</figcaption>
          </figure>
          <figure className="overflow-hidden border-2 border-border bg-card">
            <img src="/media/washzilla-roof-tiles-with-moss-growth.webp" width="1200" height="1600" alt="Roof tiles with moss growth" loading="lazy" className="aspect-[3/4] w-full object-cover" />
            <figcaption className="p-4 font-display text-xl uppercase">Roof tiles with moss growth</figcaption>
          </figure>
          <figure className="overflow-hidden border-2 border-border bg-card">
            <img src="/media/washzilla-porch-roof-with-moss-growth.webp" width="1200" height="1600" alt="Porch roof with moss growth" loading="lazy" className="aspect-[3/4] w-full object-cover" />
            <figcaption className="p-4 font-display text-xl uppercase">Porch roof with moss growth</figcaption>
          </figure>
          <figure className="overflow-hidden border-2 border-border bg-card">
            <img src="/media/washzilla-clean-porch-roof-and-gutter-line.webp" width="1200" height="1600" alt="Clean porch roof and gutter line" loading="lazy" className="aspect-[3/4] w-full object-cover" />
            <figcaption className="p-4 font-display text-xl uppercase">Clean porch roof and gutter line</figcaption>
          </figure>
          <figure className="overflow-hidden border-2 border-border bg-card">
            <img src="/media/washzilla-clean-tiled-extension-roof.webp" width="1200" height="1600" alt="Clean tiled extension roof" loading="lazy" className="aspect-[3/4] w-full object-cover" />
            <figcaption className="p-4 font-display text-xl uppercase">Clean tiled extension roof</figcaption>
          </figure>
          <figure className="overflow-hidden border-2 border-border bg-card">
            <img src="/media/washzilla-clean-dormer-roof.webp" width="1200" height="1600" alt="Clean dormer roof" loading="lazy" className="aspect-[3/4] w-full object-cover" />
            <figcaption className="p-4 font-display text-xl uppercase">Clean dormer roof</figcaption>
          </figure>
          <figure className="overflow-hidden border-2 border-border bg-card">
            <img src="/media/washzilla-clean-roof-with-guttering-along-the-eaves.webp" width="1200" height="1600" alt="Clean roof with guttering along the eaves" loading="lazy" className="aspect-[3/4] w-full object-cover" />
            <figcaption className="p-4 font-display text-xl uppercase">Clean roof with guttering along the eaves</figcaption>
          </figure>
        </div>
      </section>
      <section className="bg-card">
        <div className="mx-auto max-w-7xl px-4 py-24">
          <div className="max-w-3xl">
            <p className="font-display text-lg uppercase tracking-widest text-accent">Why it matters</p>
            <h2 className="mt-2 text-4xl md:text-6xl">The benefits</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="border-t-8 border-accent bg-background p-8">
              <h3 className="text-3xl">Protect your tiles</h3>
              <p className="mt-3 text-muted-foreground">Stop moss lifting tiles and trapping water that causes frost damage.</p>
            </div>
            <div className="border-t-8 border-accent bg-background p-8">
              <h3 className="text-3xl">Prevent leaks</h3>
              <p className="mt-3 text-muted-foreground">Clear water run-off means fewer blockages, overflows and damp issues.</p>
            </div>
            <div className="border-t-8 border-accent bg-background p-8">
              <h3 className="text-3xl">Transform the house</h3>
              <p className="mt-3 text-muted-foreground">A clean roof makes the whole property look years younger.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pt-24">
        <div className="max-w-3xl">
          <p className="font-display text-lg uppercase tracking-widest text-accent">Google reviews</p>
          <h2 className="mt-2 text-4xl md:text-6xl">What roof customers say</h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <figure className="border-t-8 border-accent bg-card p-8">
            <blockquote className="text-lg text-muted-foreground">{"Had our roof cleaned by Washzilla in Solihull and the results have been fantastic. The house looks so much fresher from the outside now. Professional service, good communication and a great finish. Definitely worth getting done."}</blockquote>
            <figcaption className="mt-4 font-display text-xl uppercase">Benyamin Shams · Google review</figcaption>
          </figure>
          <figure className="border-t-8 border-accent bg-card p-8">
            <blockquote className="text-lg text-muted-foreground">{"Really happy with the results washzilla achieved cleaning our roof it’s come up lovely would highly recommend. Will be getting them out to do our driveway soon 🙂 Thanks guys."}</blockquote>
            <figcaption className="mt-4 font-display text-xl uppercase">Lyndsey Sharp · Google review</figcaption>
          </figure>
          <figure className="border-t-8 border-accent bg-card p-8">
            <blockquote className="text-lg text-muted-foreground">{"Booked Washzilla to pop out and clean our roof and we were so happy with the results couldn’t thank Josh and the team enough! They managed to do it in one whole day as well. Would most definitely recommend!"}</blockquote>
            <figcaption className="mt-4 font-display text-xl uppercase">Franki Gates · Google review</figcaption>
          </figure>
          <figure className="border-t-8 border-accent bg-card p-8">
            <blockquote className="text-lg text-muted-foreground">{"Great company done a fantastic job on my roof would highly recommend 😀"}</blockquote>
            <figcaption className="mt-4 font-display text-xl uppercase">doreen garbett · Google review</figcaption>
          </figure>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-4 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-display text-lg uppercase tracking-widest text-accent">Got questions?</p>
          <h2 className="mt-2 text-4xl md:text-6xl">FAQs</h2>
        </div>
        <div className="mt-12 space-y-4">
          <details className="group border-2 border-border bg-card p-6 open:border-primary">
            <summary className="cursor-pointer list-none font-display text-2xl uppercase">How much does roof cleaning cost?</summary>
            <p className="mt-4 text-muted-foreground">A typical house roof clean is £700 to £900. The price depends on the size and condition of the roof, so send us a few photos for a fixed quote. Payment is on completion, with no deposit.</p>
          </details>
          <details className="group border-2 border-border bg-card p-6 open:border-primary">
            <summary className="cursor-pointer list-none font-display text-2xl uppercase">Do you offer roof moss removal near me?</summary>
            <p className="mt-4 text-muted-foreground">We are based in Rubery and clean roofs across Birmingham, Solihull, Coventry, Wolverhampton, Dudley and Walsall.</p>
          </details>
          <details className="group border-2 border-border bg-card p-6 open:border-primary">
            <summary className="cursor-pointer list-none font-display text-2xl uppercase">Do you clean commercial roofs?</summary>
            <p className="mt-4 text-muted-foreground">Yes. See our <Link className="underline" href="/services/commercial-roof-cleaning">commercial roof cleaning</Link> service.</p>
          </details>
          <details className="group border-2 border-border bg-card p-6 open:border-primary">
            <summary className="cursor-pointer list-none font-display text-2xl uppercase">Do you need scaffolding?</summary>
            <p className="mt-4 text-muted-foreground">Most roofs can be accessed safely with roof ladders and our equipment, so scaffolding is rarely needed.</p>
          </details>
          <details className="group border-2 border-border bg-card p-6 open:border-primary">
            <summary className="cursor-pointer list-none font-display text-2xl uppercase">Will you replace broken tiles?</summary>
            <p className="mt-4 text-muted-foreground">We'll photograph and report any damaged tiles and can advise on repairs.</p>
          </details>
          <details className="group border-2 border-border bg-card p-6 open:border-primary">
            <summary className="cursor-pointer list-none font-display text-2xl uppercase">What time of year is best?</summary>
            <p className="mt-4 text-muted-foreground">Roofs can be cleaned most of the year, but spring and autumn are ideal for treatments.</p>
          </details>
          <details className="group border-2 border-border bg-card p-6 open:border-primary">
            <summary className="cursor-pointer list-none font-display text-2xl uppercase">Can you clean flat or conservatory roofs?</summary>
            <p className="mt-4 text-muted-foreground">Yes, we clean conservatory, flat and garage roofs as well as pitched tiled roofs.</p>
          </details>
          <details className="group border-2 border-border bg-card p-6 open:border-primary">
            <summary className="cursor-pointer list-none font-display text-2xl uppercase">Do you pressure wash roofs?</summary>
            <p className="mt-4 text-muted-foreground">We avoid high-pressure on most roof tiles. Manual removal plus soft washing is safer and lasts longer.</p>
          </details>
          <details className="group border-2 border-border bg-card p-6 open:border-primary">
            <summary className="cursor-pointer list-none font-display text-2xl uppercase">How long will it stay clean?</summary>
            <p className="mt-4 text-muted-foreground">With biocide treatment, most roofs stay clean for several years. We can offer a maintenance re-treat.</p>
          </details>
          <details className="group border-2 border-border bg-card p-6 open:border-primary">
            <summary className="cursor-pointer list-none font-display text-2xl uppercase">Is it safe for my plants and pets?</summary>
            <p className="mt-4 text-muted-foreground">We protect surrounding planting and use products correctly diluted. We'll advise keeping pets indoors during treatment.</p>
          </details>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-24">
        <h2 className="text-4xl">Other services</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <Link className="group flex items-center justify-between border-2 border-border p-5 font-display text-xl uppercase hover:border-accent hover:text-accent" href="/services/pressure-washing">
            Pressure Washing
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-5 w-5 shrink-0" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
          <Link className="group flex items-center justify-between border-2 border-border p-5 font-display text-xl uppercase hover:border-accent hover:text-accent" href="/services/patio-cleaning">
            Patio Cleaning
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-5 w-5 shrink-0" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
          <Link className="group flex items-center justify-between border-2 border-border p-5 font-display text-xl uppercase hover:border-accent hover:text-accent" href="/services/driveway-cleaning">
            Driveway Cleaning
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-5 w-5 shrink-0" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
          <Link className="group flex items-center justify-between border-2 border-border p-5 font-display text-xl uppercase hover:border-accent hover:text-accent" href="/services/gutter-cleaning">
            Gutter Cleaning
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-5 w-5 shrink-0" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
          <Link className="group flex items-center justify-between border-2 border-border p-5 font-display text-xl uppercase hover:border-accent hover:text-accent" href="/services/commercial-exterior-cleaning">
            Commercial Exterior Cleaning
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-5 w-5 shrink-0" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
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
            <a href="mailto:washzillauk@gmail.com" rel="noreferrer">
              <div className="flex items-center gap-4 border-2 border-border bg-card p-5 hover:border-primary">
                <span className="bg-primary p-3 text-primary-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail h-6 w-6" aria-hidden="true">
                    <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                  </svg>
                </span>
                <div>
                  <p className="font-display uppercase text-accent">Email</p>
                  <p className="text-lg font-semibold">washzillauk@gmail.com</p>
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
              8
              {" Google reviews"}
            </p>
            <p className="text-sm text-muted-foreground">
              {"Review snapshot checked "}
              16 December 2026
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
            <p className="mt-3 max-w-xl text-lg font-medium">Send us a few photos and we'll come back with a no-obligation quote — usually the same day.</p>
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
