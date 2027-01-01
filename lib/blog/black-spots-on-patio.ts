import type { Post } from "./types";

const pe = "https://www.pavingexpert.com/maintain_03";
const marshalls = "https://media.marshalls.co.uk/image/upload/v1552901960/cleaning-maintenance-guidelines-marshalls-garden-paving-and-driveways.pdf";

export const post: Post = {
  slug: "black-spots-on-patio",
  title: "Black spots on your patio: what they are and how to treat them",
  metaTitle: "Black Spots on Patio Slabs: What They Are and What Works",
  description: "Black spots on patio slabs are usually lichen. Why pressure washing rarely shifts them, which cleaners can damage stone, and what to do instead.",
  excerpt: "You washed the patio and the black dots stayed. Here is why, and what not to try next.",
  date: "2027-01-11",
  category: "Patios and paths",
  hero: "patio-treatment-in-progress.jpg",
  heroAlt: "Patio part way through a cleaning treatment",
  heroIsPhoto: true,
  quick: "Black spots on patio slabs are very often lichen, which grips the stone far harder than algae or moss. Washing alone rarely removes it. Treat the whole area with a product suited to your stone, avoid acids on sensitive paving and allow time.",
  sections: [
    {
      id: "what",
      h: "What are the black spots on patio slabs?",
      blocks: [
        { t: "p", x: "Black spots are usually lichen. The paving reference site Pavingexpert says the [black, and sometimes white, spots are almost always a lichen](" + pe + "), a partnership between a fungus and an alga or bacteria." },
        { t: "p", x: "All paving can get it, but some is more prone. Imported stone such as sandstone has given lichen plenty of new places to live, which was generous of us." },
        { t: "table", head: ["Looks like", "Likely culprit"], rows: [
          ["Green film", "Algae"],
          ["Soft cushions in joints", "Moss"],
          ["Flat black or white spots that will not budge", "Lichen"],
        ], note: "See the [Marshalls cleaning guidelines](" + marshalls + ") and [Pavingexpert](" + pe + ") for more on organic growth." },
      ],
    },
    {
      id: "avoid",
      h: "What should you avoid?",
      blocks: [
        { t: "p", x: "Avoid anything that attacks the stone harder than the spot. Pavingexpert warns to be [extremely careful with acidic cleaners](" + pe + "), because some imported sandstones can develop serious, often permanent, rust staining. It also says abrasive tools are very likely to damage paving while being unlikely to remove the lichen." },
        { t: "p", x: "Then there is the pressure washer. Marshalls says [not to point the lance straight down at the paving](" + marshalls + "), as this can strip jointing and damage the surface. Blasting one spot until it leaves usually takes some of the slab with it." },
        { t: "p", x: "Also check the label. Some products sold as patio cleaner contain acid." },
        { t: "img", src: "sandstone-patio-garden.jpg", alt: "Clean sandstone patio in a garden", cap: "Natural stone has its own rules. Identify it before choosing a product." },
      ],
    },
    {
      id: "works",
      h: "How do you get rid of them?",
      blocks: [
        { t: "ol", items: ["Identify the stone or paving type.", "Test the product on a hidden patch first.", "Treat the whole area, so you do not leave pale dots on a dull patio.", "Give it the time the label asks for. Lichen is in no hurry.", "Rinse at a gentle angle, and protect plants and drains."] },
        { t: "p", x: "Do not expect every spot to vanish in an afternoon. Old lichen can take repeat treatment, and some shadow may remain." },
        { t: "p", x: "Rather not experiment on your own flagstones? See [patio cleaning](/services/patio-cleaning) or [send us a close-up](/contact)." },
      ],
    },
    {
      id: "back",
      h: "Can you stop black spots coming back?",
      blocks: [
        { t: "p", x: "You can slow them down. Keep the patio swept, clear leaves, improve drainage and let light in where you can." },
        { t: "p", x: "Pavingexpert notes that [paving washed regularly with dilute bleach sees fewer lichen invasions](" + pe + "). Bleach can harm plants and ponds and may not suit every surface, so follow your supplier's advice first." },
        { t: "p", x: "A biocide after cleaning is the other option. For routine care by material, read [how to clean patio slabs](/blog/how-to-clean-patio-slabs)." },
      ],
    },
  ],
  faqs: [
    ["Will a pressure washer remove black spots?", "Usually not on its own. Lichen is firmly attached and needs treatment."],
    ["Are black spots on sandstone permanent?", "Often they can be reduced a lot, though some marks may remain."],
    ["Can I use brick acid on my patio?", "Not without being certain the stone can take it. Acid can stain some sandstones badly."],
    ["Do you treat black spots?", "Yes, as part of a patio clean. Send a close-up so we can see the stone."],
  ],
  related: ["how-to-clean-patio-slabs", "why-is-my-paving-slippery", "driveway-and-patio-cleaning-cost"],
  service: { href: "/services/patio-cleaning", label: "patio cleaning" },
};
