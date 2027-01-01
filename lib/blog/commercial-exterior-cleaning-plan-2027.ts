import type { Post } from "./types";

const hse = "https://www.hse.gov.uk/slips/employers.htm";
const govuk = "https://www.gov.uk/guidance/pollution-prevention-for-businesses";
const angus = "https://www.angus.gov.uk/sites/default/files/2019-09/Checklist%20for%20Maintaining%20Your%20Building.pdf";

export const post: Post = {
  slug: "commercial-exterior-cleaning-plan-2027",
  title: "Commercial exterior cleaning: how to plan your 2027 schedule",
  metaTitle: "Commercial Exterior Cleaning Plan 2027: What to Book When",
  description: "Plan commercial exterior cleaning for 2027: a quarter-by-quarter schedule for paths, gutters, roofs and car parks, plus what to ask your contractor.",
  excerpt: "A quarter-by-quarter plan for paths, gutters, roofs and car parks, so nothing gets booked in a panic.",
  date: "2027-01-01",
  category: "Commercial",
  hero: "washzilla-marked-commercial-entrance.webp",
  heroAlt: "Commercial entrance marked with graffiti and grime",
  heroIsPhoto: true,
  quick: "Plan commercial exterior cleaning by risk. Check walkways and drainage early in the year, book roofs and render for spring to autumn, clear gutters after leaf fall, and handle graffiti and spills as they happen. Review the schedule with photos after each visit.",
  sections: [
    {
      id: "why",
      h: "Why plan exterior cleaning for the whole year?",
      blocks: [
        { t: "p", x: "A yearly plan stops cleaning being something you only buy after a complaint. It also helps with duties you already have. The HSE says employers must [assess risks, including slips and trips, and act where necessary](" + hse + ")." },
        { t: "p", x: "The HSE also warns that [a good floor allowed to become engrained with contamination will soon turn into a slip risk](" + hse + "). That is written about workplaces generally, and a green path to your front door is a fine candidate." },
        { t: "p", x: "January is a good time to sort it. The budget is fresh, the diary is open, and nobody has yet emailed you a photo of the bin store with the subject line “URGENT”." },
      ],
    },
    {
      id: "calendar",
      h: "What should you book each quarter in 2027?",
      blocks: [
        { t: "table", head: ["When", "Job", "Why then"], rows: [
          ["January to March", "Site walk, photos, drain plan, slippery paths treated", "Find problems and set the budget"],
          ["April to June", "Roofs, render, cladding, car parks", "Better weather for treatments and drying"],
          ["July to September", "Schools in holidays, outdoor seating, deep cleans", "Quieter sites and long daylight"],
          ["October to December", "Gutters after leaf fall, walkways before frost", "Blockages and green surfaces bite in wet months"],
          ["Any time", "Graffiti, spills, gum at entrances", "Waiting rarely improves them"],
        ], note: "Our suggested starting point, not a legal requirement. Your site, footfall and trees decide the real frequency." },
        { t: "p", x: "Easter Sunday falls on 28 March in 2027, so anything you want spotless for the spring rush needs a March slot, and March slots need a February phone call." },
        { t: "p", x: "For gutters, a council checklist lists [cleaning as an annual task](" + angus + "). Flat roofs and tree-lined sites may need more, as we cover in [commercial gutter cleaning](/blog/commercial-gutter-cleaning)." },
      ],
    },
    {
      id: "water",
      h: "Where will the wash water go?",
      blocks: [
        { t: "p", x: "Wash water is your business as well as your cleaner's. GOV.UK says [surface water drains discharge directly to the environment](" + govuk + "), and contaminated water from business activities must go to the foul drain with permission, be recycled, or be removed by a registered waste carrier." },
        { t: "p", x: "The same guidance tells businesses to [make a drain plan](" + govuk + "). Find yours before the first visit. “I think it's the one by the skip” is not a drain plan, although it is very popular." },
        { t: "img", src: "washzilla-clean-stone-courtyard-paving.webp", alt: "Clean stone courtyard with steps and railings", cap: "Courtyards, steps and entrances are the places to put first on the list." },
      ],
    },
    {
      id: "contractor",
      h: "What should you ask a cleaning contractor?",
      blocks: [
        { t: "ol", items: ["Can we see a risk assessment and method statement before you start?", "Please send your insurance documents. Do they cover this kind of work?", "How will you keep staff, customers and residents clear?", "How will you handle run-off and drains?", "Will we get before and after photos of every visit?"] },
        { t: "p", x: "Ask for documents rather than promises, and read them. That applies to every contractor, us included." },
        { t: "p", x: "We provide risk assessments and method statements for commercial jobs, and we work early mornings, evenings and weekends. See [commercial exterior cleaning](/services/commercial-exterior-cleaning) for what we cover." },
      ],
    },
    {
      id: "budget",
      h: "How do you keep the cost predictable?",
      blocks: [
        { t: "p", x: "Predictable cost comes from a fixed scope. List the areas, set the frequency for each, and agree what counts as an extra call-out. Then price the year instead of each emergency." },
        { t: "p", x: "Group jobs that share access or equipment, such as gutters with roof checks, so you pay for set-up once. Then review after the first year: if an area is still clean, visit less, and if it is green in eight weeks, visit more." },
        { t: "p", x: "Want a plan for your site? [Send us photos and a list of areas](/contact) and we will quote it." },
      ],
    },
  ],
  faqs: [
    ["How often should commercial premises be cleaned outside?", "It depends on footfall, shade, trees and surfaces. Start with a risk-based schedule and adjust it from what the visit photos show."],
    ["Is exterior cleaning a legal requirement?", "We are not aware of a rule that sets a cleaning date. Employers do have a duty to assess slip risks and act where needed."],
    ["Can you work outside business hours?", "Yes. Early mornings, evenings and weekends are available."],
    ["Do you offer regular contracts?", "Yes. Weekly, monthly or quarterly maintenance schedules can be quoted."],
  ],
  related: ["commercial-gutter-cleaning", "commercial-roof-cleaning-cost", "chewing-gum-removal-for-businesses"],
  service: { href: "/services/commercial-exterior-cleaning", label: "commercial exterior cleaning" },
};
