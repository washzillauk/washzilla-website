import type { Post } from "./types";

const hpm = "https://hpmiom.simdif.com/care_and_maintenance.html";
const smart = "https://www.smartseal.co.uk/patio/premium-resin-bound-cleaner.htm";
const pure = "https://puresealservices.co.uk/the-complete-guide-to-driveway-cleaning-maintenance-in-the-uk/";

export const post: Post = {
  slug: "how-to-clean-a-resin-driveway",
  title: "How to clean a resin driveway without damaging it",
  metaTitle: "How to Clean a Resin Driveway Safely at Home | Washzilla",
  description: "How to clean a resin driveway: low pressure and a fan nozzle, resin-safe cleaners for algae and moss, what to avoid, and checking your installer's guidance.",
  excerpt: "Resin looks smart and needs a light touch. Fan nozzle, distance and a cleaner made for it.",
  date: "2026-12-17",
  category: "Driveways and patios",
  hero: "resin-driveway-finish.jpg",
  heroAlt: "Resin driveway outside a white house during cleaning",
  heroIsPhoto: true,
  quick: "Brush or hose first, treat algae and moss with a resin-safe cleaner, and wash on a fan setting at low pressure, keeping the nozzle well back. Resin suppliers give specific limits, so check your installer's care sheet before using a pressure washer.",
  sections: [
    {
      id: "limits",
      h: "What do resin suppliers say about pressure?",
      blocks: [
        { t: "p", x: "Advice is consistent: gentle, and read your installer's care sheet before anything else." },
        { t: "p", x: "A resin bound gravel installer, HPM, gives specific figures: a fan setting at a [maximum of 150 bar (about 2,200 psi), with the nozzle at least 200 mm from the surface](" + hpm + "), and no concentrated jet on the resin." },
        { t: "p", x: "These come from one installer's care guide, not a universal standard. Your installer's own care sheet beats any blog, including this one." },
      ],
    },
    {
      id: "method",
      h: "A safe cleaning routine",
      blocks: [
        { t: "ol", items: ["Sweep or blow off leaves and debris regularly.", "Check your installer's care guide for limits and approved cleaners.", "Apply a cleaner made for resin to algae, moss and green film. [Smartseal](" + smart + ") sells one aimed at this.", "Wash on a fan setting at low pressure, keeping the nozzle back and moving.", "Rinse thoroughly and let the surface dry.", "Deal with oil spills quickly, using the guidance in our [oil stain post](/blog/how-to-clean-oil-stain-from-driveway)."] },
        { t: "p", x: "Resin is not a surface that enjoys heroics. A jet at close range is how you get a driveway with an unplanned texture." },
        { t: "img", src: "washzilla-clean-driveway-outside-a-brick-home.webp", alt: "Clean driveway outside a brick home", cap: "A freshly cleaned driveway outside a brick home." },
      ],
    },
    {
      id: "warranty",
      h: "Mind the warranty",
      blocks: [
        { t: "p", x: "One contractor guide warns that using incorrect products can invalidate warranties on some driveway materials, particularly [resin-bound systems](" + pure + "). Check the terms before using harsh chemicals or a stronger washer." },
        { t: "p", x: "Ask your installer what they approve. If they say nothing at all, that is also an answer: write down what you use." },
      ],
    },
    {
      id: "pro",
      h: "When to hire a professional",
      blocks: [
        { t: "ul", items: ["Widespread algae or moss", "Stains that will not shift", "A large or complex area", "You are unsure of the system or the warranty"] },
        { t: "p", x: "We clean resin driveways with care and low pressure. Send photos and the installer's name if you have it. See [driveway cleaning](/services/driveway-cleaning), and for prices read [driveway and patio cleaning cost](/blog/driveway-and-patio-cleaning-cost)." },
      ],
    },
  ],
  faqs: [
    ["Can you pressure wash a resin driveway?", "Yes, with limits. One installer's care guide suggests a fan setting at moderate pressure, with the nozzle well back and no concentrated jet. Check yours."],
    ["What removes algae from resin?", "A cleaner made for resin, plus gentle washing. Check your installer's guidance first."],
    ["How often should a resin driveway be cleaned?", "Regular sweeping and washing is the main maintenance. Treat algae when it appears."],
    ["Will cleaning void my resin driveway warranty?", "It can if you use unapproved products or excess pressure. Check your installer's terms."],
    ["Do you clean resin driveways in the West Midlands?", "Yes. Send photos for a quote."],
  ],
  related: ["driveway-and-patio-cleaning-cost", "how-to-clean-oil-stain-from-driveway", "how-to-clean-block-paving"],
  service: { href: "/services/driveway-cleaning", label: "driveway cleaning" },
};
