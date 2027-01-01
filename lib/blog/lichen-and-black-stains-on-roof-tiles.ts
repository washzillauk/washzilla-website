import type { Post } from "./types";

const nfrc = "https://www.nfrc.co.uk/asset/573FB9FB%2DCF9D%2D4C29%2DAEB33A069570EEE5";
const marley = "https://cm.marley.co.uk/faqs/problems-and-maintenance";
const marleyClay = "https://cm.marley.co.uk/support/latest/how-to-clean-clay-roof-tiles";
const wien = "https://www.wienerberger.co.uk/tips-and-advice/roofing/how-to-clean-roof-tiles.html";

export const post: Post = {
  slug: "lichen-and-black-stains-on-roof-tiles",
  title: "Lichen and black stains on roof tiles: what are they?",
  metaTitle: "Lichen and Black Stains on Roof Tiles: What to Do in 2027",
  description: "Black, orange or grey patches on your roof tiles? How to tell lichen from moss, when it matters, and why scraping and pressure washing can go wrong.",
  excerpt: "Those crusty patches are probably lichen. Here is when to leave them, when to act, and what not to attack them with.",
  date: "2027-01-01",
  category: "Roof cleaning",
  hero: "washzilla-bungalow-roof-and-porch.webp",
  heroAlt: "Tiled bungalow roof with patches of growth on the tiles",
  heroIsPhoto: true,
  quick: "Crusty orange, grey, green or black patches are often lichen, which clings to the tile surface. It is [usually not harmful to tiles](" + marley + "), but heavy growth can slow drainage. Do not climb up to scrape or pressure wash it. Ask a professional to check first.",
  sections: [
    {
      id: "what",
      h: "What are the patches on your roof?",
      blocks: [
        { t: "p", x: "Roof patches usually come down to moss, lichen or algae. The National Federation of Roofing Contractors says [lichens look like leathery crusts on the surface, or sit embedded in it](" + nfrc + "), and can be green, orange, grey or black. Moss is the one that grows in soft green clumps." },
        { t: "table", head: ["Growth", "What it looks like", "Where to look"], rows: [
          ["Lichen", "Flat, leathery or crusty patches: green, orange, grey or black", "Anywhere on the tile face"],
          ["Moss", "Dense green clumps or mats, brown when dry", "Damp, shaded slopes and joints"],
          ["Other dark marks", "Could be algae, dirt or the tile ageing", "Needs a closer look before treating"],
        ], note: "Lichen and moss descriptions from the [NFRC guidance note on moss and lichens](" + nfrc + ")." },
        { t: "p", x: "So a black spot is not automatically a crisis. It might be lichen. It might be muck. It is very unlikely to be a tiny portal to another dimension, although we have not checked every roof in Dudley." },
        { t: "p", x: "Shade matters. Marley, who make roof tiles, say [north-facing and shallow roofs stay damp longer](" + marley + "), which attracts moss and lichen. Trees nearby help it along." },
      ],
    },
    {
      id: "matter",
      h: "Does lichen damage roof tiles?",
      blocks: [
        { t: "p", x: "Lichen on roof tiles is often a cosmetic problem, and the makers do not all describe the risk the same way. Marley says [in normal circumstances the growths are not harmful](" + marley + ") to tiles or slates. Wienerberger, another tile maker, takes a firmer line and says [build-up left for a long time can cause problems](" + wien + "), mainly by holding moisture." },
        { t: "ul", items: ["**Probably leave it:** a light speckle, no leaks, gutters flowing.", "**Get it looked at:** thick growth, moss dropping into gutters, or damp patches indoors.", "**Do not touch it:** anything that may be an old asbestos cement roof."] },
        { t: "p", x: "If you want it gone mainly because it looks tired, that is a perfectly good reason. Just know which reason you are paying for. Send us a photo from the ground and we will tell you what we see before you [book a roof clean](/services/roof-cleaning)." },
        { t: "img", src: "washzilla-clean-roof-tiles-and-ridge.webp", alt: "Roof tiles and ridge photographed up close", cap: "Tiles and ridge up close. Check mortar and broken tiles before anyone starts cleaning." },
      ],
    },
    {
      id: "remove",
      h: "How is lichen removed safely?",
      blocks: [
        { t: "p", x: "Lichen is removed mainly with chemistry, not force. Marley's clay tile advice cites the Roof Tile Association, which [does not recommend scraping off algae, moss or lichen](" + marleyClay + ") because it can break tiles, and says a toxic wash is typically the better option." },
        { t: "p", x: "That toxic wash needs respect. The NFRC warns that [roof chemical solutions can harm plants and animals](" + nfrc + ") and should be kept out of watercourses. Your koi did not volunteer for this." },
        { t: "p", x: "Pressure washing is the tempting shortcut. The NFRC says [it can force water into the roof space](" + nfrc + "), and Marley says [high-power spray can damage clay tiles](" + marleyClay + "). The lichen loses, but so might your ceiling." },
        { t: "p", x: "We do not walk on your tiles. We treat the roof with a method chosen for the covering, work at low pressure and finish with a biocide. Our written 3-year guarantee is about **moss** coming back. Old lichen marks can take longer to fade, so do not expect every spot to vanish on the day." },
        { t: "quote", x: "Our roof was looking tired and old had moss falling onto our drive it was that bad! Josh managed to get it looking brand new was very surprised at how good it looked too service from a top company.", by: "Chad, Google review" },
      ],
    },
    {
      id: "cost",
      h: "What does it cost to deal with?",
      blocks: [
        { t: "p", x: "Lichen is treated as part of a roof clean, priced by roof size and condition. Our typical house roof clean is £700 to £900, larger roofs run to £1,800, and you get a fixed quote before we start." },
        { t: "p", x: "For the full breakdown, read [roof cleaning cost](/blog/roof-cleaning-cost). If the patches turn out to be harmless and you can live with them, that option costs nothing at all." },
      ],
    },
  ],
  faqs: [
    ["Are black stains on roof tiles always lichen?", "No. Black patches can be lichen, but algae, dirt and ageing can also darken tiles. A close look is needed before choosing a treatment."],
    ["Can I scrape lichen off my roof?", "We would not. Scraping can break tiles, and working at height is dangerous without the right training and equipment."],
    ["Will lichen disappear straight after treatment?", "Not always. Some marks fade gradually, and some old staining can remain."],
    ["Does your moss guarantee cover lichen?", "The written 3-year guarantee is about moss coming back. Ask us about lichen when we quote."],
    ["When is a good time to treat a roof?", "Spring and autumn suit treatments well, and a dry spell matters more than the month."],
  ],
  related: ["how-to-remove-moss-from-a-roof", "roof-cleaning-cost", "soft-washing-vs-pressure-washing"],
  service: { href: "/services/roof-cleaning", label: "roof cleaning" },
};
