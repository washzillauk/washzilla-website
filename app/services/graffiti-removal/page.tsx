import Link from "next/link";
import CommercialServicePage, { commercialMetadata, type CommercialService } from "@/components/CommercialServicePage";

const page: CommercialService = {
  slug: "graffiti-removal",
  name: "Graffiti Removal",
  title: "Graffiti Removal Birmingham for Businesses | Washzilla",
  description: "Graffiti removal in Birmingham for shop fronts, shutters, brick and glass. Send a photo and the location and we usually quote within 24 hours. Free quote.",
  kicker: "Tag gone. Wall boring again.",
  h1: "Graffiti removal in Birmingham",
  intro: "We remove graffiti from shop fronts, shutters, walls and glass for businesses across Birmingham and the West Midlands. Send a photo and the location to get started.",
  proof: "5.0 on Google from 9 reviews · 150+ jobs since 2025",
  hero: { src: "washzilla-commercial-entrance-during-graffiti-removal.webp", alt: "Commercial unit entrance part way through graffiti removal" },
  serviceHeading: "Commercial graffiti removal service",
  service: (
    <>
      <p>One tag likes company. Leave it on your shutter and it tends to collect friends, so quick removal is worth it.</p>
      <p>The surface decides the method. Glass and painted metal often come up well. Brick, stone and render soak paint in, so they need more care and can keep a faint shadow. We test a small area first.</p>
      <p>If the rest of the frontage needs a wash too, see <Link className="underline" href="/services/commercial-exterior-cleaning">commercial exterior cleaning</Link> or <Link className="underline" href="/services/pressure-washing">pressure washing</Link>.</p>
    </>
  ),
  included: ["Surface and paint check", "Small test area", "Remover matched to the surface", "Nearby glass and planting protected", "Before & after photos", "Risk assessment & method statement"],
  problemsHeading: "What we take off",
  problems: ["Spray paint tags", "Marker pen", "Shutters", "Shop windows", "Brick and stone", "Rendered walls"],
  steps: [
    ["Send a photo", "Show us the graffiti, the surface and the location."],
    ["Fixed quote", "We usually reply with a fixed quote within 24 hours."],
    ["Test and remove", "We test a small area, then remove the rest."],
    ["Check", "We check for shadowing and send before and after photos."],
  ],
  table: {
    heading: "Can graffiti be removed from any surface?",
    answer: "Most surfaces can be improved, but results differ. Smooth surfaces such as glass and painted metal are usually the most straightforward. Porous brick, stone and render absorb paint, so a shadow can remain even after careful work.",
    head: ["Surface", "What to expect"],
    rows: [
      ["Glass, tiles, painted metal", "Often comes off well"],
      ["Brick, stone, concrete, render", "Needs care and may leave a shadow"],
      ["Historic buildings", "Get specialist advice before anything is applied"],
    ],
    note: <>More on methods in our <Link className="underline" href="/blog/graffiti-removal-guide">graffiti removal guide</Link>.</>,
  },
  work: {
    heading: "A commercial unit we cleared",
    text: <p>Spray paint and marker across the windows of a commercial unit. Here is the same window before and after.</p>,
    photos: [
      { src: "washzilla-window-graffiti-before.webp", alt: "Commercial unit window covered in spray paint before removal", caption: "Before" },
      { src: "washzilla-commercial-shutter-after-graffiti-removal.webp", alt: "The same commercial unit window after graffiti removal", caption: "After" },
    ],
  },
  benefits: [
    ["Open for business", "Early mornings, evenings and weekends can be arranged."],
    ["Right method", "We match the remover to the surface instead of scrubbing and hoping."],
    ["If it isn't right", "We return. Tell us what was missed and we'll come back to it."],
  ],
  faqs: [
    ["How much does graffiti removal cost?", "It depends on the size, the surface and the type of paint. Send a photo and we usually give a fixed quote within 24 hours."],
    ["How quickly should graffiti be removed?", "As soon as you can. Quick removal can discourage more of it."],
    ["Can you remove graffiti from brick?", "Often, yes. Brick is porous, so we test first and a faint shadow may remain."],
    ["Do I need the owner's permission?", "If you rent the building, check with your landlord or managing agent before work starts."],
    ["Do you cover Wolverhampton and Sutton Coldfield?", "Yes. We cover Birmingham, Wolverhampton, Sutton Coldfield, Coventry, Solihull, Dudley, Walsall and nearby towns."],
    ["Can you do regular visits?", "Yes. Send details of the site and how often it gets hit."],
    ["Do you provide RAMS?", "Yes. We supply risk assessments and method statements for commercial jobs."],
  ],
  guides: ["graffiti-removal-guide", "chewing-gum-removal-for-businesses"],
  others: [
    { href: "/services/commercial-exterior-cleaning", label: "Commercial Exterior" },
    { href: "/services/pressure-washing", label: "Pressure Washing" },
    { href: "/services/commercial-gutter-cleaning", label: "Commercial Gutters" },
    { href: "/services/render-cleaning", label: "Render Cleaning" },
  ],
};

export const metadata = commercialMetadata(page);

export default function GraffitiRemovalPage() {
  return <CommercialServicePage page={page} />;
}
