import type { Metadata } from "next";
import Link from "next/link";
import QuoteForm from "@/components/QuoteForm";
import JsonLd from "@/components/JsonLd";
import { businessSchema } from "@/lib/schema";

export const metadata: Metadata = {
  "title": {
    "absolute": "Exterior Cleaning Videos | Washzilla in Birmingham"
  },
  "description": "Watch eight real Washzilla cleaning videos: patio transformations, driveway cleaning, roof rinse downs and specialist kit. Based in Birmingham.",
  "alternates": {
    "canonical": "https://washzilla.co.uk/case-studies"
  },
  "openGraph": {
    "type": "website",
    "images": ["/og-image.jpg"],
    "title": "Case Studies | Washzilla",
    "description": "See how Washzilla tackles the toughest exterior cleaning jobs.",
    "url": "https://washzilla.co.uk/case-studies"
  },
  "twitter": {
    "card": "summary_large_image",
    "images": ["/og-image.jpg"],
    "title": "Case Studies | Washzilla",
    "description": "See how Washzilla tackles the toughest exterior cleaning jobs."
  }
};

export default function CaseStudiesPage() {
  return (
    <>
      <JsonLd data={businessSchema} />
      <section className="relative overflow-hidden">
        <img src="/media/washzilla-freshly-cleaned-block-paving-driveway.webp" width="1200" height="1600" fetchPriority="high" alt="Freshly cleaned block paving driveway" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-fade" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-24 grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="mb-4 inline-block bg-accent px-3 py-1 font-display text-lg uppercase text-accent-foreground">Case studies</p>
            <h1 className="max-w-4xl text-5xl md:text-7xl lg:text-8xl">
              {"Proof, not "}
              <span className="text-accent">promises.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">Real Washzilla jobs, caught on camera. From deep-cleaned patios to driveway transformations and epic rinse downs — here's the work behind the finish.</p>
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
      <section className="mx-auto max-w-7xl space-y-24 px-4 py-24">
        <div className="max-w-3xl">
          <p className="font-display text-lg uppercase tracking-widest text-accent">Featured jobs</p>
          <h2 className="mt-2 text-4xl md:text-6xl">The transformations</h2>
        </div>
        <article id="washzilla_01_2154753355257967" className="grid scroll-mt-28 items-center gap-10 border-b border-border pb-16 last:border-0 last:pb-0 lg:grid-cols-2">
          <div>
            <video src="/media/washzilla_01_2154753355257967.mp4" poster="/media/washzilla_01_2154753355257967.jpg" controls playsInline preload="none" aria-label="Turbo Nozzle on Big Concrete Slabs" className="mx-auto aspect-[9/16] max-h-[640px] w-full max-w-[360px] border-4 border-primary bg-ink object-contain shadow-block" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-accent px-3 py-1 font-display uppercase text-accent-foreground">Patio Cleaning</span>
              <span className="font-display text-xl text-primary">
                0
                1
              </span>
            </div>
            <h2 className="mt-4 text-4xl md:text-5xl">Turbo Nozzle on Big Concrete Slabs</h2>
            <p className="mt-6 border-l-4 border-primary pl-5 text-lg leading-relaxed text-muted-foreground">Large concrete slabs had built up a heavy layer of dirt and grime that was dulling the whole patio. Washzilla used a turbo nozzle, whose spinning jet of water cuts through ingrained dirt quickly and evenly, to work across each slab and lift the grime away. The clean lines between treated and untreated slabs show the difference straight away, bringing the patio back to a bright, fresh finish.</p>
          </div>
        </article>
        <article id="washzilla_02_1901933310501523" className="grid scroll-mt-28 items-center gap-10 border-b border-border pb-16 last:border-0 last:pb-0 lg:grid-cols-2">
          <div className="lg:order-2">
            <video src="/media/washzilla_02_1901933310501523.mp4" poster="/media/washzilla_02_1901933310501523.jpg" controls playsInline preload="none" aria-label="The Rinse Down" className="mx-auto aspect-[9/16] max-h-[640px] w-full max-w-[360px] border-4 border-primary bg-ink object-contain shadow-block" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-accent px-3 py-1 font-display uppercase text-accent-foreground">Pressure Washing</span>
              <span className="font-display text-xl text-primary">
                0
                2
              </span>
            </div>
            <h2 className="mt-4 text-4xl md:text-5xl">The Rinse Down</h2>
            <p className="mt-6 border-l-4 border-primary pl-5 text-lg leading-relaxed text-muted-foreground">The rinse down is the most satisfying part of any exterior clean. It's the moment loosened dirt, moss and grime are washed away to show the clean surface underneath. Washzilla filmed the final rinse in one continuous pass, letting the transformation play out in real time with a simple "The Rinse Down" caption on screen.</p>
          </div>
        </article>
        <article id="washzilla_03_1880828602608243" className="grid scroll-mt-28 items-center gap-10 border-b border-border pb-16 last:border-0 last:pb-0 lg:grid-cols-2">
          <div>
            <video src="/media/washzilla_03_1880828602608243.mp4" poster="/media/washzilla_03_1880828602608243.jpg" controls playsInline preload="none" aria-label="Huge Driveway, Brand New Finish" className="mx-auto aspect-[9/16] max-h-[640px] w-full max-w-[360px] border-4 border-primary bg-ink object-contain shadow-block" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-accent px-3 py-1 font-display uppercase text-accent-foreground">Driveway Cleaning</span>
              <span className="font-display text-xl text-primary">
                0
                3
              </span>
            </div>
            <h2 className="mt-4 text-4xl md:text-5xl">Huge Driveway, Brand New Finish</h2>
            <p className="mt-6 border-l-4 border-primary pl-5 text-lg leading-relaxed text-muted-foreground">This block paving driveway was huge, and years of dirt had left it dull and tired. Washzilla took on the whole area, using professional cleaning chemicals from Liquipak to break down the grime before pressure washing every block back to its original colour. Section by section, the driveway went from faded and stained to looking brand spanking new again, making a big first impression at the front of the home.</p>
          </div>
        </article>
        <article id="washzilla_04_1498964458256426" className="grid scroll-mt-28 items-center gap-10 border-b border-border pb-16 last:border-0 last:pb-0 lg:grid-cols-2">
          <div className="lg:order-2">
            <video src="/media/washzilla_04_1498964458256426.mp4" poster="/media/washzilla_04_1498964458256426.jpg" controls playsInline preload="none" aria-label="The Washzilla Stamp of Approval" className="mx-auto aspect-[9/16] max-h-[640px] w-full max-w-[360px] border-4 border-primary bg-ink object-contain shadow-block" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-accent px-3 py-1 font-display uppercase text-accent-foreground">Pressure Washing</span>
              <span className="font-display text-xl text-primary">
                0
                4
              </span>
            </div>
            <h2 className="mt-4 text-4xl md:text-5xl">The Washzilla Stamp of Approval</h2>
            <p className="mt-6 border-l-4 border-primary pl-5 text-lg leading-relaxed text-muted-foreground">Every job finishes with the Washzilla stamp of approval. This reel shows a completed clean signed off with a branded "Washzilla Approved ⭐⭐⭐⭐⭐" seal on screen, turning the final result into a mark of quality. It's a simple branding idea that makes every finished job recognisably Washzilla.</p>
          </div>
        </article>
        <article id="washzilla_05_3647597988721205" className="grid scroll-mt-28 items-center gap-10 border-b border-border pb-16 last:border-0 last:pb-0 lg:grid-cols-2">
          <div>
            <video src="/media/washzilla_05_3647597988721205.mp4" poster="/media/washzilla_05_3647597988721205.jpg" controls playsInline preload="none" aria-label="Dirty Step to Spotless" className="mx-auto aspect-[9/16] max-h-[640px] w-full max-w-[360px] border-4 border-primary bg-ink object-contain shadow-block" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-accent px-3 py-1 font-display uppercase text-accent-foreground">Pressure Washing</span>
              <span className="font-display text-xl text-primary">
                0
                5
              </span>
            </div>
            <h2 className="mt-4 text-4xl md:text-5xl">Dirty Step to Spotless</h2>
            <p className="mt-6 border-l-4 border-primary pl-5 text-lg leading-relaxed text-muted-foreground">A heavily soiled step taken from dirty to spotless in one satisfying clean. Built-up grime was lifted off the surface to bring the stone back to its original colour, with the contrast between treated and untreated areas clear throughout. Finished with the "Official Washzilla Finish" caption, this job shows that even the smallest areas get the full treatment.</p>
          </div>
        </article>
        <article id="washzilla_06_1941545106547915" className="grid scroll-mt-28 items-center gap-10 border-b border-border pb-16 last:border-0 last:pb-0 lg:grid-cols-2">
          <div className="lg:order-2">
            <video src="/media/washzilla_06_1941545106547915.mp4" poster="/media/washzilla_06_1941545106547915.jpg" controls playsInline preload="none" aria-label="Epic Roof Rinse Down" className="mx-auto aspect-[9/16] max-h-[640px] w-full max-w-[360px] border-4 border-primary bg-ink object-contain shadow-block" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-accent px-3 py-1 font-display uppercase text-accent-foreground">Roof Cleaning</span>
              <span className="font-display text-xl text-primary">
                0
                6
              </span>
            </div>
            <h2 className="mt-4 text-4xl md:text-5xl">Epic Roof Rinse Down</h2>
            <p className="mt-6 border-l-4 border-primary pl-5 text-lg leading-relaxed text-muted-foreground">Cleaning this roof created a huge amount of mess, and rinsing it all away made for an incredibly satisfying watch. Once the roof was cleaned, the debris was washed down and cleared to leave the area below clean too. Captioned "Epic Rinse Down", the reel captures the full payoff of a big roof job.</p>
          </div>
        </article>
        <article id="washzilla_07_2063188624608025" className="grid scroll-mt-28 items-center gap-10 border-b border-border pb-16 last:border-0 last:pb-0 lg:grid-cols-2">
          <div>
            <video src="/media/washzilla_07_2063188624608025.mp4" poster="/media/washzilla_07_2063188624608025.jpg" controls playsInline preload="none" aria-label="The 0° Water Broom" className="mx-auto aspect-[9/16] max-h-[640px] w-full max-w-[360px] border-4 border-primary bg-ink object-contain shadow-block" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-accent px-3 py-1 font-display uppercase text-accent-foreground">Pressure Washing</span>
              <span className="font-display text-xl text-primary">
                0
                7
              </span>
            </div>
            <h2 className="mt-4 text-4xl md:text-5xl">The 0° Water Broom</h2>
            <p className="mt-6 border-l-4 border-primary pl-5 text-lg leading-relaxed text-muted-foreground">The right equipment makes all the difference. For final rinse downs, Washzilla uses a 0° water broom attachment that spreads a wide, even sheet of water across the surface, clearing dirt and residue faster and more consistently than a standard lance. This reel shows the tool in action on a finished surface.</p>
          </div>
        </article>
        <article id="washzilla_08_1508179227385012" className="grid scroll-mt-28 items-center gap-10 border-b border-border pb-16 last:border-0 last:pb-0 lg:grid-cols-2">
          <div className="lg:order-2">
            <video src="/media/washzilla_08_1508179227385012.mp4" poster="/media/washzilla_08_1508179227385012.jpg" controls playsInline preload="none" aria-label="Let's Get Foamy" className="mx-auto aspect-[9/16] max-h-[640px] w-full max-w-[360px] border-4 border-primary bg-ink object-contain shadow-block" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-accent px-3 py-1 font-display uppercase text-accent-foreground">Driveway Cleaning</span>
              <span className="font-display text-xl text-primary">
                0
                8
              </span>
            </div>
            <h2 className="mt-4 text-4xl md:text-5xl">Let's Get Foamy</h2>
            <p className="mt-6 border-l-4 border-primary pl-5 text-lg leading-relaxed text-muted-foreground">Washzilla doesn't just turn up and blast water. Before any rinsing starts, surfaces get a thick, clinging foam pre-treatment that breaks down stubborn dirt, lifts algae and organic growth, and covers the whole area for a deeper clean. Preparing and treating the surface properly means the results last much longer. This reel shows the driveway preparation in action for customers across Birmingham and the West Midlands.</p>
          </div>
        </article>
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
