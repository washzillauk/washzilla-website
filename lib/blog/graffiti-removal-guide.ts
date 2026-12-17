import type { Post } from "./types";

const bristol = "https://www.bristol.gov.uk/crime-emergencies/guide-to-tackling-graffiti";
const wands = "https://www.wandsworth.gov.uk/street-care-and-cleaning/graffiti";
const spel = "https://www.spelthorne.gov.uk/page/1118/graffiti";
const he = "https://historicengland.org.uk/images-books/publications/graffiti-on-historic-buildings/heag288-graffiti-historic-buildings";
const cov = "https://coventry.gov.uk/graffiti";

export const post: Post = {
  slug: "graffiti-removal-guide",
  title: "Graffiti removal: how to get it off brick, shutters and glass",
  metaTitle: "Graffiti Removal Guide: Brick, Shutters & Glass | Washzilla",
  description: "Graffiti removal guide for businesses: why speed matters, how porous brick differs from smooth surfaces, what councils say, and when to call a professional.",
  excerpt: "Fast removal stops repeat tagging, but brick and other porous surfaces need a careful hand.",
  date: "2026-12-17",
  category: "Commercial",
  hero: "washzilla-graffiti-on-commercial-shutters.webp",
  heroAlt: "Graffiti on a commercial unit's boarded window before removal",
  heroIsPhoto: true,
  quick: "Remove it quickly, because [Bristol City Council advises](" + bristol + ") that removal within the first 24 hours is the best way to stop it happening again. Smooth surfaces often scrub off; porous brick and historic surfaces need a careful, specialist approach.",
  sections: [
    {
      id: "speed",
      h: "Why speed matters",
      blocks: [
        { t: "p", x: "Graffiti is an invitation. Leave a tag and it gets company; remove it fast and the wall becomes boring, which is the goal." },
        { t: "p", x: "Bristol says quick removal, within the first 24 hours if possible, is the best way to prevent a repeat. Councils usually prioritise offensive graffiti: [Wandsworth aims for 24 hours](" + wands + ") on offensive graffiti and seven days for other graffiti." },
        { t: "p", x: "If it is your property, you do not need to wait for a council. Call a specialist." },
      ],
    },
    {
      id: "surface",
      h: "Surface decides the method",
      blocks: [
        { t: "table", head: ["Surface", "What to expect"], rows: [
          ["Smooth, non-porous (glass, tiles, painted metal)", "Often removed with the right solvent or strong detergent and scrubbing"],
          ["Brick, stone, render, concrete (porous)", "Paint soaks in, so removal needs care and may leave a shadow"],
          ["Historic buildings", "Complex; seek specialist advice before anything is applied"],
        ], note: "Sources: [Spelthorne Council](" + spel + ") and [Historic England](" + he + ")." },
        { t: "p", x: "Spelthorne notes that non-porous surfaces such as masonry paint and tiles can often be scrubbed with a strong detergent. For brick and other porous surfaces the picture changes, and Historic England says removal can be a complex operation depending on the surface and its condition." },
        { t: "p", x: "A DIY scrub with the wrong product on brick is how a spray-painted wall becomes a spray-painted wall with a bleached patch, which is worse. Do not guess on a porous surface." },
        { t: "img", src: "washzilla-commercial-shutter-after-graffiti-removal.webp", alt: "Commercial unit window after graffiti removal", cap: "The same window after removal. This was a commercial retail unit job." },
      ],
    },
    {
      id: "steps",
      h: "What professional removal involves",
      blocks: [
        { t: "ol", items: ["Identify the surface and the paint type.", "Test a small area to check how the surface reacts.", "Apply a remover suited to the surface and dwell time.", "Agitate and rinse, or use another method suited to the surface.", "Check for shadowing and repeat if needed.", "Protect surrounding surfaces, glass and planting throughout."] },
        { t: "p", x: "We have cleared graffiti from commercial units in the West Midlands, and it is an urgent-job favourite because speed counts. Ask about [commercial exterior cleaning](/services/commercial-exterior-cleaning)." },
      ],
    },
    {
      id: "report",
      h: "Report it, too",
      blocks: [
        { t: "p", x: "Many councils run graffiti reporting pages, for example [Coventry's](" + cov + "). Some will remove it from public land, and some make removal from private property conditional on the owner's permission, so check which applies. Take photos before removal in case you need them." },
        { t: "p", x: "For other commercial work, see [car park cleaning](/blog/car-park-cleaning) and [commercial roof cleaning cost](/blog/commercial-roof-cleaning-cost)." },
      ],
    },
  ],
  faqs: [
    ["How do you remove graffiti from brick?", "Carefully. Brick is porous, so the method depends on the paint and brick type. Professionals test first and may use specialist techniques."],
    ["How quickly should graffiti be removed?", "As soon as possible. Councils such as Bristol say removal within 24 hours is the best way to deter repeats."],
    ["Can graffiti be removed from glass?", "Often yes, because glass is non-porous, but the method must avoid scratching it."],
    ["Will removal leave a mark?", "On porous surfaces it can leave a shadow, depending on the paint, surface and method."],
    ["Do you remove graffiti in Birmingham?", "Yes. Send photos and the location."],
  ],
  related: ["car-park-cleaning", "commercial-roof-cleaning-cost", "render-cleaning-guide"],
  service: { href: "/services/commercial-exterior-cleaning", label: "commercial exterior cleaning" },
};
