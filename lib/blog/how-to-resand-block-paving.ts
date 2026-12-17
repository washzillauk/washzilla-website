import type { Post } from "./types";

const heid = "https://www.heidelbergmaterials.co.uk/system/files/2025-11/user%20guide%20kiln%20dried%20sand.pdf";
const home = "https://www.homebuilding.co.uk/outdoors/driveways/polymeric-sand";
const pave = "https://www.pavingexpert.com/pointing";
const sika = "https://gbr.sika.com/en/distribution/knowledge-and-resources/knowledge-centre/blogs/Sika-Setting-Sand--The-Ultimate-Solution-for-Block-Paving-Joints.html";
const pure = "https://puresealservices.co.uk/how-to-clean-block-paving-and-re-sand-it/";

export const post: Post = {
  slug: "how-to-resand-block-paving",
  title: "How to re-sand block paving (and which sand to use)",
  metaTitle: "How to Re-Sand Block Paving: Kiln-Dried or Polymeric? | Washzilla",
  description: "How to re-sand block paving after cleaning: when to do it, kiln-dried sand versus polymeric sand, and common mistakes. Advice from Birmingham cleaners.",
  excerpt: "Why the sand matters, kiln-dried versus polymeric, and how to get the joints properly full.",
  date: "2026-12-17",
  category: "Driveways and patios",
  hero: "washzilla-block-paving-with-weeds-in-the-joints.webp",
  heroAlt: "Block paving with weeds growing in the joints",
  heroIsPhoto: true,
  quick: "After a clean, let the paving dry fully, then sweep sand into the joints until they are full and brush off the surplus. Kiln-dried sand is the usual domestic choice; polymeric sand costs more and sets harder. Check your installer's advice if the paving is under warranty.",
  sections: [
    {
      id: "why",
      h: "Why re-sand block paving?",
      blocks: [
        { t: "p", x: "Jointing sand holds block paving together and keeps weeds out. One UK guide says that once it breaks down, [weeds find it easier to take hold and the surface becomes less stable](" + pure + ")." },
        { t: "p", x: "Cleaning removes a lot of that old sand, which is why re-sanding is usually the last step of a proper clean. Skip it and you have a very tidy driveway with open joints and a weed waiting list." },
        { t: "img", src: "washzilla-block-paving-driveway-before-cleaning.webp", alt: "Block paving driveway before cleaning", cap: "Before: the joints are doing their best impression of a flower bed." },
      ],
    },
    {
      id: "sand",
      h: "Kiln-dried sand or polymeric sand?",
      blocks: [
        { t: "table", head: ["", "Kiln-dried sand", "Polymeric sand"], rows: [
          ["What it is", "Dried sand brushed into joints", "Fine sand with polymer binder that hardens when wet"],
          ["Cost", "Lower", "Higher"],
          ["Best for", "Most domestic block paving", "Wider joints, light use, per some guides"],
          ["Watch out for", "Can wash out over time", "Needs the right conditions and joint width"],
        ], note: "Sources: [Homebuilding on polymeric sand](" + home + "), [Heidelberg Materials kiln dried sand guide](" + heid + ") and [Paving Expert on pointing](" + pave + ")." },
        { t: "p", x: "Kiln-dried sand is made for [brushing into the joints of block paving](" + heid + "), and it is what we use. Homebuilding describes polymeric sand as fine sand with polymer binders that harden once water is applied, at a higher cost." },
        { t: "p", x: "The guides do not agree on a winner. Paving Expert recommends polymeric products for light-use joints wider than 5 mm, and Sika's setting sand is aimed at [narrow joints of 2 to 5 mm](" + sika + "). Block paving joints are often very narrow, so check the product states it suits yours." },
      ],
    },
    {
      id: "steps",
      h: "How to do it",
      blocks: [
        { t: "ol", items: ["Clean the paving and remove old sand and weeds.", "Let it dry fully. Moisture stops sand settling properly into the joints.", "Spread sand over the surface and sweep it into the joints with a stiff brush, working in several directions.", "Top up as it settles, until the joints are full to just below the block edge.", "Sweep off the surplus so it does not stick to the surface or blow about.", "Keep an eye on it for a few weeks and top up where it sinks."] },
        { t: "p", x: "Resist the urge to do this the same afternoon you wash the drive. Wet sand clumps, and clumps do not fill joints. Patience is cheaper than doing it twice." },
      ],
    },
    {
      id: "mistakes",
      h: "Mistakes to avoid",
      blocks: [
        { t: "ul", items: ["Sanding damp paving", "Using building sand with lots of fines that stays damp", "Leaving a layer of sand on the surface", "Pressure washing hard at the joints afterwards", "Assuming one sand suits every joint width"] },
        { t: "p", x: "We offer re-sanding as part of [driveway cleaning](/services/driveway-cleaning). For how the clean itself works, read [how to clean block paving](/blog/how-to-clean-block-paving), and for prices see [driveway and patio cleaning cost](/blog/driveway-and-patio-cleaning-cost)." },
      ],
    },
  ],
  faqs: [
    ["Should I re-sand block paving after cleaning?", "Usually yes. Cleaning removes old joint sand, and replacing it keeps blocks stable and weeds out."],
    ["What sand should I use to re-sand block paving?", "Kiln-dried sand is the common domestic choice. Polymeric sand is a pricier alternative, so check it suits your joint width."],
    ["How long should I wait before re-sanding?", "Until the paving is fully dry. Damp joints stop sand settling properly."],
    ["How much does re-sanding cost?", "One 2026 guide puts it at £5 to £10 per m². See our [driveway and patio cleaning cost](/blog/driveway-and-patio-cleaning-cost) post for sources."],
    ["Do you re-sand driveways in Birmingham?", "Yes. Send photos and we will quote cleaning and re-sanding together."],
  ],
  related: ["how-to-clean-block-paving", "driveway-and-patio-cleaning-cost", "how-to-clean-patio-slabs"],
  service: { href: "/services/driveway-cleaning", label: "driveway cleaning" },
};
