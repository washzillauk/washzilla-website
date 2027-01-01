import type { Post } from "./types";

const lindab = "https://www.lindab.com/globalassets/commerce/lindabwebproductsdoc/pdf/profile/en/sandwich_panels_maintenance_en.pdf";
const bm = "https://www.bmsteel.co.uk/files/pdf/pdf5782_1178.pdf";

export const post: Post = {
  slug: "how-often-should-cladding-be-cleaned",
  title: "How often should commercial cladding be cleaned?",
  metaTitle: "How Often Should Commercial Cladding Be Cleaned? | Washzilla",
  description: "How often to inspect and clean commercial cladding, what speeds up dirt, why pressure needs care, and what records to keep for your guarantee.",
  excerpt: "Start with your panel maker's guidance and a yearly look. Here is what changes the answer.",
  date: "2027-01-11",
  category: "Commercial",
  hero: "blog/how-often-should-cladding-be-cleaned.svg",
  heroAlt: "Washzilla title card: commercial cladding cleaning",
  heroIsPhoto: false,
  quick: "There is no single interval for all cladding. Inspect it at least yearly and follow your panel maker's guidance, which may ask for more frequent washing. Traffic, trees, shade and pollution shorten the gap. Keep dated records and photos of every visit.",
  sections: [
    {
      id: "often",
      h: "What do manufacturers say about frequency?",
      blocks: [
        { t: "p", x: "Manufacturer guidance differs by product. Lindab, writing about its sandwich panels, says [an annual inspection is required for effective maintenance](" + lindab + "), with washing decided by what you find." },
        { t: "p", x: "A care guide for one composite panel product suggests [cleaning commercial installations every 3 to 6 months](" + bm + ")." },
        { t: "p", x: "Those are two different products, so neither number is a rule for your building. Find out what is on your walls, then read its guide. “Grey and wavy” is not a product code." },
        { t: "table", head: ["If your building has", "Lean towards"], rows: [
          ["A busy road or loading yard alongside", "More frequent washing"],
          ["Trees or shaded north faces", "More frequent checks for algae"],
          ["Canopies or overhangs", "Hand attention where rain cannot reach"],
          ["A clear, open site", "Yearly inspection, clean as needed"],
        ], note: "Our suggested starting points. Your manufacturer's guidance comes first." },
      ],
    },
    {
      id: "rain",
      h: "Doesn't the rain do it for free?",
      blocks: [
        { t: "p", x: "Partly. Lindab says [rain is normally enough to keep a facade clean](" + lindab + "), but that dirt it cannot shift should be washed off, with extra care for sections the rain does not reach." },
        { t: "p", x: "Those sheltered strips under eaves and canopies are where the grime collects. The rest of the wall gets a free wash and acts very smug about it." },
        { t: "p", x: "If your panels already look streaked or green, see [cladding cleaning](/services/cladding-cleaning)." },
      ],
    },
    {
      id: "method",
      h: "How should cladding be washed?",
      blocks: [
        { t: "p", x: "Gently. Lindab recommends a soft brush and water or a water jet, and says [pressure must not exceed 50 bar, with the jet neither too close nor straight at the surface](" + lindab + "). Other products may set other limits." },
        { t: "p", x: "We check the panel type, height, access and drainage, test a small patch, then soft wash. Panels that are already chalking or peeling are pointed out before we start, because washing cannot glue paint back on." },
      ],
    },
    {
      id: "records",
      h: "What records should you keep?",
      blocks: [
        { t: "ol", items: ["The panel manufacturer and product, if known", "The date of each inspection and clean", "Before and after photos", "Damage, corrosion or failed seals noticed", "The method and products used"] },
        { t: "p", x: "Check your coating guarantee, as it may have maintenance conditions. Records are much easier to keep than to invent." },
        { t: "p", x: "Planning the whole site? Read our [2027 commercial cleaning plan](/blog/commercial-exterior-cleaning-plan-2027) or [send us photos](/contact)." },
      ],
    },
  ],
  faqs: [
    ["Can commercial cladding be pressure washed?", "Some can, within the maker's limits. Too much pressure can damage the coating or push water behind panels."],
    ["How much does cladding cleaning cost?", "It depends on area, height, access and how dirty it is, so we quote after seeing it."],
    ["Can you work outside opening hours?", "Yes, early mornings, evenings and weekends."],
    ["Do you provide risk assessments?", "Yes, risk assessments and method statements come with the quote."],
  ],
  related: ["commercial-exterior-cleaning-plan-2027", "commercial-roof-cleaning-cost", "soft-washing-vs-pressure-washing"],
  service: { href: "/services/cladding-cleaning", label: "cladding cleaning" },
};
