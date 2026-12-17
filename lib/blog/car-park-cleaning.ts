import type { Post } from "./types";

const gov = "https://www.gov.uk/guidance/pollution-prevention-for-businesses";
const best = "https://www.bestbuilders.co.uk/costs/driveway-cleaning-cost-uk";

export const post: Post = {
  slug: "car-park-cleaning",
  title: "Car park cleaning: what it involves and what it costs",
  metaTitle: "Car Park Cleaning: Methods, Drainage & Cost | Washzilla",
  description: "Car park cleaning for businesses: what the job involves, oil and gum stains, why drainage rules matter, how cleaners price it, and what to ask before booking.",
  excerpt: "Oil, gum, algae and drains: how a proper car park clean works and what drives the quote.",
  date: "2026-12-17",
  category: "Commercial",
  hero: "blog/car-park-cleaning.svg",
  heroAlt: "Washzilla title card: car park cleaning",
  heroIsPhoto: false,
  quick: "A car park clean removes algae, oil, grime and gum, and the wash water has to be controlled so it does not reach surface water drains. Prices are usually per m² and depend on area, soiling and access. We did not find a reliable published commercial rate, so expect a site-specific quote.",
  sections: [
    {
      id: "why",
      h: "Why clean a car park?",
      blocks: [
        { t: "ul", items: ["**First impressions.** The car park is the first thing customers meet, and stained tarmac says something you did not intend.", "**Safety.** Algae and grease make surfaces slippery when wet.", "**Surface care.** Build-up hides cracks and speeds deterioration.", "**Contracts.** Regular cleans are cheaper than rescue jobs."] },
        { t: "p", x: "No one ever chose a shop because the car park was lovely. They just notice, loudly, when it is not." },
      ],
    },
    {
      id: "method",
      h: "How it is done",
      blocks: [
        { t: "ol", items: ["**Survey.** Measure the area, note drains, bays, kerbs, signage and where the water will go.", "**Sweep and clear.** Litter, debris and loose material first.", "**Pre-treat.** Degreaser on oil spots and biocide on algae-covered areas.", "**Wash.** A surface cleaner gives an even finish over big areas.", "**Manage the water.** Drains protected, runoff controlled.", "**Final check.** Before and after photos."] },
        { t: "p", x: "Gum removal and oil treatment are usually separate tasks, because they need targeted treatment and time." },
        { t: "img", src: "washzilla-driveway-cleaning-on-site.webp", alt: "Driveway being cleaned on site with a surface cleaner", cap: "Surface cleaning a driveway. The same method scales up to larger car parks." },
      ],
    },
    {
      id: "water",
      h: "The drainage question",
      blocks: [
        { t: "p", x: "This is where cheap quotes can become expensive. Government guidance says surface water drains discharge directly to the environment, so [only clean water should enter them](" + gov + "). Contaminated water from a site should go to the foul drain, be recycled, or be removed by a registered waste carrier." },
        { t: "p", x: "For a car park, that means oil, detergent and slurry need a plan. Ask any contractor how they will handle it, in writing. If the answer is “it just runs off”, find another contractor." },
      ],
    },
    {
      id: "cost",
      h: "How is car park cleaning priced?",
      blocks: [
        { t: "p", x: "Usually by area, then adjusted for how dirty it is and how hard it is to access. Residential driveway guides are about [£3 to £6 per m²](" + best + "), and commercial sites are quoted individually, so use that as a sanity check only." },
        { t: "ul", items: ["Area in m²", "How heavily stained: algae, oil, gum", "Number and layout of bays and obstacles", "Working hours, since many sites need out-of-hours cleaning", "Drainage and waste handling"] },
        { t: "p", x: "We quote commercial car parks from photos or a site visit. See [commercial exterior cleaning](/services/commercial-exterior-cleaning). If you manage several sites, ask about a repeat schedule, and read [commercial gutter cleaning](/blog/commercial-gutter-cleaning) too." },
      ],
    },
  ],
  faqs: [
    ["How much does car park cleaning cost?", "There is no standard published rate. It is priced by area, soiling, access and drainage needs, so get a site-specific quote."],
    ["How often should a car park be cleaned?", "It depends on use, trees and staining. Many sites do it annually or on a contract schedule."],
    ["Can you remove oil stains from a car park?", "Often, with degreasing treatment. Old, deep stains may fade rather than disappear."],
    ["Where does the wash water go?", "It should not enter surface water drains. Guidance says only clean water should, so runoff must be controlled."],
    ["Do you clean car parks in the West Midlands?", "Yes. Send the site location and photos."],
  ],
  related: ["commercial-gutter-cleaning", "commercial-roof-cleaning-cost", "how-to-clean-oil-stain-from-driveway"],
  service: { href: "/services/commercial-exterior-cleaning", label: "commercial exterior cleaning" },
};
