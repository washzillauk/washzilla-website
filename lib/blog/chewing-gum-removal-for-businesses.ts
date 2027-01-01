import type { Post } from "./types";

const gum = "https://www.gov.uk/government/news/more-than-12m-funding-for-councils-to-clean-up-chewing-gum-from-our-streets";
const govuk = "https://www.gov.uk/guidance/pollution-prevention-for-businesses";

export const post: Post = {
  slug: "chewing-gum-removal-for-businesses",
  title: "Chewing gum removal for shop fronts and forecourts",
  metaTitle: "Chewing Gum Removal for Shop Fronts and Forecourts",
  description: "Chewing gum removal for shops, pubs and forecourts: methods compared, why hot water helps, what to expect from old marks, and how to cut repeat mess.",
  excerpt: "Those black discs by your door are old gum. How it comes off, what stays behind, and how to get less of it.",
  date: "2027-01-01",
  category: "Commercial",
  hero: "blog/chewing-gum-removal-for-businesses.svg",
  heroAlt: "Washzilla title card: chewing gum removal",
  heroIsPhoto: false,
  quick: "Chewing gum is usually lifted with heat, such as hot water pressure washing or steam. Freezing works on small, fresh blobs. Old gum can leave a faint mark even after removal. Test the surface first, collect the residue, and keep it out of drains.",
  sections: [
    {
      id: "problem",
      h: "Why does gum matter outside a business?",
      blocks: [
        { t: "p", x: "Gum matters because customers see the pavement before they see your counter. Keep Britain Tidy figures quoted by government put [gum staining on around 77% of England's streets and 99% of retail sites](" + gum + "). The same release estimates councils spend around £7 million a year clearing it in the UK." },
        { t: "p", x: "So you are not alone. You are, however, the one whose doorway it is on." },
        { t: "p", x: "Check who owns the ground before you book anything. A forecourt or private walkway is usually the occupier's or landlord's to look after, while a public pavement may be the council's. Your lease should say." },
      ],
    },
    {
      id: "methods",
      h: "Which gum removal method works best?",
      blocks: [
        { t: "table", head: ["Method", "Good for", "Limits"], rows: [
          ["Scraper", "A few fresh pieces on hard, sound ground", "Slow, and can scratch"],
          ["Freeze spray, then scrape", "Small blobs and delicate spots", "One piece at a time"],
          ["Hot water pressure washing", "Forecourts and larger areas", "Water run-off must be managed"],
          ["Steam", "Targeted removal with little water", "Slower over big areas"],
        ] },
        { t: "p", x: "We use hot water pressure washing, because heat softens what cold water merely rinses politely. Picture washing a roasting tin in cold water, then imagine the tin has been walked on since 2022." },
        { t: "p", x: "Surfaces differ. Tarmac, sealed paving and soft stone do not all like heat and pressure, so a test patch comes first. If you have a forecourt full of black dots, [send us a photo](/contact) and we will tell you what we would try." },
      ],
    },
    {
      id: "expect",
      h: "Will every mark disappear?",
      blocks: [
        { t: "p", x: "Not always. The gum itself can usually be lifted, but very old pieces can leave a shadow where the surface underneath has aged differently. Old stains may fade rather than vanish, and we would rather say so before than after." },
        { t: "p", x: "A cleaned patch can also look brighter than its surroundings. Cleaning the whole area, not just the dots, avoids a forecourt that looks like it has been spot-treated by a very thorough leopard." },
      ],
    },
    {
      id: "drains",
      h: "What about residue and drains?",
      blocks: [
        { t: "p", x: "Lifted gum and dirty water need somewhere proper to go. GOV.UK tells businesses [never to put fats, oil, grease or solid items down drains](" + govuk + "), and warns that surface water drains discharge directly to the environment." },
        { t: "p", x: "Ask your contractor to collect solids and explain their plan for run-off. “It goes down that grate” is an answer, just not a good one." },
      ],
    },
    {
      id: "less",
      h: "How can you get less gum next time?",
      blocks: [
        { t: "ul", items: ["Put a bin where people pause: doors, queues and smoking areas.", "Add a short, friendly sign near the bin.", "Deal with fresh gum quickly, before it is trodden flat.", "Include gum in your regular exterior clean instead of waiting for a speckled carpet."] },
        { t: "p", x: "Government reports that councils combining cleaning with gum litter signs saw [reductions of up to 80% in the first two months](" + gum + "). Your results may differ, but clean ground plus a nearby bin is a sensible place to start." },
        { t: "p", x: "We clean shop fronts, drive-thru lanes and beer gardens before opening or after close. See [restaurant and pub cleaning](/services/commercial-exterior-cleaning/restaurants) or [commercial exterior cleaning](/services/commercial-exterior-cleaning)." },
      ],
    },
  ],
  faqs: [
    ["Does a pressure washer remove chewing gum?", "Hot water under pressure works far better than cold. Cold water alone often leaves gum behind."],
    ["Can gum removal damage paving?", "Too much heat or pressure can damage some surfaces, which is why a test patch matters."],
    ["Can you remove gum outside opening hours?", "Yes. We work evenings, early mornings and weekends."],
    ["How much does gum removal cost?", "It depends on the area, the surface and how much gum there is. Our minimum job is £150 and we quote from photos or a site visit."],
  ],
  related: ["commercial-exterior-cleaning-plan-2027", "car-park-cleaning", "graffiti-removal-guide"],
  service: { href: "/services/commercial-exterior-cleaning", label: "commercial exterior cleaning" },
};
