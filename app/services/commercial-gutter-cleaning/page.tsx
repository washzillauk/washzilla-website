import Link from "next/link";
import CommercialServicePage, { commercialMetadata, type CommercialService } from "@/components/CommercialServicePage";

const page: CommercialService = {
  slug: "commercial-gutter-cleaning",
  name: "Commercial Gutter Cleaning",
  title: "Commercial Gutter Cleaning in Birmingham | Washzilla",
  description: "Commercial gutter cleaning in Birmingham and the West Midlands for shops, offices and industrial units. Cleared from the ground up to 3 storeys. Free quote.",
  kicker: "Less overflow. Fewer buckets.",
  h1: "Commercial gutter cleaning in Birmingham",
  intro: "We clear blocked gutters on shops, offices and industrial units across Birmingham and the West Midlands. Most runs up to 3 storeys are cleared from the ground.",
  proof: "5.0 on Google from 9 reviews · 150+ jobs since 2025",
  hero: { src: "washzilla-clean-roof-with-guttering-along-the-eaves.webp", alt: "Clean roof with clear guttering along the eaves" },
  stock: [
    { src: "stock-dripping-gutter.webp", alt: "Stock photo of water dripping from a gutter", caption: "a gutter that has stopped doing its job" },
    { src: "stock-leaves-on-roof.webp", alt: "Stock photo of fallen leaves collected on a roof", caption: "leaves waiting to become a blockage" },
  ],
  serviceHeading: "Commercial and industrial gutter cleaning",
  service: (
    <>
      <p>A blocked commercial gutter doesn&apos;t send a polite email first. It overflows down the wall, over the entrance, and usually on the day you have visitors.</p>
      <p>We empty the gutters, check the outlets and downpipes, and show you photos of what we found. High-reach gutter vacuums mean no ladders against your walls on most jobs. Where a building needs scaffolding or a cherry picker, we say so in the quote.</p>
      <p>Got a roof that feeds the problem? Add <Link className="underline" href="/services/commercial-roof-cleaning">commercial roof cleaning</Link>, or book the whole outside through <Link className="underline" href="/services/commercial-exterior-cleaning">commercial exterior cleaning</Link>.</p>
    </>
  ),
  included: ["Gutters emptied", "Outlets and downpipes checked", "Before & after photos", "Risk assessment & method statement", "Notes on any damage we spot", "Repeat visits on a schedule if you want them"],
  problemsHeading: "What a blocked gutter does",
  problems: ["Water over entrances", "Stained walls and cladding", "Damp getting in", "Plants growing in the run", "Blocked downpipes", "Ponding on flat roofs"],
  steps: [
    ["Send photos", "Tell us the building, the height and where it overflows. Bigger sites get a visit."],
    ["Fixed quote", "We usually reply with a fixed quote within 24 hours."],
    ["Clear", "We clear the runs, mostly from the ground, and check the outlets."],
    ["Report", "You get before and after photos to pass to your landlord or facilities team."],
  ],
  table: {
    heading: "How often should commercial gutters be cleaned?",
    answer: "Once or twice a year is a sensible start for a small unit with few trees. Flat roofs, large roof areas and sites near trees need more visits, and a check after heavy leaf fall. No single rule fits every building, so adjust the schedule after the first clean.",
    head: ["Your site", "Where to start"],
    rows: [
      ["Small unit, few trees", "Once or twice a year"],
      ["Flat roof or trees nearby", "Several times a year, plus a check after leaf fall"],
      ["Large retail or industrial roof", "A planned schedule, adjusted after the first year"],
    ],
    note: <>Starting points only. More detail in our guide to <Link className="underline" href="/blog/commercial-gutter-cleaning">how often commercial gutters need cleaning</Link>.</>,
  },
  work: {
    heading: "Roof and gutter work on homes",
    text: <p>The photos below are from work on homes. The method is the same on a low commercial building, just with more gutter to enjoy.</p>,
    photos: [
      { src: "washzilla-clean-porch-roof-and-gutter-line.webp", alt: "Porch roof and gutter line after cleaning", caption: "Porch roof and gutter line" },
      { src: "washzilla-clean-tiled-roof-from-the-eaves.webp", alt: "Tiled roof seen from the eaves after cleaning", caption: "Roof seen from the eaves" },
    ],
    quote: { text: "Joshua was hired to clean my roof and guttering. It was an excellent job.", by: "Jules Meakin, Google review" },
  },
  benefits: [
    ["Feet on the ground", "Clearing from the ground keeps people off ladders outside your building."],
    ["Proof you can forward", "Before and after photos answer the question of whether it was done."],
    ["If it isn't right", "We return. Tell us what was missed and we'll come back to it."],
  ],
  faqs: [
    ["How much does commercial gutter cleaning cost?", "It depends on the length of gutter, the height and the access. Send photos and we usually give a fixed quote within 24 hours."],
    ["How high can you reach?", "From the ground we clear gutters up to 3 storeys. Taller or awkward buildings may need scaffolding or a cherry picker."],
    ["Do you clean industrial gutters?", "Yes. We quote industrial and warehouse gutters, usually after a site visit."],
    ["Can you work outside opening hours?", "Yes. Early mornings, evenings and weekends can be arranged."],
    ["Do you offer contract gutter cleaning?", "Yes. We can visit on a schedule that suits your roof and the trees around it."],
    ["Which areas do you cover?", "Birmingham, Wolverhampton, Coventry, Solihull, Dudley, Walsall and nearby towns."],
    ["Do you provide RAMS?", "Yes. We supply risk assessments and method statements for commercial jobs."],
  ],
  guides: ["commercial-gutter-cleaning", "signs-your-gutters-are-blocked", "gutter-cleaning-cost"],
  others: [
    { href: "/services/commercial-roof-cleaning", label: "Commercial Roof Cleaning" },
    { href: "/services/commercial-exterior-cleaning", label: "Commercial Exterior" },
    { href: "/services/gutter-cleaning", label: "Home Gutter Cleaning" },
    { href: "/services/graffiti-removal", label: "Graffiti Removal" },
  ],
};

export const metadata = commercialMetadata(page);

export default function CommercialGutterCleaningPage() {
  return <CommercialServicePage page={page} />;
}
