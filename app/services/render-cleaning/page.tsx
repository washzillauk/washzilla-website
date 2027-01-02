import Link from "next/link";
import CommercialServicePage, { commercialMetadata, type CommercialService } from "@/components/CommercialServicePage";

const page: CommercialService = {
  slug: "render-cleaning",
  name: "Render Cleaning",
  title: "Render Cleaning & Soft Washing Birmingham | Washzilla",
  description: "Render cleaning in Birmingham for homes and businesses. A soft wash treats algae and black streaks without blasting your walls. Send photos for a free quote.",
  kicker: "Chemistry before pressure.",
  h1: "Render cleaning and soft washing in Birmingham",
  intro: "We clean rendered walls on homes and commercial buildings across Birmingham and the West Midlands. A treatment does the hard work, then a low-pressure rinse.",
  proof: "5.0 on Google from 9 reviews · 150+ jobs since 2025",
  hero: { src: "washzilla-zilla-truck-on-a-residential-job.webp", alt: "The Washzilla Zilla Truck on a residential job" },
  stock: [
    { src: "stock-white-rendered-house.webp", alt: "Stock photo of a modern white rendered house", caption: "white render on a modern home" },
    { src: "stock-white-rendered-townhouse.webp", alt: "Stock photo of a white rendered townhouse", caption: "a rendered period frontage" },
  ],
  serviceHeading: "Soft wash render cleaning",
  service: (
    <>
      <p>Green and black streaks on render are usually living growth. Blast it hard and you can damage the wall while leaving the spores behind to throw a comeback party.</p>
      <p>A softwash treats the growth first, gives it dwell time, then rinses gently. We check the wall before we start, and we tell you if cracks or loose render need repairing first. We clean render, we don&apos;t repair it.</p>
      <p>Roof looking green too? See <Link className="underline" href="/services/roof-cleaning">roof cleaning</Link>. For business premises, see <Link className="underline" href="/services/commercial-exterior-cleaning">commercial exterior cleaning</Link> and <Link className="underline" href="/services/cladding-cleaning">cladding cleaning</Link>.</p>
    </>
  ),
  included: ["Wall condition check", "Test patch", "Biocide soft wash", "Low-pressure rinse", "Before & after photos", "Risk assessment & method statement"],
  problemsHeading: "What shows up on render",
  problems: ["Green algae", "Black streaks", "Lichen spots", "Marks below gutters", "Shaded north walls", "Dull, tired walls"],
  steps: [
    ["Inspect", "We look for cracks, loose patches and the type of render."],
    ["Treat", "We apply the treatment and let it dwell."],
    ["Rinse", "A gentle, low-pressure rinse. No blasting."],
    ["Check", "You get before and after photos. Some growth keeps fading after we leave."],
  ],
  table: {
    heading: "Is soft washing better than pressure washing for render?",
    answer: "Usually, yes. Soft washing relies on a treatment and a low-pressure rinse, so there is less force on the wall. High pressure can mark render, open up cracks and push water behind loose patches.",
    head: ["", "Soft wash", "High pressure"],
    rows: [
      ["How it works", "Treatment, dwell time, gentle rinse", "Force of the water jet"],
      ["Risk to render", "Lower when done properly", "Surface damage and water getting in"],
      ["Growth", "Treated", "Can be left behind"],
    ],
    note: <>Read the full <Link className="underline" href="/blog/render-cleaning-guide">render cleaning guide</Link> for monocouche and dry dash.</>,
  },
  work: {
    heading: "The same chemistry-first approach",
    text: <p>We don&apos;t blast dirt. We neutralise biological contamination. That is how we treat roofs, and it is how we treat render.</p>,
    photos: [
      { src: "washzilla-chemistry-at-work.jpg", alt: "Applying treatment to a block paving driveway", caption: "Treatment going on a driveway", width: 933, height: 1600 },
    ],
    quote: { text: "The house looks great and the service was top-notch from start to finish.", by: "Anam Baig, Google review" },
  },
  benefits: [
    ["Gentle on walls", "Low pressure means less risk to the render than a jet wash."],
    ["Treats the growth", "The treatment goes after the growth itself, not only the colour."],
    ["If it isn't right", "We return. Tell us what was missed and we'll come back to it."],
  ],
  faqs: [
    ["How much does render cleaning cost?", "The price depends on the size of the walls, the access and how much growth there is. Send photos and we usually give a fixed quote within 24 hours."],
    ["Can you clean K Rend?", "Yes. K Rend and other coloured renders suit a soft wash. We check the wall and test a patch first."],
    ["Do you clean commercial render?", "Yes. We quote render on shops, offices, care homes and other business premises."],
    ["Will it remove every mark?", "Not always. Rust, paint and some old stains may not shift, and we'll tell you if we think so."],
    ["Do you need to use scaffolding?", "Not always. Scaffolding or a cherry picker is used when a building needs it, and we say so in the quote."],
    ["Do you offer render cleaning near me?", "We're based in Rubery and cover Birmingham, Wolverhampton, Coventry, Solihull, Dudley, Walsall and nearby towns."],
    ["Do you provide RAMS?", "Yes. We supply risk assessments and method statements for commercial jobs."],
  ],
  guides: ["render-cleaning-guide", "soft-washing-vs-pressure-washing", "how-to-clean-fascias-and-soffits"],
  others: [
    { href: "/services/roof-cleaning", label: "Roof Cleaning" },
    { href: "/services/pressure-washing", label: "Pressure Washing" },
    { href: "/services/cladding-cleaning", label: "Cladding Cleaning" },
    { href: "/services/commercial-exterior-cleaning", label: "Commercial Exterior" },
  ],
};

export const metadata = commercialMetadata(page);

export default function RenderCleaningPage() {
  return <CommercialServicePage page={page} />;
}
