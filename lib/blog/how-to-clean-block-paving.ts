import type { Post } from "./types";

const gov = "https://www.gov.uk/guidance/pollution-prevention-for-businesses";
const lond = "https://www.londonstone.co.uk/blog/how-to-jet-wash-a-patio/";
const pure = "https://puresealservices.co.uk/how-to-clean-block-paving-and-re-sand-it/";

export const post: Post = {
  slug: "how-to-clean-block-paving",
  title: "How to clean block paving without wrecking it",
  metaTitle: "How to Clean Block Paving: Safe Step-by-Step | Washzilla",
  description: "How to clean block paving: sweep, treat algae and weeds, wash at the right pressure, re-sand the joints, and what to avoid. Advice from a Birmingham cleaner.",
  excerpt: "Sweep, treat, wash, re-sand. The order matters, and so does keeping the jet away from your joints.",
  date: "2026-12-17",
  category: "Driveways and patios",
  hero: "washzilla-freshly-cleaned-block-paving-driveway.webp",
  heroAlt: "Freshly cleaned block paving driveway",
  heroIsPhoto: true,
  quick: "Clear loose debris, treat algae and weeds, wash with a fan nozzle at moderate pressure, let the paving dry, then top up the joint sand. High pressure aimed at the joints blows the sand out, and that is how weeds get their next tenancy.",
  sections: [
    {
      id: "why",
      h: "Why block paving gets dirty",
      blocks: [
        { t: "p", x: "Block paving is laid with sand in the joints. Over time that sand washes out, soil and spores move in, and weeds and algae follow. One UK cleaning guide notes that once jointing sand breaks down, [weeds take hold more easily and the surface loses stability](" + pure + ")." },
        { t: "p", x: "So the dirt is not just on the surface. It is in the joints, which is where most DIY cleans go wrong." },
        { t: "img", src: "washzilla-block-paving-with-weeds-in-the-joints.webp", alt: "Block paving with weeds growing in the joints", cap: "Before: weeds in the joints, which no amount of surface scrubbing will fix." },
      ],
    },
    {
      id: "steps",
      h: "Step by step",
      blocks: [
        { t: "ol", items: [
          "**Clear and sweep.** Remove leaves, loose sand and debris, and pull out larger weeds.",
          "**Treat algae and weed roots.** A suitable treatment softens what a jet alone would only move around.",
          "**Wash at moderate pressure.** Use a fan nozzle, keep the wand moving, and work across the blocks in even passes. A surface cleaner attachment gives a more even finish than a bare lance.",
          "**Rinse and let it dry fully.** Sand will not settle into damp joints.",
          "**Re-sand the joints.** Brush sand in until the joints are full, then sweep off the surplus. See [how to re-sand block paving](/blog/how-to-resand-block-paving).",
        ] },
        { t: "p", x: "A patio guide from London Stone suggests a medium setting with the wand [about 50 cm away](" + lond + ") and warns that excessive pressure can wash out jointing sand. That is written for patios, but the same logic applies to block paving." },
        { t: "p", x: "Stripes are the enemy. If your driveway ends up looking like a zebra crossing, the wand moved too slowly, which is the pressure washing equivalent of an apology." },
      ],
    },
    {
      id: "water",
      h: "Where does the wash water go?",
      blocks: [
        { t: "p", x: "This one catches people out. The government's pollution prevention guidance says [only clean water should enter a surface water drain](" + gov + "), because those drains discharge to the environment. Dirty wash water, especially with detergent or oil, should not go down them." },
        { t: "p", x: "In practice, that means controlling where the water runs, and being careful with chemicals near drains. A professional should have a plan for it. Ask." },
      ],
    },
    {
      id: "mistakes",
      h: "Common mistakes",
      blocks: [
        { t: "ul", items: ["Blasting the joints out and not replacing the sand", "Using one pressure for everything", "Re-sanding while the blocks are still damp", "Treating a stain by pressure alone (see [oil stains](/blog/how-to-clean-oil-stain-from-driveway))", "Skipping the weed treatment, so the weeds are back by the weekend"] },
        { t: "p", x: "If you would rather hand it over, we do block paving as part of [driveway cleaning](/services/driveway-cleaning), with weeds, biocide and re-sanding quoted from photos. For prices see [driveway and patio cleaning cost](/blog/driveway-and-patio-cleaning-cost)." },
      ],
    },
  ],
  faqs: [
    ["What is the best way to clean block paving?", "Sweep, treat algae and weeds, wash with a fan nozzle at moderate pressure, let it dry, then replace the joint sand."],
    ["Can I use a pressure washer on block paving?", "Yes, with care. Too much pressure aimed at the joints washes the sand out, so use a fan nozzle and keep the wand moving."],
    ["Do I need to re-sand after cleaning?", "Usually, yes. Cleaning removes the old sand and weeds, and fresh sand keeps the blocks locked and slows regrowth."],
    ["How often should block paving be cleaned?", "When algae, weeds or dark patches build up. It depends on shade, trees and how much the area is used."],
    ["Where should the wash water go?", "Not into surface water drains. Government guidance says only clean water should enter them."],
  ],
  related: ["how-to-resand-block-paving", "driveway-and-patio-cleaning-cost", "how-to-clean-oil-stain-from-driveway"],
  service: { href: "/services/driveway-cleaning", label: "driveway cleaning" },
};
