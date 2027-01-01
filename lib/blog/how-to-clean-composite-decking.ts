import type { Post } from "./types";

const trex = "https://www.trex.com/care";
const tt = "https://timbertech.com/resources/care-cleaning/";

export const post: Post = {
  slug: "how-to-clean-composite-decking",
  title: "How to clean composite decking (and keep your warranty)",
  metaTitle: "How to Clean Composite Decking Safely and Well | Washzilla",
  description: "How to clean composite decking: soft brush and warm soapy water, pressure washer limits from manufacturers, what to avoid, and checking your warranty.",
  excerpt: "Composite looks tough, but the manufacturer's small print decides what you can do to it.",
  date: "2026-12-17",
  category: "Decking",
  hero: "blog/how-to-clean-composite-decking.svg",
  heroAlt: "Washzilla title card: how to clean composite decking",
  heroIsPhoto: false,
  quick: "Start with a hose, warm soapy water and a soft brush, working along the boards. Pressure washers are where warranties bite: manufacturers differ, so read your product's care guide before using one and keep to a fan nozzle at low pressure.",
  sections: [
    {
      id: "warranty",
      h: "Read the warranty before you touch it",
      blocks: [
        { t: "p", x: "Composite decking is not all the same, and the manufacturers do not agree. Trex's care guide says that for early-generation products a pressure washer [could damage the surface and void the warranty](" + trex + ") for any condition caused by it, and recommends a hose, warm soapy water and a soft brush." },
        { t: "p", x: "For its newer lines, Trex allows a washer under a stated pressure with a fan nozzle and a minimum distance. TimberTech's cleaning guide goes lower: a fan tip, a [maximum of 1,500 psi](" + tt + "), and only for rinsing." },
        { t: "p", x: "Both are US manufacturers, so check the UK terms for your product and supplier. The safe conclusion is the boring one: find your care guide before the jet comes out." },
      ],
    },
    {
      id: "method",
      h: "A safe way to clean composite decking",
      blocks: [
        { t: "ol", items: ["Sweep off leaves and debris, and clear the gaps between boards.", "Wet the deck with a hose.", "Scrub along the boards with warm soapy water and a soft brush.", "Rinse thoroughly so no detergent is left to attract grime or leave slippery patches.", "If you use a washer at all, keep to the manufacturer's limits, with a fan nozzle and a safe distance.", "Let it dry and check for any remaining green patches."] },
        { t: "p", x: "Work in the direction of the boards. Scrubbing across them is how you create a pattern that looks suspiciously like a regret." },
      ],
    },
    {
      id: "avoid",
      h: "What to avoid",
      blocks: [
        { t: "ul", items: ["Pressure beyond the manufacturer's limit", "A zero-degree or narrow jet held close to the boards", "Stiff wire brushes or abrasive pads", "Harsh solvents that are not approved for your product", "Leaving the deck wet and shaded for months, which keeps algae happy"] },
        { t: "p", x: "Shaded decks grow green film quickly, and that makes boards slippery. Regular light cleans beat one heroic rescue." },
      ],
    },
    {
      id: "pro",
      h: "When to get help",
      blocks: [
        { t: "p", x: "If the deck is large, heavily stained, or you are unsure what it is made from, a professional soft clean is safer than guessing. We clean decking as part of our exterior work, so send photos for a quote and tell us the brand if you know it." },
        { t: "p", x: "Got timber rather than composite? Read [how to clean wooden decking](/blog/how-to-clean-wooden-decking). Cleaning the patio next to it? See [how to clean patio slabs](/blog/how-to-clean-patio-slabs)." },
      ],
    },
  ],
  faqs: [
    ["Can you pressure wash composite decking?", "It depends on the manufacturer. Some forbid it for older products and allow low pressure with a fan nozzle on newer ones. Check your warranty."],
    ["What is the best cleaner for composite decking?", "Warm soapy water and a soft brush is the manufacturer-recommended starting point."],
    ["Why is my composite decking green?", "Algae grows on shaded, damp boards. Regular cleaning and good drainage help."],
    ["Will cleaning void my decking warranty?", "It can if you use methods the manufacturer prohibits, such as excess pressure. Read the care guide first."],
    ["Do you clean decking in Birmingham?", "Yes. Send photos for a quote."],
  ],
  related: ["how-to-clean-wooden-decking", "how-to-clean-patio-slabs", "driveway-and-patio-cleaning-cost"],
  service: { href: "/services/patio-cleaning", label: "patio cleaning" },
};
