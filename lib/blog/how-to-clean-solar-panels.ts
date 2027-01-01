import type { Post } from "./types";

const est = "https://energysavingtrust.org.uk/solar-panel-cleaning-maintenance";
const ageas = "https://www.ageas.co.uk/solved/your-home/cleaning-guide-for-solar-panels/";
const home = "https://www.homebuilding.co.uk/advice/clean-solar-panels";
const er = "https://www.expertreviews.co.uk/home-garden/heating-energy/cleaning-solar-panels";
const hse = "https://www.hse.gov.uk/work-at-height/introduction.htm";

export const post: Post = {
  slug: "how-to-clean-solar-panels",
  title: "How to clean solar panels (and whether you need to)",
  metaTitle: "How to Clean Solar Panels Safely: UK Guide | Washzilla",
  description: "How to clean solar panels in the UK: whether you need to, how often, safe methods, warranty checks and why roof access is the real risk to you.",
  excerpt: "UK rain does a lot of the work. Here is when to step in, and how to do it without voiding anything.",
  date: "2026-12-17",
  category: "Solar panels",
  hero: "blog/how-to-clean-solar-panels.svg",
  heroAlt: "Washzilla title card: how to clean solar panels",
  heroIsPhoto: false,
  quick: "Often you do not need to. The Energy Saving Trust says rooftop panels are [kept fairly clean by rainfall](" + est + "). If output drops or they are visibly dirty, use soft tools and water, check your installer's warranty first, and stay safe at height.",
  sections: [
    {
      id: "need",
      h: "Do solar panels need cleaning?",
      blocks: [
        { t: "p", x: "The Energy Saving Trust says rooftop panels are often kept relatively clean by rain because of their angle, while ground-mounted panels may need cleaning more often. UK rain: finally doing something useful." },
        { t: "p", x: "Advice on frequency varies. [Expert Reviews](" + er + ") suggests about once a year, other sources say once or twice, and some say far less. The common thread is to act when output drops or the panels are visibly dirty, not on a fixed schedule." },
        { t: "p", x: "What dirties them: bird droppings, leaf debris, moss at the frame edges and a film of grime. Droppings in particular sit in one spot and shade a cell, which is a bit like leaving a mug on a toaster." },
      ],
    },
    {
      id: "warranty",
      h: "Check your warranty first",
      blocks: [
        { t: "p", x: "The Energy Saving Trust advises checking your installer's warranty, because some installers require a full service within a set period to keep it valid. It also suggests checking the manufacturer's guidance, or asking your installer, before using any cleaning products if water alone is not enough." },
        { t: "p", x: "Our search did not find clear UK guidance on pressure washers for panels. So ask your installer or read the manual before using one. That is boring advice that saves a very awkward phone call." },
      ],
    },
    {
      id: "method",
      h: "How to clean solar panels safely",
      blocks: [
        { t: "ol", items: ["Check the panels are not hot. Homebuilding warns [against washing them during a heat wave](" + home + ").", "Turn the system off first, as [Ageas recommends](" + ageas + ").", "Use a soft brush or sponge and plain water. Ageas advises avoiding soap.", "Work from the top down and rinse clean.", "Do not scrape or use abrasive tools.", "Turn the system back on and watch your output."] },
        { t: "p", x: "Most of this is straightforward. The part that is not straightforward is reaching them." },
      ],
    },
    {
      id: "height",
      h: "The real risk is height",
      blocks: [
        { t: "p", x: "The HSE says work at height [remains one of the biggest causes of fatalities and major injuries](" + hse + "), and notes that falls through fragile surfaces and from ladders are common. Clean panels are nice. A trip to hospital to see them is not." },
        { t: "p", x: "If the panels are on a roof, think about whether the safest route is from the ground or by a professional with the right equipment. We can quote solar panel cleaning; ask us, and see our [roof cleaning](/services/roof-cleaning) page for how we work on roofs. Moss at the edges of an array is often a sign the roof itself needs attention, so read [how to remove moss from a roof](/blog/how-to-remove-moss-from-a-roof)." },
      ],
    },
  ],
  faqs: [
    ["How often should I clean my solar panels?", "Sources vary from once or twice a year to only when output drops. Rain keeps many rooftop panels reasonably clean."],
    ["Can I use a pressure washer on solar panels?", "We did not find clear UK guidance, so check your manufacturer's manual and installer before using one."],
    ["Will cleaning solar panels void the warranty?", "It can if cleaning is done against the terms. Check your installer's warranty, as some require servicing in a set period."],
    ["Should I use soap?", "Ageas advises water, a soft brush and no soap. If water is not enough, ask your installer before using any product."],
    ["Can I clean them from the ground?", "Often yes, with a soft brush on a pole for low arrays, but roof-mounted panels can be hard to reach safely."],
  ],
  related: ["how-to-clean-a-conservatory-roof", "how-to-remove-moss-from-a-roof", "commercial-roof-cleaning-cost"],
  service: { href: "/services/roof-cleaning", label: "roof cleaning" },
};
