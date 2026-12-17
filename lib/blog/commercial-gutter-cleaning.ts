import type { Post } from "./types";

const angus = "https://www.angus.gov.uk/sites/default/files/2019-09/Checklist%20for%20Maintaining%20Your%20Building.pdf";
const agcc = "https://www.agcc.co.uk/blog-article/how-planned-gutter-maintenance-can-prevent-costly-disruption";
const which = "https://www.which.co.uk/news/article/best-way-to-clean-your-gutters-apKT21r6FTan";
const hse = "https://www.hse.gov.uk/work-at-height/introduction.htm";

export const post: Post = {
  slug: "commercial-gutter-cleaning",
  title: "Commercial gutter cleaning: how often, and what to plan for",
  metaTitle: "Commercial Gutter Cleaning: How Often & What to Plan | Washzilla",
  description: "Commercial gutter cleaning: how often to clean, why flat roofs and big sites clog faster, safe access, and what to put in a maintenance schedule.",
  excerpt: "No law sets the interval, but flat roofs, big catchments and trees say more than once a year.",
  date: "2026-12-17",
  category: "Commercial",
  hero: "blog/commercial-gutter-cleaning.svg",
  heroAlt: "Washzilla title card: commercial gutter cleaning",
  heroIsPhoto: false,
  quick: "We did not find any statutory interval. A council building checklist lists [gutter cleaning as an annual task](" + angus + "), and contractors suggest more often for flat roofs and sites with trees. Set the schedule by roof design, surroundings and past blockages.",
  sections: [
    {
      id: "often",
      h: "How often should commercial gutters be cleaned?",
      blocks: [
        { t: "p", x: "There is no official rule we could find. The closest public-sector guidance is a council building maintenance checklist that lists [gutter cleaning and flat roof inspection as annual tasks](" + angus + ")." },
        { t: "p", x: "Contractors suggest more. One notes that large flat roofs collect debris faster, and that many commercial gutters need cleaning quarterly. Another recommends planned maintenance so teams spot problems [before they become costly repairs](" + agcc + "). These are contractor views, so treat them as benchmarks." },
        { t: "table", head: ["Site", "Sensible starting point"], rows: [
          ["Small unit, few trees", "Once or twice a year (Which? suggests this for homes)"],
          ["Flat roof, nearby trees", "Several times a year, checked after storms and leaf fall"],
          ["Large retail or industrial roof", "Planned schedule, adjusted after the first year's findings"],
        ], note: "Starting points based on [Which?](" + which + "), the [Angus Council checklist](" + angus + ") and contractor guidance. Your roof design and history should decide the final schedule." },
      ],
    },
    {
      id: "why",
      h: "Why blocked gutters cost more on commercial sites",
      blocks: [
        { t: "ul", items: ["**Flat roofs pond.** Water that cannot leave sits, finds seams, and finds your stock.", "**Big catchments.** A large roof area sends a lot of water into a few outlets.", "**Overflow damage.** Water spills down walls, staining cladding and soaking ground.", "**Access hassle.** A leak that closes a unit costs far more than the clean."] },
        { t: "p", x: "Gutter cleaning is the unglamorous task that quietly saves the glamorous budget. It rarely gets thanked and always gets blamed." },
      ],
    },
    {
      id: "safety",
      h: "Access and safety",
      blocks: [
        { t: "p", x: "Commercial gutters are often high, over car parks or entrances, and beside fragile roofing. The HSE says working at height is [one of the biggest causes of fatalities and major injuries](" + hse + "), and that you should do as much work as possible from the ground." },
        { t: "p", x: "Ask your contractor how they will reach the gutters, and how the public and your staff are kept clear. That answer matters more than the price." },
      ],
    },
    {
      id: "contract",
      h: "What to put in a maintenance schedule",
      blocks: [
        { t: "ol", items: ["Roof and gutter plan, with outlets marked", "Cleaning frequency, with extra visits after storms or leaf fall", "Photos before and after each visit", "A note of any damaged fittings, joints or sagging runs", "Who to call, and how fast they respond"] },
        { t: "p", x: "We take on repeat commercial contracts and quote after seeing photos or a site visit. See [commercial exterior cleaning](/services/commercial-exterior-cleaning), [gutter cleaning](/services/gutter-cleaning), and [commercial roof cleaning cost](/blog/commercial-roof-cleaning-cost)." },
      ],
    },
  ],
  faqs: [
    ["How often should commercial gutters be cleaned?", "No statutory interval, but a council checklist lists it annually, and contractors suggest more often for flat roofs and tree-lined sites."],
    ["Why do flat roofs need more gutter cleaning?", "Debris collects and water ponds, so blocked outlets cause problems faster."],
    ["Can you clean commercial gutters from the ground?", "Some, yes. Higher or awkward runs may need other access, chosen for safety."],
    ["Do you offer contract gutter cleaning?", "Yes. We aim for repeat commercial contracts. Send details of the site."],
    ["What should a commercial gutter clean include?", "Debris removal from gutters and downpipes, a check of outlets, before and after photos, and notes on damage."],
  ],
  related: ["commercial-roof-cleaning-cost", "car-park-cleaning", "gutter-cleaning-cost"],
  service: { href: "/services/commercial-exterior-cleaning", label: "commercial exterior cleaning" },
};
