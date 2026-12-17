import type { Post } from "./types";

const screw = "https://www.screwfix.com/guides/building/how-to-clean-upvc-window-frames";
const pure = "https://puresealservices.co.uk/think-twice-before-pressure-washing-your-soffits-and-fascia/";
const pc = "https://plasticcentre.co.uk/blogs/news/how-to-clean-fascia-and-soffits";
const hse = "https://www.hse.gov.uk/work-at-height/introduction.htm";

export const post: Post = {
  slug: "how-to-clean-fascias-and-soffits",
  title: "How to clean fascias and soffits (without cracking them)",
  metaTitle: "How to Clean Fascias and Soffits: uPVC Guide | Washzilla",
  description: "How to clean uPVC fascias and soffits: the right cleaner, soft tools, why high pressure is risky, safe access, and when roofline cleaning is worth hiring out.",
  excerpt: "White uPVC goes grey and green. Here is how to get it back without damage.",
  date: "2026-12-17",
  category: "Gutters and roofline",
  hero: "washzilla-clean-porch-roof-and-gutter-line.webp",
  heroAlt: "Clean porch roof and gutter line above a window",
  heroIsPhoto: true,
  quick: "Use a cleaner made for uPVC, a soft cloth or brush and clean water, and avoid abrasive or wax-based products. Keep pressure low, because a pressure-washing guide warns it can crack uPVC or push water behind the panels. Work from a safe position.",
  sections: [
    {
      id: "why",
      h: "Why fascias and soffits go grey",
      blocks: [
        { t: "p", x: "Your roofline sits under the gutters, in the drip zone, collecting rain-splash, spores and dust. White uPVC does not rot, but it does look tired. [One guide](" + pc + ") suggests cleaning roughly every 12 to 18 months in damp climates, sooner near trees." },
        { t: "p", x: "Black streaks below the gutter line usually mean the gutter is leaking or overflowing, so fix that first or the stains will be back by Easter." },
        { t: "img", src: "washzilla-clean-roof-with-guttering-along-the-eaves.webp", alt: "Roofline and guttering along the eaves after cleaning", cap: "A clean roofline: the bit your neighbours notice before they notice anything else." },
      ],
    },
    {
      id: "method",
      h: "How to clean uPVC fascias and soffits",
      blocks: [
        { t: "ol", items: ["Brush off dust and cobwebs, especially in soffit vents.", "Wipe with warm water and a mild cleaner made for uPVC, following the label.", "Use a soft cloth or non-scratch pad. [Screwfix advises avoiding abrasive or wax-based products](" + screw + "), which can leave residue and damage the surface.", "Never mix cleaners.", "Rinse with clean water, taking care not to flood soffit vents.", "Dry with a cloth for a streak-free finish."] },
        { t: "p", x: "Heavily oxidised uPVC may need a dedicated restorer to bring the white back, and some staining will not shift with a wipe." },
      ],
    },
    {
      id: "pressure",
      h: "Is pressure washing a good idea?",
      blocks: [
        { t: "p", x: "Not at full tilt. A pressure-washing company's guide says excess pressure can [crack uPVC or push water behind the panels](" + pure + "), and suggests a low setting. It also matters that soffits are above you, so the spray goes upward into places that are supposed to stay dry." },
        { t: "p", x: "The roofline is basically a row of small gaps in a hurry to let water in. Treat it with manners." },
      ],
    },
    {
      id: "access",
      h: "Access is the real challenge",
      blocks: [
        { t: "p", x: "The HSE advises doing [as much work as possible from the ground](" + hse + "), and notes that ladder work should be only light and short-duration. A reach-and-wash pole from the ground is far safer than a ladder." },
        { t: "p", x: "If the roofline is high or hard to get at, hire out. We clean fascias and soffits as part of our roof and gutter work, and gutters up to three storeys from the ground. See [gutter cleaning cost](/blog/gutter-cleaning-cost) and [how to remove moss from a roof](/blog/how-to-remove-moss-from-a-roof) for the rest of the exterior, or [gutter cleaning](/services/gutter-cleaning) for how we work." },
      ],
    },
  ],
  faqs: [
    ["What is the best way to clean fascias and soffits?", "A uPVC-specific cleaner, a soft cloth or brush and clean water, working gently and avoiding abrasive or wax-based products."],
    ["Can I pressure wash soffits?", "Use low pressure only. High pressure can crack uPVC and push water behind panels or into soffit vents."],
    ["How often should fascias and soffits be cleaned?", "One guide suggests every 12 to 18 months in damp areas, and sooner near trees."],
    ["Why are my fascias black under the gutter?", "Often a leaking or overflowing gutter. Fix the gutter, then clean."],
    ["Do you clean fascias and soffits in Birmingham?", "Yes, ask when booking a roof or gutter clean."],
  ],
  related: ["gutter-cleaning-cost", "how-to-remove-moss-from-a-roof", "render-cleaning-guide"],
  service: { href: "/services/gutter-cleaning", label: "gutter cleaning" },
};
