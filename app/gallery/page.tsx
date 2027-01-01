import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import QuoteForm from "@/components/QuoteForm";
import JsonLd from "@/components/JsonLd";
import { businessSchema } from "@/lib/schema";

export const metadata: Metadata = {
  "title": {
    "absolute": "Before & After Cleaning Photos | Washzilla Birmingham"
  },
  "description": "See before and after photos of Washzilla driveway, patio, roof, gutter and commercial cleaning jobs. Based in Birmingham, with free, fixed quotes.",
  "alternates": {
    "canonical": "https://washzilla.co.uk/gallery"
  },
  "openGraph": {
    "type": "website",
    "images": ["/og-image.jpg"],
    "title": "Washzilla Before & After Gallery",
    "description": "Scroll through our most satisfying exterior cleaning transformations.",
    "url": "https://washzilla.co.uk/gallery"
  },
  "twitter": {
    "card": "summary_large_image",
    "images": ["/og-image.jpg"],
    "title": "Washzilla Before & After Gallery",
    "description": "Scroll through our most satisfying exterior cleaning transformations."
  }
};

export default function GalleryPage() {
  return (
    <>
      <JsonLd data={businessSchema} />
      <section className="relative overflow-hidden">
        <Image sizes="100vw" src="/media/resin-driveway-finish.jpg" width="1200" height="1600" fetchPriority="high" loading="eager" alt="Resin driveway finish" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-fade" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-24 grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="mb-4 inline-block bg-accent px-3 py-1 font-display text-lg uppercase text-accent-foreground">Gallery</p>
            <h1 className="max-w-4xl text-5xl md:text-7xl lg:text-8xl">
              {"Seriously "}
              <span className="text-primary">satisfying.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">Real jobs. Real chemistry. The Washzilla finish.</p>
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
      <section className="mx-auto max-w-7xl px-4 py-24">
        <div className="flex flex-wrap justify-center gap-6">
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Tiled roof in sunlight">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-tiled-roof-in-sunlight.webp" width="1200" height="1600" alt="Tiled roof in sunlight" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Clean tiled roof at sunset">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-clean-tiled-roof-at-sunset.webp" width="1200" height="1600" alt="Clean tiled roof at sunset" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Clean roof tiles and ridge">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-clean-roof-tiles-and-ridge.webp" width="1200" height="1600" alt="Clean roof tiles and ridge" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Driveway cleaning on site">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-driveway-cleaning-on-site.webp" width="1200" height="1600" alt="Driveway cleaning on site" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Zilla Truck on a residential job">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-zilla-truck-on-a-residential-job.webp" width="1200" height="1600" alt="Zilla Truck on a residential job" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Block paving driveway before cleaning">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-block-paving-driveway-before-cleaning.webp" width="1200" height="1600" alt="Block paving driveway before cleaning" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Stone patio and steps">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-stone-patio-and-steps.webp" width="720" height="960" alt="Stone patio and steps" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Porch roof with moss growth">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-porch-roof-with-moss-growth.webp" width="1200" height="1600" alt="Porch roof with moss growth" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Freshly cleaned block paving driveway">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-freshly-cleaned-block-paving-driveway.webp" width="1200" height="1600" alt="Freshly cleaned block paving driveway" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Garden steps with moss growth">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-garden-steps-with-moss-growth.webp" width="720" height="960" alt="Garden steps with moss growth" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Clean porch roof and gutter line">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-clean-porch-roof-and-gutter-line.webp" width="1200" height="1600" alt="Clean porch roof and gutter line" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Clean garden paving and steps">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-clean-garden-paving-and-steps.webp" width="1200" height="1600" alt="Clean garden paving and steps" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Clean tiled extension roof">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-clean-tiled-extension-roof.webp" width="1200" height="1600" alt="Clean tiled extension roof" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Clean driveway outside a brick home">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-clean-driveway-outside-a-brick-home.webp" width="1200" height="1600" alt="Clean driveway outside a brick home" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Clean stone paving beside a home">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-clean-stone-paving-beside-a-home.webp" width="1200" height="1600" alt="Clean stone paving beside a home" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Stone paving and front entrance">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-stone-paving-and-front-entrance.webp" width="1200" height="1600" alt="Stone paving and front entrance" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Residential driveway and front garden">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-residential-driveway-and-front-garden.webp" width="1200" height="1600" alt="Residential driveway and front garden" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Clean dormer roof">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-clean-dormer-roof.webp" width="1200" height="1600" alt="Clean dormer roof" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Driveway cleaning in progress">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-driveway-cleaning-in-progress.webp" width="1200" height="1600" alt="Driveway cleaning in progress" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Block paving entrance and driveway">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-block-paving-entrance-and-driveway.webp" width="1200" height="1600" alt="Block paving entrance and driveway" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Clean roof with guttering along the eaves">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-clean-roof-with-guttering-along-the-eaves.webp" width="1200" height="1600" alt="Clean roof with guttering along the eaves" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Bungalow roof from the front">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-bungalow-roof-from-the-front.webp" width="1200" height="1600" alt="Bungalow roof from the front" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Clean stone terrace and timber deck">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-clean-stone-terrace-and-timber-deck.webp" width="1200" height="1600" alt="Clean stone terrace and timber deck" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Clean tiled roof from the eaves">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-clean-tiled-roof-from-the-eaves.webp" width="1200" height="1600" alt="Clean tiled roof from the eaves" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Bungalow roof and porch">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-bungalow-roof-and-porch.webp" width="1200" height="1600" alt="Bungalow roof and porch" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Clean stone terrace beside timber decking">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-clean-stone-terrace-beside-timber-decking.webp" width="720" height="1280" alt="Clean stone terrace beside timber decking" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Freshly cleaned timber decking">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-freshly-cleaned-timber-decking.webp" width="720" height="1280" alt="Freshly cleaned timber decking" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Clean stone courtyard paving">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-clean-stone-courtyard-paving.webp" width="720" height="1280" alt="Clean stone courtyard paving" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Clean narrow stone passage">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-clean-narrow-stone-passage.webp" width="720" height="1280" alt="Clean narrow stone passage" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Sandstone patio finish">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/sandstone-patio-finish.jpg" width="1200" height="1600" alt="Sandstone patio finish" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Sandstone garden terrace">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/sandstone-patio-garden.jpg" width="1200" height="1600" alt="Sandstone garden terrace" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Garden steps after cleaning">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/garden-steps-cleaned.jpg" width="1200" height="1600" alt="Garden steps after cleaning" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Front driveway detail">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/front-driveway-detail.jpg" width="1200" height="1600" alt="Front driveway detail" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Resin driveway finish">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/resin-driveway-finish.jpg" width="1200" height="1600" alt="Resin driveway finish" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View The official Washzilla finish">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-certified-finish.jpg" width="1200" height="1600" alt="The official Washzilla finish" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Patio treatment in progress">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/patio-treatment-in-progress.jpg" width="1200" height="1600" alt="Patio treatment in progress" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Block paving detail">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/paving-detail.jpg" width="1200" height="1600" alt="Block paving detail" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <button className={"items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground group relative block h-auto w-full overflow-hidden rounded-none border-2 border-border p-0 hover:border-primary sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"} aria-label="View Block paving driveway">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/block-paving-driveway.jpg" width="1200" height="1600" alt="Block paving driveway" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
        </div>
        <p className="mt-10 text-center text-muted-foreground">Want to see more? Follow Washzilla on Facebook for new before and afters every week.</p>
      </section>
      <dialog aria-label="Photo viewer" className="fixed inset-0 m-auto h-dvh max-h-none w-screen max-w-none bg-ink/95 p-4 text-foreground backdrop:bg-ink/95" data-photo-viewer="">
        <button className={"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground h-9 w-9 absolute right-6 top-6"} aria-label="Close photo">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x" aria-hidden="true">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </dialog>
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
              5
              {" Google reviews"}
            </p>
            <p className="text-sm text-muted-foreground">
              {"Review snapshot checked "}
              19 November 2026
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
