import type { Post } from "./types";

const arm = "https://armstrongsupplies.co.uk/blogs/faqs/how-to-remove-oil-stains-from-block-paving";
const mjq = "https://www.myjobquote.co.uk/problems/how-can-i-remove-oil-from-a-driveway";
const mb = "https://www.mybuilder.com/cleaning-services/articles/driveway-cleaning-guide";
const gov = "https://www.gov.uk/guidance/pollution-prevention-for-businesses";
const marsh = "https://www.marshalls.co.uk/gardens-and-driveways/blog/how-to-remove-stains-from-block-paving";

export const post: Post = {
  slug: "how-to-clean-oil-stain-from-driveway",
  title: "How to clean an oil stain from a driveway",
  metaTitle: "How to Clean an Oil Stain From a Driveway | Washzilla",
  description: "How to clean an oil stain from a driveway: absorb fresh spills, degrease old stains, why a jet wash can make it worse, and where the dirty water should go.",
  excerpt: "Soak it up first, degrease second, and keep the jet wash in the shed until you have.",
  date: "2026-12-17",
  category: "Driveways and patios",
  hero: "front-driveway-detail.jpg",
  heroAlt: "Block paved driveway outside a brick house",
  heroIsPhoto: true,
  quick: "For a fresh spill, blot and cover it with an absorbent such as clay cat litter. For an older stain, use a degreaser suited to your surface and repeat if needed. Do not start with a jet wash: it can push the oil deeper into the paving.",
  sections: [
    {
      id: "fresh",
      h: "Fresh oil: act fast",
      blocks: [
        { t: "ol", items: ["Blot with rags or paper towels. Do not rub, or you spread it.", "Cover the spill with an absorbent. [MyJobQuote suggests](" + mjq + ") dry clay-based cat litter or sawdust.", "Leave it to soak up the oil, then sweep it up and dispose of it properly.", "Treat any remaining mark as an older stain (below)."] },
        { t: "p", x: "[Armstrong Supplies warns](" + arm + ") that jet washing a fresh oil stain can push the greasy oil deeper into block paving. Oil and pressure together are a bit like gossip: it only travels further." },
        { t: "p", x: "Speed matters because oil soaks in. No guide gives an exact time limit for when a stain stops counting as fresh, so treat it as a race and start now." },
      ],
    },
    {
      id: "old",
      h: "Older, set-in stains",
      blocks: [
        { t: "p", x: "When oil has soaked in for days or weeks, [MyBuilder describes it as bonded to the surface](" + mb + "), and recommends a commercial degreaser chosen for your surface for moderate to heavy stains." },
        { t: "table", head: ["Surface", "Common approach"], rows: [
          ["Block paving", "A degreaser, or a paste of biological washing powder left for 30 to 60 minutes, then scrubbed and rinsed"],
          ["Concrete", "A degreaser, or a poultice to draw the oil out"],
          ["Resin", "Check the installer's care guide first"],
        ], note: "Approaches reported by [MyBuilder](" + mb + ") and other UK guides. Test solvents on a small area first and follow the product label." },
        { t: "p", x: "Old stains may need several rounds. If it is deep or keeps reappearing, a professional clean may be needed, and on block paving individual blocks can be lifted and replaced if it stays severe. See [Marshalls' stain advice](" + marsh + ") for paving-specific guidance." },
        { t: "img", src: "washzilla-driveway-cleaning-on-site.webp", alt: "Driveway being cleaned on site", cap: "Cleaning a driveway on site." },
      ],
    },
    {
      id: "water",
      h: "Where does the dirty water go?",
      blocks: [
        { t: "p", x: "Do not let it run into the road gully. Government guidance says [only clean water should enter a surface water drain](" + gov + "), because those drains discharge to the environment. Oily, detergent-laden water does not qualify." },
        { t: "p", x: "Contain the water, soak up what you can with absorbent, and check your local water company about disposal. Professionals should have a plan for this, and it is worth asking whoever you hire." },
      ],
    },
    {
      id: "prevent",
      h: "Preventing the next one",
      blocks: [
        { t: "ul", items: ["Fix the leak. A tray under the car stops repeat offenders.", "Keep an absorbent in the garage.", "Clean spills the day they happen.", "Consider sealing after a deep clean, if your installer agrees."] },
        { t: "p", x: "We treat oil marks as part of [driveway cleaning](/services/driveway-cleaning). See [how to clean block paving](/blog/how-to-clean-block-paving) for the general method, or send us photos for a quote." },
      ],
    },
  ],
  faqs: [
    ["What is the best way to remove oil from a driveway?", "Absorb fresh oil with clay cat litter or sawdust, then use a degreaser for what remains."],
    ["Will a pressure washer remove oil stains?", "Not on its own, and on a fresh stain it can push the oil deeper into the paving."],
    ["Can I use washing powder on block paving?", "Some UK guides suggest a paste of biological washing powder left for 30 to 60 minutes, then scrubbed and rinsed. Test a small area first."],
    ["Why does the oil stain keep coming back?", "Oil that has soaked deep can resurface. Repeat treatment may be needed, or a professional clean."],
    ["Where should the wash water go?", "Not into surface water drains. Government guidance says only clean water should go in them."],
  ],
  related: ["how-to-clean-block-paving", "driveway-and-patio-cleaning-cost", "car-park-cleaning"],
  service: { href: "/services/driveway-cleaning", label: "driveway cleaning" },
};
