import type { Post } from "./types";

const home = "https://www.homebuilding.co.uk/advice/how-to-clean-a-conservatory-roof";
const rs = "https://roofingsuperstore.co.uk/help-and-advice/project-guides/roof-sheet/how-to-clean-a-conservatory-roof";
const karch = "https://www.kaercher.com/sg/home-garden/know-how/cleaning-a-conservatory.html";
const check = "https://www.checkatrade.com/blog/how-to/clean-conservatory-roof";

export const post: Post = {
  slug: "how-to-clean-a-conservatory-roof",
  title: "How to clean a conservatory roof without causing leaks",
  metaTitle: "How to Clean a Conservatory Roof Safely | Washzilla",
  description: "How to clean a conservatory roof: soft brush and warm soapy water, why pressure washers are risky for seals, glass versus polycarbonate, and when to call a pro.",
  excerpt: "Soft brush, warm water, and a very polite relationship with the seals.",
  date: "2026-12-17",
  category: "Conservatories",
  hero: "blog/how-to-clean-a-conservatory-roof.svg",
  heroAlt: "Washzilla title card: how to clean a conservatory roof",
  heroIsPhoto: false,
  quick: "Use a soft brush on a pole with warm water and a little washing-up liquid, and keep any jet well away from seals and joints. Several UK guides, including [Homebuilding](" + home + "), warn that pressure washers can damage seals and let water in.",
  sections: [
    {
      id: "risk",
      h: "Why conservatory roofs need gentle treatment",
      blocks: [
        { t: "p", x: "A conservatory roof is mostly seals, joints and panels, and water getting in the wrong place makes a conservatory into a very expensive indoor pond." },
        { t: "p", x: "Homebuilding quotes a specialist saying a pressure washer is not normally advised, because it can [damage seals and coatings and let water into the structure](" + home + "). Kärcher, who make pressure washers, still advises [not using them on rubber seals](" + karch + ")." },
        { t: "p", x: "Opinions on low-pressure use differ. [Roofing Superstore](" + rs + ") says low pressure can work on glass or polycarbonate, provided you never aim the jet at the seals, joints or any gaps where water could get in." },
      ],
    },
    {
      id: "method",
      h: "How to clean it",
      blocks: [
        { t: "ol", items: ["Clear leaves and debris from the roof and gutters first.", "Wet the surface gently with a hose.", "Wash with a soft-bristle brush on an extension pole, using warm water and a little washing-up liquid, or a cleaner made for your roof material.", "Pay attention to the edges and bars, where green growth collects.", "Rinse with clean water and let it dry.", "Check inside for any new drips over the following days."] },
        { t: "p", x: "Polycarbonate scratches easily, so [Checkatrade suggests a mild detergent](" + check + ") and a soft touch. Homebuilding advises against bleach and abrasive cleaners, which can harm coatings and seals. Self-cleaning glass has its own rules, so check the glazing maker's instructions before you start." },
      ],
    },
    {
      id: "gutters",
      h: "Check the gutters, too",
      blocks: [
        { t: "p", x: "One cleaning company says blocked gutters are among the most common causes of conservatory leaks. That makes sense: if water cannot leave, it finds somewhere else to go, and it is rarely somewhere you suggested." },
        { t: "p", x: "We clear gutters from the ground, up to three storeys, so a conservatory roof clean and a gutter clear work well in one visit. See [gutter cleaning cost](/blog/gutter-cleaning-cost) for what that tends to cost." },
      ],
    },
    {
      id: "pro",
      h: "When to hire someone",
      blocks: [
        { t: "ul", items: ["The roof is high, awkward or fragile", "The panels are old, cracked or leaking already", "Green or black growth keeps returning", "You are not sure what the roof is made from", "You would rather keep both feet on the ground"] },
        { t: "p", x: "We clean conservatory, flat and garage roofs as well as pitched tiled roofs. Ask us about yours, and see [roof cleaning](/services/roof-cleaning) for how we work." },
      ],
    },
  ],
  faqs: [
    ["Can I pressure wash a conservatory roof?", "Most guides advise against it. It can damage seals and push water into the structure, so use a soft brush and warm water instead."],
    ["What is the best thing to clean a conservatory roof with?", "A soft brush on a pole, warm water and a little washing-up liquid, or a cleaner made for your roof material."],
    ["Can I use bleach on a conservatory roof?", "Homebuilding advises against bleach and highly abrasive cleaners because they can harm coatings and seals."],
    ["Why does my conservatory roof leak after cleaning?", "Water may have been forced past a seal. Blocked gutters are also a common cause of leaks, so check those too."],
    ["Do you clean conservatory roofs in Birmingham?", "Yes. Send photos for a fixed quote."],
  ],
  related: ["gutter-cleaning-cost", "how-to-clean-solar-panels", "how-to-remove-moss-from-a-roof"],
  service: { href: "/services/roof-cleaning", label: "roof cleaning" },
};
