import type { Post } from "./types";

const ideal = "https://www.idealhome.co.uk/garden/how-to-remove-algae-from-decking";
const home = "https://www.homebuilding.co.uk/advice/fastest-way-to-remove-algae-from-decking";
const hg = "https://www.homesandgardens.com/uk/gardens/how-to-remove-green-mold-from-a-wood-deck-and-mildew-too";

export const post: Post = {
  slug: "how-to-clean-wooden-decking",
  title: "How to clean wooden decking and get rid of the green slime",
  metaTitle: "How to Clean Wooden Decking: Remove Algae Safely | Washzilla",
  description: "How to clean wooden decking: remove algae, why it gets slippery, safe pressure washer use, working with the grain, and keeping it clean longer.",
  excerpt: "Algae makes decking lethal when wet. Here is how to clean it without raising the grain.",
  date: "2026-12-17",
  category: "Decking",
  hero: "washzilla-freshly-cleaned-timber-decking.webp",
  heroAlt: "Freshly cleaned timber decking beside a stone terrace",
  heroIsPhoto: true,
  quick: "Sweep, scrub with warm water and a mild detergent or a decking cleaner, rinse well and let it dry. If you use a pressure washer, keep it low, stay back and work with the grain, because UK guides warn it can roughen or etch the wood.",
  sections: [
    {
      id: "why",
      h: "Why decking turns green and slippery",
      blocks: [
        { t: "p", x: "Wood in shade stays damp, and damp wood grows algae. UK decking guides warn that boards become slippery when wet or icy because of algae and leaves, and that [untreated algae can start to rot the decking](" + ideal + ")." },
        { t: "p", x: "So cleaning is not only about looks. A slick deck is a hazard, and the person most likely to find that out is the one carrying the barbecue tongs." },
        { t: "img", src: "washzilla-freshly-cleaned-timber-decking.webp", alt: "Cleaned timber decking after rain", cap: "Cleaned timber decking. Still wet from the rain, which is as honest as photos get." },
      ],
    },
    {
      id: "method",
      h: "How to clean it",
      blocks: [
        { t: "ol", items: ["Sweep off leaves and debris, including from between the boards.", "Apply warm water with washing-up liquid, or a cleaner made for decking, and scrub along the grain.", "Leave a decking cleaner to work for the time on the label.", "Rinse thoroughly. Making sure all detergent is rinsed away helps stop slippery patches forming as it dries.", "Let it dry fully before applying any oil or stain."] },
        { t: "p", x: "Washing-up liquid and hot water is a perfectly respectable option for mild stains. Several UK guides also warn against bleach, which can damage the wood and harm plants and animals." },
      ],
    },
    {
      id: "pressure",
      h: "What about a pressure washer?",
      blocks: [
        { t: "p", x: "The experts disagree. One UK expert in [Homebuilding](" + home + ") calls pressure washing by far the easiest way to remove algae, with the caveat that it can damage or etch the surface if misused. Other guides warn that too much pressure roughens the wood, and that it can strip seals and finishes." },
        { t: "ul", items: ["Use low to medium pressure with a fan nozzle.", "Keep a steady distance and keep the wand moving.", "Work with the grain, in long even strokes.", "Test on a hidden board first.", "Expect to re-apply oil or stain afterwards."] },
        { t: "p", x: "One guide notes that pressure washing [raises the wood grain](" + hg + "), loosening dead wood particles, which is another reason to keep it gentle." },
      ],
    },
    {
      id: "after",
      h: "Keeping it clean for longer",
      blocks: [
        { t: "ul", items: ["Sweep regularly so leaves do not sit and rot.", "Trim back overhanging branches to let light in.", "Keep planters off the boards, or raise them.", "Re-treat with oil or stain when the wood looks dry.", "Clean a little often, not a lot once."] },
        { t: "p", x: "We clean timber decking as part of our exterior jobs. Send photos for a quote. You may also want [how to clean composite decking](/blog/how-to-clean-composite-decking) if yours is not real wood, or [how to clean patio slabs](/blog/how-to-clean-patio-slabs) for the bit next to it." },
      ],
    },
  ],
  faqs: [
    ["How do I get green algae off wooden decking?", "Scrub with warm water and detergent or a decking cleaner, along the grain, and rinse well. Repeat for stubborn patches."],
    ["Can I pressure wash wooden decking?", "Yes, with care. Use low to medium pressure, a fan nozzle, and work with the grain, as high pressure can roughen or etch the wood."],
    ["Should I use bleach on decking?", "Several UK guides advise against it because it can damage the wood and harm plants and animals."],
    ["Why is my decking slippery?", "Algae and leaves on damp boards. Regular cleaning and good light help."],
    ["How often should decking be cleaned?", "When green film appears. Shaded decks need it more often than sunny ones."],
  ],
  related: ["how-to-clean-composite-decking", "how-to-clean-patio-slabs", "driveway-and-patio-cleaning-cost"],
  service: { href: "/services/patio-cleaning", label: "patio cleaning" },
};
