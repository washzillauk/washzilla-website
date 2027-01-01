import type { Post } from "./types";

const which = "https://www.which.co.uk/news/article/best-way-to-clean-your-gutters-apKT21r6FTan";
const hse = "https://www.hse.gov.uk/work-at-height/introduction.htm";

export const post: Post = {
  slug: "signs-your-gutters-are-blocked",
  title: "Signs your gutters are blocked (before the damp finds you)",
  metaTitle: "Blocked Gutter Signs: What to Look For in 2027 | Washzilla",
  description: "The signs of blocked gutters and downpipes, how to check safely from the ground, how often to clean them and when to call someone in.",
  excerpt: "Overflow, drips and a garden growing at first-floor level. How to tell your gutters have given up.",
  date: "2027-01-11",
  category: "Gutters",
  hero: "gutter-cleaning-eaves.jpg",
  heroAlt: "Gloved hand clearing leaves from a gutter",
  heroIsPhoto: true,
  quick: "Blocked gutters usually show themselves when it rains: water spills over the edge or backs up around the top of a downpipe. Plants growing in the run, sagging sections and damp marks below are further clues. Check from the ground during a downpour.",
  sections: [
    {
      id: "signs",
      h: "What are the signs of a blocked gutter?",
      blocks: [
        { t: "p", x: "The clearest sign is water going somewhere it should not. Which? says [signs of a blockage include water overflowing from the guttering or backing up around the top of the downpipe](" + which + ") when it rains." },
        { t: "table", head: ["What you see", "What it may mean"], rows: [
          ["Water pouring over the edge", "Blocked run or outlet"],
          ["Water backing up at the downpipe", "Blocked downpipe or drain"],
          ["Grass or moss in the gutter", "Debris has been there a while"],
          ["Sagging or pulling away", "Weight of debris, or a failed bracket"],
          ["Green or damp marks on the wall", "Repeated overflow, or another leak"],
        ], note: "Some of these have other causes too, so look before you assume." },
        { t: "p", x: "A gutter with its own lawn is not a feature. Estate agents will not thank you for it." },
      ],
    },
    {
      id: "check",
      h: "How can you check them safely?",
      blocks: [
        { t: "p", x: "Checking safely means staying on the ground. Stand back during or just after rain and watch each run and downpipe. Use your phone's zoom for a closer look." },
        { t: "p", x: "Ladders are where small jobs turn into large stories. The HSE says working at height is [one of the biggest causes of fatalities and major injuries](" + hse + "). That figure is about work, but gravity does not check your job title." },
        { t: "p", x: "We clear gutters from the ground up to 3 storeys using a carbon-fibre vacuum with a camera, so you can see what came out. See [gutter cleaning](/services/gutter-cleaning)." },
        { t: "img", src: "washzilla-clean-porch-roof-and-gutter-line.webp", alt: "Clear gutter line along a porch roof", cap: "Follow the whole line with your eyes, including the low porch gutters people forget." },
      ],
    },
    {
      id: "often",
      h: "How often should gutters be cleaned?",
      blocks: [
        { t: "p", x: "Once or twice a year suits many homes. Which? reports a trusted trader who [recommends cleaning once or twice a year](" + which + "), and notes that some homes can go longer." },
        { t: "p", x: "Trees nearby, a mossy roof or a history of blockages all push you towards the higher end. A visit after autumn leaf fall is the most useful one. If your roof is shedding moss into the gutter, clearing it will be a repeat hobby until the [roof is dealt with](/blog/how-to-remove-moss-from-a-roof)." },
      ],
    },
    {
      id: "downpipe",
      h: "What if the downpipe is still blocked?",
      blocks: [
        { t: "p", x: "A downpipe can stay blocked even when the gutter looks clear. Water backing up with an empty gutter points to the pipe or the drain below." },
        { t: "p", x: "Which? notes that [blockages below ground level are usually best left to a drainage specialist](" + which + "). Do not force rods or hoses into something that will not shift." },
        { t: "p", x: "Seen any of the signs above? [Send us a photo](/contact) of the run and we will quote a clean." },
      ],
    },
  ],
  faqs: [
    ["Can blocked gutters cause damp?", "Yes, overflowing water can soak walls and find its way indoors."],
    ["Can you clean gutters over a conservatory?", "Often, yes. Send a photo showing the access so we can check."],
    ["When is the best time to clean gutters?", "After the leaves have fallen is a good time, with a spring check if you have trees."],
    ["How much does gutter cleaning cost?", "It depends on the property. See [gutter cleaning cost](/blog/gutter-cleaning-cost)."],
  ],
  related: ["gutter-cleaning-cost", "how-to-clean-fascias-and-soffits", "commercial-gutter-cleaning"],
  service: { href: "/services/gutter-cleaning", label: "gutter cleaning" },
};
