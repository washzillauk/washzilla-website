import type { Post } from "./types";

const less = "https://less.co.uk/home-improvements/guttering/cleaning-cost";
const whito = "https://whito.co.uk/window-cleaners/gutter-cleaning-prices-uk/";
const bark = "https://www.bark.com/en/gb/gutter-cleaning-repairs/gutter-cleaning-price-guide";
const mjq = "https://www.myjobquote.co.uk/costs/cleaning-your-guttering";
const mybuilder = "https://www.mybuilder.com/fascias-soffits-guttering/price-guides/gutter-cleaning-cost";
const which = "https://www.which.co.uk/news/article/best-way-to-clean-your-gutters-apKT21r6FTan";

export const post: Post = {
  slug: "gutter-cleaning-cost",
  title: "Gutter cleaning cost: what should you pay in 2026?",
  metaTitle: "Gutter Cleaning Cost UK: Price by House Type | Washzilla",
  description: "Gutter cleaning cost in the UK for 2026: typical prices by house type, what changes the price, and how to get a fixed price quote in Birmingham.",
  excerpt: "Typical UK prices by house type, what pushes them up, and how to get a fixed quote.",
  date: "2026-12-17",
  category: "Gutter cleaning",
  hero: "gutter-cleaning-eaves.jpg",
  heroAlt: "A gloved hand clearing moss and leaves from a white gutter beneath a tiled roof",
  heroIsPhoto: true,
  quick: "Most 2026 UK guides put a standard house gutter clean at roughly £60 to £140. [Less.co.uk's survey](" + less + ") averages about £80 for a semi-detached and £99 for a detached house. Height, access and how clogged the gutters are move the price.",
  sections: [
    {
      id: "prices",
      h: "Gutter cleaning prices by house type",
      blocks: [
        { t: "table", head: ["House type", "Average price (Less.co.uk survey)"], rows: [
          ["Bungalow or terraced", "£60"],
          ["Semi-detached", "£80"],
          ["Detached", "£99"],
          ["Three-storey or town house", "£140"],
        ], note: "Source: [Less.co.uk gutter cleaning cost guide](" + less + "), based on published prices." },
        { t: "p", x: "Other guides land in the same neighbourhood. [Whito](" + whito + ") found a median of £95 for a semi-detached in a survey of 49 firms. [Bark](" + bark + ") averages £85. [MyJobQuote](" + mjq + ") says about £125, with most jobs taking 2 to 5 hours." },
        { t: "p", x: "Some quote by length instead: [MyBuilder lists £4 to £12 per metre](" + mybuilder + "). Bark also notes that many cleaners add a minimum call-out fee of around £40 to £50." },
        { t: "p", x: "That is a lot of numbers for a job that ends with a bucket of something black and slimy. Gutter cleaning is the only trade where the best result is something you are glad you will never see." },
      ],
    },
    {
      id: "factors",
      h: "What changes the price?",
      blocks: [
        { t: "ul", items: ["**Height:** a three-storey house costs more than a bungalow, as the table shows.", "**Length of gutter:** more metres, more time.", "**How blocked they are:** years of compacted leaves and moss are slower than a light clear.", "**Access:** conservatories, extensions and tight side passages slow the set-up.", "**Scaffolding:** only if the job truly needs it, and it adds to the bill.", "**Add-ons:** downpipe unblocking, repairs and fascia cleaning are usually priced separately."] },
        { t: "p", x: "Which? says gutters generally need clearing [once or twice a year](" + which + "), depending on your surroundings and roof condition. Trees nearby push you towards twice." },
      ],
    },
    {
      id: "washzilla",
      h: "How we price gutters",
      blocks: [
        { t: "p", x: "We clean gutters from the ground, up to three storeys. Gutter and downpipe clear-out is included in our [roof cleaning](/services/roof-cleaning) price, because moss scraped off a roof has to land somewhere and the gutter is its favourite spot." },
        { t: "p", x: "For a standalone gutter clean we quote after seeing photos, so the price reflects your actual house. Our minimum job is £150, so for a very small clear it is worth combining it with another job. See [gutter cleaning](/services/gutter-cleaning) for details." },
        { t: "img", src: "washzilla-clean-roof-with-guttering-along-the-eaves.webp", alt: "Cleaned roof with guttering along the eaves", cap: "Roof and gutters done together: one visit, one tidy-up." },
      ],
    },
    {
      id: "cheap",
      h: "Is a cheap gutter clean worth it?",
      blocks: [
        { t: "p", x: "Sometimes. The question is what you get for the price. Ask these:" },
        { t: "ol", items: ["Are the downpipes checked, or only the gutter run?", "Is the debris bagged and taken away, or dumped on your lawn?", "Do you get before and after photos?", "Do you pay up front?"] },
        { t: "p", x: "Photos matter because you cannot see the gutter from the ground, and a cleaner who says “all done” is relying on your trust. Ours come with before and after photos and no deposit; you pay when it is finished." },
      ],
    },
  ],
  faqs: [
    ["How much does it cost to clean gutters on a house?", "Most 2026 UK guides range from about £60 to £140 for a standard house, with a semi-detached around £80 to £95 depending on the guide."],
    ["How often should gutters be cleaned?", "Which? suggests once or twice a year, depending on trees, surroundings and roof condition."],
    ["Do I need scaffolding for gutter cleaning?", "Usually not. Scaffolding only comes into it for hard-to-reach or very high gutters, and it adds to the cost."],
    ["Is gutter cleaning included in roof cleaning?", "With us, yes. Gutters and downpipes are cleared as part of a roof clean."],
    ["Do you clean gutters in Birmingham?", "Yes, across Birmingham and the West Midlands, from the ground up to three storeys."],
  ],
  related: ["roof-cleaning-cost", "how-to-clean-fascias-and-soffits", "commercial-gutter-cleaning"],
  service: { href: "/services/gutter-cleaning", label: "gutter cleaning" },
};
