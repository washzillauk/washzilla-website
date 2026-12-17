import type { Post } from "./types";

const lond = "https://www.londonstone.co.uk/blog/how-to-jet-wash-a-patio/";
const dbw = "https://www.designingbuildings.co.uk/wiki/How_to_clean_sand_stone_slabs_in_garden";
const check = "https://www.checkatrade.com/blog/how-to/clean-paving-slabs";
const husq = "https://www.husqvarna.com/ie/learn-and-discover/cleaning-patio-slabs/";

export const post: Post = {
  slug: "how-to-clean-patio-slabs",
  title: "How to clean patio slabs: sandstone, porcelain and concrete",
  metaTitle: "How to Clean Patio Slabs: Safe Methods by Type | Washzilla",
  description: "How to clean patio slabs safely: what works on sandstone, porcelain and concrete, pressure washer settings, what to avoid, and when to call a pro.",
  excerpt: "Different slabs need different handling. What is safe on porcelain can ruin sandstone.",
  date: "2026-12-17",
  category: "Driveways and patios",
  hero: "washzilla-patio-with-weeds-and-surface-growth.webp",
  heroAlt: "Patio with weeds and surface growth before cleaning",
  heroIsPhoto: true,
  quick: "Identify your slab first. Sandstone needs gentle handling and no strong acids, porcelain is more forgiving but should not get bleach mixes, and any pressure washer should be used with a fan nozzle at moderate pressure. Test a small patch before you do the lot.",
  sections: [
    {
      id: "type",
      h: "What are your slabs made of?",
      blocks: [
        { t: "table", head: ["Slab", "Safe starting point", "Avoid"], rows: [
          ["Sandstone", "Clean water, then a cleaner made for natural stone if needed", "Strong acids, harsh jetting"],
          ["Porcelain", "Often a jet wash is enough, per London Stone", "Bleach-based mixes"],
          ["Concrete", "Moderate pressure with a fan nozzle", "Holding the jet close to one spot"],
        ], note: "Sources: [Designing Buildings on sandstone](" + dbw + "), [London Stone](" + lond + ") and [Checkatrade on paving slabs](" + check + ")." },
        { t: "p", x: "Designing Buildings notes that sandstone can usually be washed with clean water, and warns that [strongly acidic products can damage it](" + dbw + "), including some brick and patio cleaners. London Stone says softer sandstones are particularly vulnerable to jet-wash damage." },
        { t: "p", x: "Checkatrade says a water and bleach mix suits natural paving only, and should [never be used on porcelain or other man-made materials](" + check + "). Reading the label is boring, which is exactly why people skip it and then ring us." },
      ],
    },
    {
      id: "steps",
      h: "How to clean a patio",
      blocks: [
        { t: "ol", items: ["Sweep and remove loose debris and weeds.", "Test your method on a small, hidden patch and check the result when dry.", "Apply a cleaner suited to your slab, if needed, and leave it to work.", "Wash with a fan nozzle at moderate pressure, ideally with a surface cleaner attachment.", "Rinse thoroughly, check the joints, and top up jointing material where it has washed out.", "Let it dry fully before sealing or using it again."] },
        { t: "p", x: "London Stone suggests holding the wand about 50 cm away at roughly 45 degrees and working diagonally, and warns that excessive pressure can etch natural stone and wash out the joints. Husqvarna says a rotating [surface cleaner attachment is the safer choice](" + husq + ") if you want a bare-lance alternative." },
        { t: "p", x: "Test patches feel like a delay. They are actually the cheapest insurance policy on the market." },
        { t: "img", src: "sandstone-patio-finish.jpg", alt: "Sandstone patio after cleaning", cap: "A sandstone patio after cleaning." },
      ],
    },
    {
      id: "pro",
      h: "When to call a professional",
      blocks: [
        { t: "ul", items: ["The slabs are soft sandstone or you are not sure what they are", "Heavy black algae that comes straight back", "The patio sits next to windows, planting or a pond", "You want sealing or re-pointing as well", "You simply have better things to do on a Saturday"] },
        { t: "p", x: "We clean patios as part of [patio cleaning](/services/patio-cleaning), quoted from photos. For prices see [driveway and patio cleaning cost](/blog/driveway-and-patio-cleaning-cost), and for the joints, [how to re-sand block paving](/blog/how-to-resand-block-paving)." },
      ],
    },
  ],
  faqs: [
    ["What is the best way to clean patio slabs?", "Match the method to the slab. Use a suitable cleaner, a fan nozzle at moderate pressure, and test a small area first."],
    ["Can I pressure wash a sandstone patio?", "With great care. Softer sandstone is vulnerable to jet-wash damage, so use lower pressure, keep the wand moving and avoid strong acids."],
    ["Can I use bleach on porcelain paving?", "Checkatrade advises against bleach mixes on porcelain and other man-made materials."],
    ["Does jet washing remove the jointing sand?", "It can. Check the joints afterwards and top up where sand has washed out."],
    ["How much does patio cleaning cost?", "Checkatrade's 2026 guide puts the average at about £3 per m². See [our cost guide](/blog/driveway-and-patio-cleaning-cost)."],
  ],
  related: ["driveway-and-patio-cleaning-cost", "how-to-resand-block-paving", "how-to-clean-wooden-decking"],
  service: { href: "/services/patio-cleaning", label: "patio cleaning" },
};
