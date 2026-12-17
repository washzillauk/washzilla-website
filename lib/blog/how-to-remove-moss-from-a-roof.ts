import type { Post } from "./types";

const marley = "https://cm.marley.co.uk/blog/how-do-i-remove-moss-or-lichen-from-my-roof";
const nfrc = "https://www.nfrc.co.uk/asset/573FB9FB%2DCF9D%2D4C29%2DAEB33A069570EEE5";
const hse = "https://www.hse.gov.uk/work-at-height/introduction.htm";
const wien = "https://www.wienerberger.co.uk/tips-and-advice/roofing/how-to-clean-roof-tiles.html";

export const post: Post = {
  slug: "how-to-remove-moss-from-a-roof",
  title: "How to remove moss from a roof (and when to leave it alone)",
  metaTitle: "How to Remove Moss From a Roof: Safe Methods | Washzilla",
  description: "How to remove moss from a roof safely: when to leave it, hand scraping, biocide, why pressure washing is risky, and how to stop it coming back.",
  excerpt: "Scrape, treat or leave it? What the roofing experts say, and the safe way to get moss off your tiles.",
  date: "2026-12-17",
  category: "Roof cleaning",
  hero: "washzilla-roof-tiles-with-moss-growth.webp",
  heroAlt: "Thick moss growing along the courses of a tiled roof",
  heroIsPhoto: true,
  quick: "Remove the bulk of the moss gently by hand from a properly supported position, then treat the roof with a biocide so spores struggle to return. Do not pressure wash it from the ground. If the moss is thin and nothing is blocked or leaking, [Marley says it is usually fine to leave it](" + marley + ").",
  sections: [
    {
      id: "leave",
      h: "Do you need to remove moss at all?",
      blocks: [
        { t: "p", x: "Possibly not. Marley, who make the tiles, say moss is [not normally harmful to tiles or slates](" + marley + "), and unless the roof is leaking or the gutters are blocked, the best advice is to leave it where it is." },
        { t: "p", x: "Yes, a roof cleaning company just talked you out of some roof cleaning. We are as shocked as you are." },
        { t: "p", x: "There is a catch. The roofing federation points out that [moss holds water on the roof](" + nfrc + "), keeping the tiles wet for much longer, and says severe growth that affects drainage should be carefully removed. Marley adds that heavy build-up can spoil the look and may cause damage over time." },
        { t: "ul", items: ["**Leave it:** a few patches, nothing blocked, no leaks.", "**Remove it:** thick mats, moss dropping into the gutters, damp patches inside, or tiles that look lifted.", "**Check first:** anything that looks like an old asbestos cement roof. Never scrape or brush that."] },
        { t: "img", src: "washzilla-porch-roof-with-moss-growth.webp", alt: "Porch roof with heavy moss growth", cap: "A porch roof well past the “leave it” stage." },
      ],
    },
    {
      id: "methods",
      h: "Moss removal methods compared",
      blocks: [
        { t: "table", head: ["Method", "What happens", "Watch out for"], rows: [
          ["Leave it", "Moss stays, slowly spreads", "Blocked gutters, water held on the tiles"],
          ["Hand scrape, then biocide", "Bulk removed by hand, spores treated", "Needs a supported, safe way to reach the roof"],
          ["Soft wash at low pressure", "Chemistry does the work", "Wrong chemicals harm plants and animals"],
          ["High-pressure washing", "Jet blasts the moss off", "Can force water into the roof space and damage tiles"],
        ], note: "Sources: [NFRC guidance note on moss](" + nfrc + ") and [Marley](" + marley + ")." },
        { t: "p", x: "The pressure washing row is the one that causes trouble. The NFRC says [it is not recommended](" + nfrc + ") because it can force water into the roof space, particularly if sprayed upwards from the ground. Your loft is not a swimming pool, however much the insulation might fancy a change." },
        { t: "p", x: "Tile manufacturer Wienerberger says that if a washer is used at all, it should be on low pressure and worked [from the top of the roof downwards, never upwards](" + wien + "). It also says it cannot advise on which cleaning products to use, so check your tile maker's own guidance." },
      ],
    },
    {
      id: "steps",
      h: "How a professional removes roof moss, step by step",
      blocks: [
        { t: "ol", items: [
          "**Inspect.** Check for loose or broken tiles and the type of roof covering before anything touches it.",
          "**Scrape by hand.** Heavy moss and lichen comes off gently, working from supported ladders or boards rather than stomping about.",
          "**Pre-treat.** A roof-safe solution breaks down what is left at root level.",
          "**Rinse at low pressure.** Loosened growth is lifted off without stripping the tile surface.",
          "**Neutralise and rinse.** Residues are washed away, with plants protected.",
          "**Apply biocide.** This targets remaining spores and helps slow regrowth.",
          "**Final check.** Gutters cleared, photos taken, a proper look at every slope.",
        ] },
        { t: "p", x: "That is the same system we use at Washzilla, and the full version is on our [roof cleaning page](/services/roof-cleaning). It is a bit more involved than “point and hope”, which is the other popular method." },
        { t: "img", src: "washzilla-clean-tiled-roof-at-sunset.webp", alt: "Clean tiled roof at sunset after moss removal", cap: "After: the same roof as the moss photo, minus the moss." },
      ],
    },
    {
      id: "diy",
      h: "Can you do it yourself?",
      blocks: [
        { t: "p", x: "You can, but the roof does not care about your confidence. The HSE says working at height [remains one of the biggest causes of fatalities and major injuries](" + hse + "), and ladders and fragile surfaces are classic culprits." },
        { t: "p", x: "The NFRC says moss can be scraped by hand but [only with caution](" + nfrc + "), using properly supported crawling boards or ladders, and avoiding walking on the tiles as much as possible. It also says only people with the right training and equipment should work at height." },
        { t: "p", x: "A sensible middle route: clear what you can reach safely from the ground, keep the gutters moving, and get quotes for the roof itself. Your future knees will send a thank-you card." },
      ],
    },
    {
      id: "back",
      h: "How do you stop moss coming back?",
      blocks: [
        { t: "p", x: "Moss loves shade and damp. Marley suggests [trimming overhanging branches](" + marley + ") to cut the shade. The NFRC adds that after cleaning, [copper strips](" + nfrc + ") fixed across the top of the roof release copper ions as rain runs over them, which helps hold regrowth back." },
        { t: "p", x: "Biocide treatment is the other half. Cleaning removes the moss, but treatment is what slows the spores. Our roof cleans come with a 3-year written guarantee that moss will not come back, and a top-up treatment from £99 to £299 if you want to extend it." },
        { t: "p", x: "Timing: we find spring and autumn ideal for treatments, though roofs can be cleaned most of the year. Pick a dry spell. Rain washing your biocide off defeats the purpose and annoys everyone." },
      ],
    },
  ],
  faqs: [
    ["Is moss on a roof bad?", "Not always. Marley says it is not normally harmful, but thick growth holds water against the tiles and can block gutters, so heavy build-up is worth dealing with."],
    ["What is the best way to remove moss from roof tiles?", "Gently remove the bulk by hand, then treat with a roof-safe biocide and rinse at low pressure. High-pressure washing is not recommended by the roofing federation."],
    ["Can I use a pressure washer on my roof?", "We would not. The NFRC says it can force water into the roof space, and Marley says it can damage tiles, particularly older ones."],
    ["Will cleaning my roof void my tile guarantee?", "It can if the wrong treatment is used. The NFRC warns that surface treatments such as painting after cleaning may invalidate a manufacturer's guarantee, so check with your tile maker."],
    ["How much does moss removal cost?", "Our typical house roof clean is £700 to £900. See [roof cleaning cost](/blog/roof-cleaning-cost) for prices by size and national guide figures."],
  ],
  related: ["roof-cleaning-cost", "how-often-should-you-clean-your-roof", "gutter-cleaning-cost"],
  service: { href: "/services/roof-cleaning", label: "roof cleaning" },
};
