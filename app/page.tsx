import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import QuoteForm from "@/components/QuoteForm";

export const metadata: Metadata = {
  "title": {
    "absolute": "Pressure Washing & Exterior Cleaning Birmingham | Washzilla"
  },
  "description": "Pressure washing Birmingham: driveways, patios, roofs, gutters and commercial sites. Fully insured with free quotes. Call Washzilla on 07745 424130.",
  "alternates": {
    "canonical": "https://washzilla.co.uk/"
  },
  "openGraph": {
    "type": "website",
    "images": ["/og-image.jpg"],
    "title": "Washzilla | Pressure Washing & Exterior Cleaning",
    "description": "Driveways, patios, roofs, gutters and commercial sites cleaned to a monstrous standard.",
    "url": "https://washzilla.co.uk/"
  },
  "twitter": {
    "card": "summary_large_image",
    "images": ["/og-image.jpg"],
    "title": "Washzilla | Pressure Washing & Exterior Cleaning",
    "description": "Driveways, patios, roofs, gutters and commercial sites cleaned to a monstrous standard."
  }
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"LocalBusiness\",\"@id\":\"https://washzilla.co.uk/#localbusiness\",\"name\":\"Washzilla\",\"url\":\"https://washzilla.co.uk/\",\"image\":\"https://washzilla.co.uk/og-image.jpg\",\"description\":\"Washzilla provides pressure washing, patio cleaning, driveway cleaning, roof cleaning, gutter cleaning and commercial exterior cleaning.\",\"telephone\":\"+447745424130\",\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"Hayling Close, Rubery\",\"addressLocality\":\"Birmingham\",\"postalCode\":\"B45 0HG\",\"addressCountry\":\"GB\"},\"geo\":{\"@type\":\"GeoCoordinates\",\"latitude\":52.400783,\"longitude\":-2.021999},\"hasMap\":\"https://share.google/Pv8kUGbLj3HsYZGTg\",\"sameAs\":[\"https://www.facebook.com/WashzillaUK\",\"https://www.instagram.com/washzilla_uk/\"],\"hasOfferCatalog\":{\"@type\":\"OfferCatalog\",\"name\":\"Exterior cleaning services\",\"itemListElement\":[{\"@type\":\"Offer\",\"itemOffered\":{\"@type\":\"Service\",\"name\":\"Pressure Washing\",\"url\":\"https://washzilla.co.uk/services/pressure-washing\",\"provider\":{\"@id\":\"https://washzilla.co.uk/#localbusiness\"}}},{\"@type\":\"Offer\",\"itemOffered\":{\"@type\":\"Service\",\"name\":\"Patio Cleaning\",\"url\":\"https://washzilla.co.uk/services/patio-cleaning\",\"provider\":{\"@id\":\"https://washzilla.co.uk/#localbusiness\"}}},{\"@type\":\"Offer\",\"itemOffered\":{\"@type\":\"Service\",\"name\":\"Driveway Cleaning\",\"url\":\"https://washzilla.co.uk/services/driveway-cleaning\",\"provider\":{\"@id\":\"https://washzilla.co.uk/#localbusiness\"}}},{\"@type\":\"Offer\",\"itemOffered\":{\"@type\":\"Service\",\"name\":\"Roof Cleaning\",\"url\":\"https://washzilla.co.uk/services/roof-cleaning\",\"provider\":{\"@id\":\"https://washzilla.co.uk/#localbusiness\"}}},{\"@type\":\"Offer\",\"itemOffered\":{\"@type\":\"Service\",\"name\":\"Gutter Cleaning\",\"url\":\"https://washzilla.co.uk/services/gutter-cleaning\",\"provider\":{\"@id\":\"https://washzilla.co.uk/#localbusiness\"}}},{\"@type\":\"Offer\",\"itemOffered\":{\"@type\":\"Service\",\"name\":\"Commercial Exterior Cleaning\",\"url\":\"https://washzilla.co.uk/services/commercial-exterior-cleaning\",\"provider\":{\"@id\":\"https://washzilla.co.uk/#localbusiness\"}}}]}}" }} />
      <section className="relative overflow-hidden">
        <Image sizes="100vw" src="/media/resin-driveway-finish.jpg" width="1200" height="1600" fetchPriority="high" loading="eager" alt="A resin driveway cleaned by Washzilla" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-fade" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:py-20 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <h1 className="mb-6 inline-block w-fit -rotate-2 bg-accent px-4 py-1 font-display text-xl uppercase text-accent-foreground">Exterior Cleaning and Pressure Washing Birmingham</h1>
            <p className="text-6xl md:text-8xl font-display uppercase tracking-[0.01em] leading-[0.95]">
              Dirt doesn't
              <br />
              {"stand a "}
              <span className="text-primary">chance.</span>
            </p>
            <p className="mt-8 max-w-2xl text-xl text-muted-foreground">Washzilla smashes through moss, algae, black spot and years of grime on driveways, patios, roofs, gutters and commercial sites. Monster power. Precision finish.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link className="inline-flex items-center justify-center gap-2 px-6 py-3 font-display text-xl uppercase tracking-wide transition-transform hover:-translate-y-0.5 bg-accent text-accent-foreground shadow-block-blue" href="/contact">
                {"Get a free quote "}
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-5 w-5" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
              <Link className="inline-flex items-center justify-center gap-2 px-6 py-3 font-display text-xl uppercase tracking-wide transition-transform hover:-translate-y-0.5 border-2 border-foreground text-foreground hover:bg-foreground hover:text-ink" href="/gallery">See the results</Link>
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
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 lg:grid-cols-2">
        <div>
          <div className="max-w-3xl">
            <p className="font-display text-lg uppercase tracking-widest text-accent">About Washzilla</p>
            <h2 className="mt-2 text-4xl md:text-6xl">
              {"Born to "}
              <span className="text-primary">clean.</span>
            </h2>
          </div>
          <p className="mt-6 text-lg text-muted-foreground">Washzilla was built on one simple idea: exterior cleaning should be done properly, by people who actually care about the result. No cowboys, no striped drives, no blasted-out joints — just serious kit, the right method for every surface and a finish that makes the neighbours jealous.</p>
          <p className="mt-4 text-lg text-muted-foreground">Our before-and-afters are watched by millions of people on our social media. Every one of those jobs got the same treatment yours will: turn up on time, work hard, leave it spotless.</p>
          <div className="mt-5 flex flex-wrap gap-6 font-semibold text-primary">
            <a href="https://www.facebook.com/WashzillaUK" target="_blank" rel="noreferrer">Facebook: WashzillaUK</a>
            <a href="https://www.instagram.com/washzilla_uk/" target="_blank" rel="noreferrer">Instagram: @washzilla_uk</a>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link className="inline-flex items-center justify-center gap-2 px-6 py-3 font-display text-xl uppercase tracking-wide transition-transform hover:-translate-y-0.5 bg-primary text-primary-foreground shadow-block" href="/about">Our story</Link>
            <Link className="inline-flex items-center justify-center gap-2 px-6 py-3 font-display text-xl uppercase tracking-wide transition-transform hover:-translate-y-0.5 bg-accent text-accent-foreground shadow-block-blue" href="/contact">Get a quote</Link>
          </div>
        </div>
        <div className="relative">
          <Image sizes="(min-width: 1152px) 1152px, 100vw" src="/media/washzilla-zilla-truck-outside-washzilla-premises.webp" width="1536" height="1024" alt="Zilla Truck outside Washzilla premises" loading="lazy" className="max-h-[560px] w-full border-4 border-accent object-cover shadow-block-blue" />
          <Image sizes="(min-width: 640px) 236px, 50vw" src="/media/washzilla-forged-by-pressure-sticker.png" width="472" height="293" alt="Forged by pressure, perfected by chemistry" className="absolute -left-6 -top-10 w-44 -rotate-6 drop-shadow-lg md:w-56" />
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-border px-4 py-0 md:grid-cols-4">
        <div className="bg-background py-10 text-center">
          <p className="font-display text-5xl text-primary md:text-6xl">1000s</p>
          <p className="mt-2 uppercase tracking-wider text-muted-foreground">m² cleaned</p>
        </div>
        <div className="bg-background py-10 text-center">
          <p className="font-display text-5xl text-primary md:text-6xl">5★</p>
          <p className="mt-2 uppercase tracking-wider text-muted-foreground">Customer rating</p>
        </div>
        <div className="bg-background py-10 text-center">
          <p className="font-display text-5xl text-primary md:text-6xl">24hr</p>
          <p className="mt-2 uppercase tracking-wider text-muted-foreground">Quote turnaround</p>
        </div>
        <div className="bg-background py-10 text-center">
          <p className="font-display text-5xl text-primary md:text-6xl">100%</p>
          <p className="mt-2 uppercase tracking-wider text-muted-foreground">Insured & accountable</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="font-display text-lg uppercase tracking-widest text-accent">What we destroy</p>
            <h2 className="mt-2 text-4xl md:text-6xl">
              {"Our "}
              <span className="text-accent">services</span>
            </h2>
          </div>
          <Link className="inline-flex items-center justify-center gap-2 px-6 py-3 font-display text-xl uppercase tracking-wide transition-transform hover:-translate-y-0.5 bg-primary text-primary-foreground shadow-block" href="/services">All services</Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Link className="group relative overflow-hidden border-2 border-border bg-card transition-all hover:-translate-y-1 hover:border-primary hover:shadow-block" href="/services/pressure-washing">
            <div className="aspect-[4/3] overflow-hidden">
              <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-clean-stone-terrace-beside-timber-decking.webp" alt="Pressure Washing" loading="lazy" width="1280" height="896" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="p-6">
              <p className="font-display text-accent">
                0
                1
              </p>
              <h3 className="mt-1 text-3xl">Pressure Washing</h3>
              <p className="mt-3 text-muted-foreground">Commercial-grade machines that blast years of grime off any hard surface.</p>
              <span className="mt-5 inline-flex items-center gap-2 font-display uppercase text-primary">
                {"Find out more "}
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </div>
          </Link>
          <Link className="group relative overflow-hidden border-2 border-border bg-card transition-all hover:-translate-y-1 hover:border-primary hover:shadow-block" href="/services/patio-cleaning">
            <div className="aspect-[4/3] overflow-hidden">
              <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-clean-garden-paving-and-steps.webp" alt="Patio Cleaning" loading="lazy" width="1280" height="896" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="p-6">
              <p className="font-display text-accent">
                0
                2
              </p>
              <h3 className="mt-1 text-3xl">Patio Cleaning</h3>
              <p className="mt-3 text-muted-foreground">Bring sandstone, slate, porcelain and concrete patios back from the dead.</p>
              <span className="mt-5 inline-flex items-center gap-2 font-display uppercase text-primary">
                {"Find out more "}
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </div>
          </Link>
          <Link className="group relative overflow-hidden border-2 border-border bg-card transition-all hover:-translate-y-1 hover:border-primary hover:shadow-block" href="/services/driveway-cleaning">
            <div className="aspect-[4/3] overflow-hidden">
              <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-freshly-cleaned-block-paving-driveway.webp" alt="Driveway Cleaning" loading="lazy" width="1280" height="896" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="p-6">
              <p className="font-display text-accent">
                0
                3
              </p>
              <h3 className="mt-1 text-3xl">Driveway Cleaning</h3>
              <p className="mt-3 text-muted-foreground">Block paving, tarmac, resin and concrete driveways — weeds gone, colour back.</p>
              <span className="mt-5 inline-flex items-center gap-2 font-display uppercase text-primary">
                {"Find out more "}
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </div>
          </Link>
          <Link className="group relative overflow-hidden border-2 border-border bg-card transition-all hover:-translate-y-1 hover:border-primary hover:shadow-block" href="/services/roof-cleaning">
            <div className="aspect-[4/3] overflow-hidden">
              <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-clean-porch-roof-and-gutter-line.webp" alt="Roof Cleaning" loading="lazy" width="1280" height="896" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="p-6">
              <p className="font-display text-accent">
                0
                4
              </p>
              <h3 className="mt-1 text-3xl">Roof Cleaning</h3>
              <p className="mt-3 text-muted-foreground">Safe moss removal and soft-wash treatment that protects your tiles.</p>
              <span className="mt-5 inline-flex items-center gap-2 font-display uppercase text-primary">
                {"Find out more "}
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </div>
          </Link>
          <Link className="group relative overflow-hidden border-2 border-border bg-card transition-all hover:-translate-y-1 hover:border-primary hover:shadow-block" href="/services/gutter-cleaning">
            <div className="aspect-[4/3] overflow-hidden">
              <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/gutter-cleaning-eaves.jpg" alt="Gutter Cleaning" loading="lazy" width="1280" height="896" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="p-6">
              <p className="font-display text-accent">
                0
                5
              </p>
              <h3 className="mt-1 text-3xl">Gutter Cleaning</h3>
              <p className="mt-3 text-muted-foreground">High-reach gutter vacuums clear blockages without ladders on your walls.</p>
              <span className="mt-5 inline-flex items-center gap-2 font-display uppercase text-primary">
                {"Find out more "}
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </div>
          </Link>
          <Link className="group relative overflow-hidden border-2 border-border bg-card transition-all hover:-translate-y-1 hover:border-primary hover:shadow-block" href="/services/commercial-exterior-cleaning">
            <div className="aspect-[4/3] overflow-hidden">
              <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-commercial-shutter-after-graffiti-removal.webp" alt="Commercial Exterior Cleaning" loading="lazy" width="1280" height="896" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="p-6">
              <p className="font-display text-accent">
                0
                6
              </p>
              <h3 className="mt-1 text-3xl">Commercial Exterior Cleaning</h3>
              <p className="mt-3 text-muted-foreground">Car parks, shop fronts, forecourts and cladding cleaned with minimal disruption.</p>
              <span className="mt-5 inline-flex items-center gap-2 font-display uppercase text-primary">
                {"Find out more "}
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </div>
          </Link>
        </div>
      </section>
      <section className="bg-paper text-ink">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 lg:grid-cols-2">
          <div className="relative">
            <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-certified-finish.jpg" width="1200" height="1600" alt="The official Washzilla finish on a resin path" loading="lazy" className="max-h-[560px] w-full border-4 border-ink object-cover shadow-block" />
            <span className="absolute -bottom-6 -right-4 rotate-3 bg-primary px-5 py-2 font-display text-2xl uppercase text-primary-foreground">Real results</span>
          </div>
          <div>
            <p className="font-display text-lg uppercase tracking-widest text-accent">Why Washzilla</p>
            <h2 className="mt-2 text-5xl md:text-6xl">We don't do average.</h2>
            <p className="mt-6 text-lg">Anyone can buy a pressure washer. What you're paying for is the knowledge to use the right method on the right surface, the kit to do it properly, and the pride to not leave until it's perfect. That's Washzilla.</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              <li className="flex items-center gap-3 font-semibold">
                <span className="bg-accent p-1 text-accent-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check h-4 w-4" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                Commercial-grade equipment
              </li>
              <li className="flex items-center gap-3 font-semibold">
                <span className="bg-accent p-1 text-accent-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check h-4 w-4" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                Surface-specific methods
              </li>
              <li className="flex items-center gap-3 font-semibold">
                <span className="bg-accent p-1 text-accent-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check h-4 w-4" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                Fully insured
              </li>
              <li className="flex items-center gap-3 font-semibold">
                <span className="bg-accent p-1 text-accent-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check h-4 w-4" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                Before & after photos
              </li>
              <li className="flex items-center gap-3 font-semibold">
                <span className="bg-accent p-1 text-accent-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check h-4 w-4" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                Tidy, respectful team
              </li>
              <li className="flex items-center gap-3 font-semibold">
                <span className="bg-accent p-1 text-accent-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check h-4 w-4" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                Honest, fixed quotes
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-display text-lg uppercase tracking-widest text-accent">How it works</p>
          <h2 className="mt-2 text-4xl md:text-6xl">Quote. Clean. Wow.</h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-4">
          <div className="relative border-2 border-border bg-card p-8">
            <span className="absolute -top-6 left-6 bg-primary px-3 font-display text-4xl text-primary-foreground">1</span>
            <h3 className="mt-4 text-2xl">Send photos</h3>
            <p className="mt-3 text-muted-foreground">Message us on Facebook, call or fill in the form with a few photos of the job.</p>
          </div>
          <div className="relative border-2 border-border bg-card p-8">
            <span className="absolute -top-6 left-6 bg-primary px-3 font-display text-4xl text-primary-foreground">2</span>
            <h3 className="mt-4 text-2xl">Get a quote</h3>
            <p className="mt-3 text-muted-foreground">We'll come back with a clear, fixed price — usually within 24 hours.</p>
          </div>
          <div className="relative border-2 border-border bg-card p-8">
            <span className="absolute -top-6 left-6 bg-primary px-3 font-display text-4xl text-primary-foreground">3</span>
            <h3 className="mt-4 text-2xl">We attack</h3>
            <p className="mt-3 text-muted-foreground">We turn up on time with serious kit and get to work on your property.</p>
          </div>
          <div className="relative border-2 border-border bg-card p-8">
            <span className="absolute -top-6 left-6 bg-primary px-3 font-display text-4xl text-primary-foreground">4</span>
            <h3 className="mt-4 text-2xl">You enjoy</h3>
            <p className="mt-3 text-muted-foreground">Walk out to a transformed exterior with before and after photos to prove it.</p>
          </div>
        </div>
      </section>
      <section className="bg-card">
        <div className="mx-auto max-w-7xl px-4 py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <p className="font-display text-lg uppercase tracking-widest text-accent">Proof, not promises</p>
              <h2 className="mt-2 text-4xl md:text-6xl">Case studies</h2>
            </div>
            <Link className="inline-flex items-center justify-center gap-2 px-6 py-3 font-display text-xl uppercase tracking-wide transition-transform hover:-translate-y-0.5 bg-primary text-primary-foreground shadow-block" href="/case-studies">View all</Link>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="border-2 border-border bg-background">
              <Link aria-label="View Turbo Nozzle on Big Concrete Slabs" className="block bg-ink" href="/case-studies#washzilla_01_2154753355257967">
                <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla_01_2154753355257967.jpg" width="720" height="1280" alt="Turbo Nozzle on Big Concrete Slabs" loading="lazy" className="aspect-[16/10] w-full object-contain" />
              </Link>
              <div className="p-6">
                <p className="font-display uppercase text-accent">Patio Cleaning</p>
                <h3 className="mt-1 text-3xl">Turbo Nozzle on Big Concrete Slabs</h3>
                <p className="mt-3 text-muted-foreground">Large concrete slabs had built up a heavy layer of dirt and grime that was dulling the whole patio. Washzilla used a turbo nozzle, whose spinning jet of water cuts through ingrained dirt quickly and evenly, to work across each slab and lift the grime away. The clean lines between treated and untreated slabs show the difference straight away, bringing the patio back to a bright, fresh finish.</p>
                <Link className="mt-5 inline-flex items-center gap-2 font-display uppercase text-primary" href="/case-studies#washzilla_01_2154753355257967">
                  {"Watch the job "}
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
            <div className="border-2 border-border bg-background">
              <Link aria-label="View The Rinse Down" className="block bg-ink" href="/case-studies#washzilla_02_1901933310501523">
                <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla_02_1901933310501523.jpg" width="720" height="1280" alt="The Rinse Down" loading="lazy" className="aspect-[16/10] w-full object-contain" />
              </Link>
              <div className="p-6">
                <p className="font-display uppercase text-accent">Pressure Washing</p>
                <h3 className="mt-1 text-3xl">The Rinse Down</h3>
                <p className="mt-3 text-muted-foreground">The rinse down is the most satisfying part of any exterior clean. It's the moment loosened dirt, moss and grime are washed away to show the clean surface underneath. Washzilla filmed the final rinse in one continuous pass, letting the transformation play out in real time with a simple "The Rinse Down" caption on screen.</p>
                <Link className="mt-5 inline-flex items-center gap-2 font-display uppercase text-primary" href="/case-studies#washzilla_02_1901933310501523">
                  {"Watch the job "}
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-card">
        <div className="mx-auto max-w-7xl px-4 py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <p className="font-display text-lg uppercase tracking-widest text-accent">Gallery</p>
              <h2 className="mt-2 text-4xl md:text-6xl">
                {"Seriously "}
                <span className="text-accent">satisfying</span>
              </h2>
            </div>
            <Link className="inline-flex items-center justify-center gap-2 px-6 py-3 font-display text-xl uppercase tracking-wide transition-transform hover:-translate-y-0.5 bg-primary text-primary-foreground shadow-block" href="/gallery">Full gallery</Link>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
            <Link className="group overflow-hidden border-2 border-border hover:border-primary" href="/gallery">
              <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-freshly-cleaned-block-paving-driveway.webp" width="1200" height="1600" alt="Freshly cleaned block paving driveway" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </Link>
            <Link className="group overflow-hidden border-2 border-border hover:border-primary" href="/gallery">
              <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-clean-porch-roof-and-gutter-line.webp" width="1200" height="1600" alt="Clean porch roof and gutter line" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </Link>
            <Link className="group overflow-hidden border-2 border-border hover:border-primary" href="/gallery">
              <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-clean-garden-paving-and-steps.webp" width="1200" height="1600" alt="Clean garden paving and steps" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </Link>
            <Link className="group overflow-hidden border-2 border-border hover:border-primary" href="/gallery">
              <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/washzilla-clean-stone-terrace-beside-timber-decking.webp" width="720" height="1280" alt="Clean stone terrace beside timber decking" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </Link>
            <Link className="group overflow-hidden border-2 border-border hover:border-primary" href="/gallery">
              <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src="/media/sandstone-patio-finish.jpg" width="1200" height="1600" alt="Sandstone patio finish" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </Link>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-display text-lg uppercase tracking-widest text-accent">Google reviews</p>
          <h2 className="mt-2 text-4xl md:text-6xl">
            {"What customers "}
            <span className="text-primary">say</span>
          </h2>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <span className="font-display text-3xl text-primary">
            5.0
            {" / 5"}
          </span>
          <a href="https://maps.app.goo.gl/2fmtVB7oPPFvadyr8" target="_blank" rel="noreferrer" className="font-semibold underline">
            5
            {" reviews on Google"}
          </a>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <figure className="border-l-8 border-accent bg-card p-8">
            <div className="flex gap-1 text-primary" role="img" aria-label="5 out of 5 stars">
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
            </div>
            <blockquote className="mt-4 whitespace-pre-line text-lg">
              “
              His customer service was excellent—he was very friendly, attentive, and incredibly thorough with his work. On top of that, his prices were very competitive. The house looks great and the service was top-notch from start to finish. Easily a 5-star experience, will definitely use him again!
              ”
            </blockquote>
            <figcaption className="mt-6">
              <a href="https://www.google.com/maps/contrib/109627722873995769840/reviews" target="_blank" rel="noreferrer" className="font-display text-xl uppercase hover:text-primary">Anam Baig</a>
              <p className="mt-1 text-sm text-muted-foreground">
                <time dateTime="2026-11-08">8 Nov 2026</time>
                {" · Google"}
              </p>
              <a href="https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT2paUWR5MVpiVGM0ZUVoSE5HOXhlbGhVT1RSTUxYYxAB!2m1!1s0x62081ba267136f69:0x677520c198529a" target="_blank" rel="noreferrer" className="mt-3 inline-block text-primary underline">View review on Google</a>
            </figcaption>
          </figure>
          <figure className="border-l-8 border-accent bg-card p-8">
            <div className="flex gap-1 text-primary" role="img" aria-label="5 out of 5 stars">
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
            </div>
            <blockquote className="mt-4 whitespace-pre-line text-lg">
              “
              Had our roof cleaned by Washzilla in Solihull and the results have been fantastic. The house looks so much fresher from the outside now. Professional service, good communication and a great finish. Definitely worth getting done.
              ”
            </blockquote>
            <figcaption className="mt-6">
              <a href="https://www.google.com/maps/contrib/101238994264033181345/reviews" target="_blank" rel="noreferrer" className="font-display text-xl uppercase hover:text-primary">Benyamin Shams</a>
              <p className="mt-1 text-sm text-muted-foreground">
                <time dateTime="2026-10-22">22 Oct 2026</time>
                {" · Google"}
              </p>
              <a href="https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT2pCdlptSlFMVGhZU1U4d1NHeDZUVlUyWXpsWlExRRAB!2m1!1s0x62081ba267136f69:0x677520c198529a" target="_blank" rel="noreferrer" className="mt-3 inline-block text-primary underline">View review on Google</a>
            </figcaption>
          </figure>
          <figure className="border-l-8 border-accent bg-card p-8">
            <div className="flex gap-1 text-primary" role="img" aria-label="5 out of 5 stars">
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
            </div>
            <blockquote className="mt-4 whitespace-pre-line text-lg">
              “
              Booked Washzilla to pop out and clean our roof and we were so happy with the results couldn’t thank Josh and the team enough! They managed to do it in one whole day as well. Would most definitely recommend!
              ”
            </blockquote>
            <figcaption className="mt-6">
              <a href="https://www.google.com/maps/contrib/118098327571752493249/reviews" target="_blank" rel="noreferrer" className="font-display text-xl uppercase hover:text-primary">Franki Gates</a>
              <p className="mt-1 text-sm text-muted-foreground">
                <time dateTime="2026-10-12">12 Oct 2026</time>
                {" · Google"}
              </p>
              <a href="https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT2xwbFV6UlRSbmhmUnpSNWRUa3dVbXBOY0hsMlIzYxAB!2m1!1s0x62081ba267136f69:0x677520c198529a" target="_blank" rel="noreferrer" className="mt-3 inline-block text-primary underline">View review on Google</a>
            </figcaption>
          </figure>
          <figure className="border-l-8 border-accent bg-card p-8">
            <div className="flex gap-1 text-primary" role="img" aria-label="5 out of 5 stars">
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
            </div>
            <blockquote className="mt-4 whitespace-pre-line text-lg">
              “
              Our roof was looking tired and old had moss falling onto our drive it was that bad! Josh managed to get it looking brand new was very surprised at how good it looked too service from a top company.
              ”
            </blockquote>
            <figcaption className="mt-6">
              <a href="https://www.google.com/maps/contrib/115673799508168173905/reviews" target="_blank" rel="noreferrer" className="font-display text-xl uppercase hover:text-primary">Chad</a>
              <p className="mt-1 text-sm text-muted-foreground">
                <time dateTime="2026-11-09">9 Nov 2026</time>
                {" · Google"}
              </p>
              <a href="https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT25OeVMweFdaazVQUW0xTFMwdERNRlpOU1ZBdFdrRRAB!2m1!1s0x62081ba267136f69:0x677520c198529a" target="_blank" rel="noreferrer" className="mt-3 inline-block text-primary underline">View review on Google</a>
            </figcaption>
          </figure>
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">Google reviews checked on 19 November 2026.</p>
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
