import type { Post } from "./types";

const best = "https://www.bestbuilders.co.uk/guides/insights/roof-cleaning";
const yell = "https://www.yell.com/l/roof+cleaning.html";
const nfrc = "https://www.nfrc.co.uk/asset/573FB9FB%2DCF9D%2D4C29%2DAEB33A069570EEE5";
const marley = "https://cm.marley.co.uk/blog/how-do-i-remove-moss-or-lichen-from-my-roof";

export const post: Post = {
  slug: "how-often-should-you-clean-your-roof",
  title: "How often should you clean your roof?",
  metaTitle: "How Often Should You Clean Your Roof? UK Guide | Washzilla",
  description: "How often should you clean your roof? UK guide figures, what shade and trees change, and the signs your roof is due, from a Birmingham roof cleaner.",
  excerpt: "Every 2 to 5 years is the common guide, but shade, trees and treatment change the answer.",
  date: "2026-12-17",
  category: "Roof cleaning",
  hero: "washzilla-clean-tiled-roof-from-the-eaves.webp",
  heroAlt: "Partly cleaned tiled roof seen from the eaves",
  heroIsPhoto: true,
  quick: "Most UK guides suggest a professional roof clean every 2 to 5 years, such as [this Yell guide](" + yell + "). Shady, tree-covered roofs need it sooner, and a roof treated with biocide can go longer. Your roof's condition is a better clock than the calendar.",
  sections: [
    {
      id: "range",
      h: "What do UK guides say?",
      blocks: [
        { t: "table", head: ["Situation", "Typical guide"], rows: [
          ["Most homes", "Every 2 to 5 years"],
          ["Heavy moss, shaded or north-facing, near trees", "Sooner, and some guides say a clean every 1 to 2 years"],
          ["Cleaned and treated, little build-up", "Often longer, around 4 to 5 years in some guides"],
          ["Cleaned but not treated", "Regrowth can show again within 2 to 3 years"],
        ], note: "Sources: [Yell](" + yell + ") and [Bestbuilders](" + best + "). These are guide figures from sites that sell or compare roofing services, so treat them as rough." },
        { t: "p", x: "Notice the spread. That is what happens when roofs, trees and weather refuse to follow a spreadsheet." },
        { t: "p", x: "Bestbuilders makes the key point: cleaning removes the moss but not the spores, so without treatment regrowth can start quickly. That is why we treat the roof with biocide and back it with a 3-year written guarantee." },
      ],
    },
    {
      id: "causes",
      h: "What makes moss come back faster?",
      blocks: [
        { t: "p", x: "The NFRC says moss [flourishes near trees and in shady, damp conditions](" + nfrc + "), and that north-facing slopes that stay damp longer are more likely to grow it. Low-pitched roofs also shed water more slowly than steep ones." },
        { t: "ul", items: ["**Trees nearby:** shade, damp, and a steady supply of leaves to rot on the tiles.", "**North-facing slopes:** they dry slowly, which moss considers a five-star amenity.", "**Low pitch:** water hangs around longer.", "**Rough tile surface:** the NFRC says rough surfaces filter dirt from rainwater, giving growth something to grip."] },
        { t: "p", x: "If your roof ticks several of those boxes, plan for the shorter end of the range. If it is a steep, sunny roof in the open, you may get away with the longer one." },
        { t: "img", src: "washzilla-roof-tiles-with-moss-growth.webp", alt: "Moss building along a tiled roof", cap: "Moss building up along every course: a roof asking for attention." },
      ],
    },
    {
      id: "signs",
      h: "Signs your roof is due a clean",
      blocks: [
        { t: "ul", items: ["Green or black patches spreading across the tiles", "Moss dropping into the gutters or onto the drive", "Overflowing gutters in normal rain", "Dark streaks, lichen or algae on the slopes", "Damp patches indoors (call a roofer first, not just a cleaner)"] },
        { t: "p", x: "Marley says moss is not normally harmful, so [unless the roof is leaking or the gutters are blocked](" + marley + ") you do not have to rush. The NFRC says severe growth affecting drainage should be carefully removed." },
        { t: "p", x: "In plain English: if it just looks scruffy, it can wait. If it is stopping water leaving the roof, it cannot." },
      ],
    },
    {
      id: "plan",
      h: "A sensible plan",
      blocks: [
        { t: "ol", items: ["Look at your roof twice a year, from the ground or with photos from a safe spot.", "Keep gutters clear, because blocked gutters make everything else worse.", "When growth builds up, get a clean that includes biocide treatment.", "Ask about a top-up treatment in between. Ours is from £99 to £299 on a roof we have already cleaned."] },
        { t: "p", x: "Our typical house roof clean is £700 to £900, and the full price breakdown is in [roof cleaning cost](/blog/roof-cleaning-cost). If you are comparing methods first, read [how to remove moss from a roof](/blog/how-to-remove-moss-from-a-roof)." },
      ],
    },
  ],
  faqs: [
    ["How often should a roof be cleaned in the UK?", "Guides commonly say every 2 to 5 years, depending on shade, trees, roof pitch and whether a biocide was used."],
    ["Does a roof need cleaning every year?", "Usually not. Even guides that suggest more frequent cleans reserve it for heavy moss on shaded roofs."],
    ["How long does a roof stay clean after treatment?", "It depends on the roof and its surroundings. We give a 3-year written guarantee against moss returning, and offer top-up treatments from £99 to £299."],
    ["Is it better to clean a roof in spring or autumn?", "We find spring and autumn ideal for treatments, though roofs can be cleaned most of the year. A dry spell matters more than the month."],
    ["What if I only have a little moss?", "A few small patches can often wait, as long as nothing is blocked or leaking. Send photos if you are unsure and we will tell you honestly."],
  ],
  related: ["how-to-remove-moss-from-a-roof", "roof-cleaning-cost", "gutter-cleaning-cost"],
  service: { href: "/services/roof-cleaning", label: "roof cleaning" },
};
