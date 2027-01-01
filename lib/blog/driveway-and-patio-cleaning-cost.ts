import type { Post } from "./types";

const less = "https://less.co.uk/home-improvements/driveways/cleaning-cost";
const check = "https://www.checkatrade.com/blog/cost-guides/patio-cleaning-cost/";
const best = "https://www.bestbuilders.co.uk/costs/driveway-cleaning-cost-uk";

export const post: Post = {
  slug: "driveway-and-patio-cleaning-cost",
  title: "Driveway and patio cleaning cost: what is a fair price?",
  metaTitle: "Driveway & Patio Cleaning Cost UK 2026 | Washzilla",
  description: "Driveway and patio cleaning cost in 2026: typical UK prices per m2, what sealing and re-sanding add, and how to get a fair fixed quote in Birmingham.",
  excerpt: "Per-metre prices, typical totals, and what re-sanding and sealing add to a driveway or patio clean.",
  date: "2026-12-17",
  category: "Driveways and patios",
  hero: "washzilla-driveway-cleaning-in-progress.webp",
  heroAlt: "Driveway being cleaned on site",
  heroIsPhoto: true,
  quick: "UK guides put driveway and patio cleaning at roughly £3 to £6 per m², so a typical 40 to 60 m² drive often lands between £120 and £300. Re-sanding and sealing cost extra. Prices vary by surface, dirt and area, so a fixed quote from photos beats an average.",
  sections: [
    {
      id: "prices",
      h: "Typical prices per m²",
      blocks: [
        { t: "table", head: ["Job", "Typical UK guide price"], rows: [
          ["Driveway wash", "£3 to £6 per m²"],
          ["Patio clean", "About £3 per m²"],
          ["Block paving clean", "About £3.50 per m²"],
          ["Re-sand block paving", "£5 to £10 per m²"],
          ["Seal a driveway", "£3 to £8 per m²"],
          ["Patio clean and seal", "About £6.50 per m²"],
        ], note: "Sources: [Bestbuilders](" + best + ") for driveway wash, re-sand and seal; [Checkatrade](" + check + ") for patio, block paving and patio sealing. Guide figures, not quotes." },
        { t: "p", x: "[Less.co.uk](" + less + ") checked the prices that 23 UK firms publish and found an average of about £3 per m², which works out near £150 for a two-car driveway of around 50 m²." },
        { t: "p", x: "Guides disagree, as guides do. Some older pages quote far higher per-metre figures, so check the date before you panic or celebrate." },
      ],
    },
    {
      id: "factors",
      h: "What pushes the price up?",
      blocks: [
        { t: "ul", items: ["**Size:** bigger area, more hours.", "**Dirt level:** years of black algae take longer than a spring refresh.", "**Surface:** block paving needs joint work, natural stone needs gentler handling, resin needs low pressure.", "**Weeds in the joints:** removal and re-sanding are separate jobs.", "**Stains:** oil and rust often need targeted treatment.", "**Access:** water supply, parked cars and steep sites."] },
        { t: "p", x: "Minimums also apply. Some firms charge a flat minimum, and ours is £150 for a job. That is why a tiny patio on its own can cost more per metre than a big drive." },
      ],
    },
    {
      id: "addons",
      h: "Is re-sanding or sealing worth adding?",
      blocks: [
        { t: "p", x: "On block paving, cleaning out the old joint sand and replacing it keeps the blocks locked together and slows weeds. We cover the detail in [how to re-sand block paving](/blog/how-to-resand-block-paving)." },
        { t: "p", x: "Sealing is more of a judgement call. It can deepen colour and slow staining, but it adds cost and needs a clean, dry surface. Ask your installer first, because some warranties have views on sealers." },
        { t: "p", x: "If your patio is natural stone, read [how to clean patio slabs](/blog/how-to-clean-patio-slabs) before anyone points a jet at it." },
        { t: "img", src: "washzilla-freshly-cleaned-block-paving-driveway.webp", alt: "Freshly cleaned block paving driveway", cap: "Block paving after a clean. The weeds have left without a forwarding address." },
      ],
    },
    {
      id: "quote",
      h: "How to get a fair quote",
      blocks: [
        { t: "ol", items: ["Send photos of the whole area, plus any stains or weedy joints.", "Say what surface it is, if you know: block paving, concrete, sandstone, porcelain, resin.", "Ask what is included: weeds, biocide, re-sanding, sealing.", "Ask for a fixed price, not an hourly guess.", "Check you pay on completion, not before."] },
        { t: "p", x: "We quote driveways and patios from photos, usually within 24 hours, with no deposit. See [driveway cleaning](/services/driveway-cleaning) and [patio cleaning](/services/patio-cleaning)." },
      ],
    },
  ],
  faqs: [
    ["How much does driveway cleaning cost?", "UK guides suggest about £3 to £6 per m², with a typical 40 to 60 m² drive around £120 to £300. Re-sanding and sealing are extra."],
    ["How much does patio cleaning cost?", "Checkatrade's 2026 guide puts the average at about £3 per m², and about £6.50 per m² if sealing is included."],
    ["Is it cheaper to hire a pressure washer?", "Hiring costs less up front, but risks washed-out joint sand and marked paving if used badly. Wash water also has to be managed, which we cover in the [driveway oil stain guide](/blog/how-to-clean-oil-stain-from-driveway)."],
    ["Do you charge a minimum?", "Yes, our minimum job is £150."],
    ["Do I pay a deposit?", "No. You pay when the work is done."],
  ],
  related: ["how-to-clean-block-paving", "how-to-resand-block-paving", "how-to-clean-patio-slabs"],
  service: { href: "/services/driveway-cleaning", label: "driveway cleaning" },
};
