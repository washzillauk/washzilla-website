import type { Post } from "./types";

const bt = "https://buildingtalk.com/saint-gobain-webers-complete-guide-to-render-maintenance-part-one-how-to-clean-render";
const ewi = "https://ewistore.co.uk/en/how-to-clean-monocouche-render-without-damaging-it";
const mh = "https://www.morrishomes.co.uk/wp-content/uploads/2026/03/846843266-_mh-customer-care-leaflet-cleaning-render.pdf";

export const post: Post = {
  slug: "render-cleaning-guide",
  title: "Render cleaning guide: how to clean rendered walls safely",
  metaTitle: "Render Cleaning Guide: Safe Methods for Walls | Washzilla",
  description: "How to clean render: algae and moss treatment, why high pressure is risky, soft washing, testing a patch, and how to clean monocouche and dry dash.",
  excerpt: "Render does not like being blasted. Here is what soft washing is and when to use it.",
  date: "2026-12-17",
  category: "Render",
  hero: "blog/render-cleaning-guide.svg",
  heroAlt: "Washzilla title card: render cleaning guide",
  heroIsPhoto: false,
  quick: "Remove any vegetation, treat the wall with an algae biocide, and rinse with a fan nozzle at the lowest pressure that works. Do not pressure wash cracked or loose render. Test a small patch first and stop if the colour lightens.",
  sections: [
    {
      id: "why",
      h: "Why render goes green",
      blocks: [
        { t: "p", x: "Render is porous and sits in damp, shaded spots, which is exactly what algae wants. The result is green and black streaks, usually worst on north-facing walls and below gutters that leak." },
        { t: "p", x: "It is not just cosmetic. Ignoring it lets the growth bed in, and the more aggressively you try to remove it later, the more you risk the surface itself." },
      ],
    },
    {
      id: "method",
      h: "How to clean render",
      blocks: [
        { t: "ol", items: [
          "**Inspect.** Look for cracks, hollow-sounding patches and loose render. Damaged render should not be pressure washed.",
          "**Remove vegetation.** Brush off ivy, moss and other growth.",
          "**Treat.** Apply an algae biocide to the whole wall, following the label.",
          "**Rinse gently.** Use a fan nozzle, start at the lowest pressure and increase only where needed.",
          "**Check the result when dry**, and repeat treatment if growth returns.",
        ] },
        { t: "p", x: "This follows Weber's render maintenance advice as summarised by [Building Talk](" + bt + "): remove vegetation, treat the whole wall with a biocide cleaner, use a fan action rather than a jet, and never use the highest setting. It also says pressure washing is unsuitable for dry dash finishes." },
        { t: "p", x: "Seriously, the jet is a bad idea on dry dash. Those little stones are not as committed to the wall as they look." },
      ],
    },
    {
      id: "damaged",
      h: "Never pressure wash damaged render",
      blocks: [
        { t: "p", x: "Water pressure can worsen cracks or force moisture behind loose render. A builder's customer care leaflet on [cleaning render](" + mh + ") is a useful example of manufacturer-style advice for homeowners. EWI Pro suggests testing a mild cleaner on a small area and [stopping if the render lightens or shows surface damage](" + ewi + ")." },
        { t: "p", x: "If you see cracks, fix those first. Cleaning a wall with failing render is like power washing a boat with a hole in it." },
      ],
    },
    {
      id: "soft",
      h: "What is soft washing?",
      blocks: [
        { t: "p", x: "Soft washing uses low pressure and the right treatment to kill growth, instead of relying on force. It is the method many professionals favour for render because it works with the surface rather than against it." },
        { t: "table", head: ["", "Soft wash", "High pressure"], rows: [
          ["How it works", "Biocide treatment plus low-pressure rinse", "Force of the water jet"],
          ["Risk to render", "Lower, when done correctly", "Higher: surface damage, water ingress"],
          ["Spores", "Treated", "Often left behind"],
        ] },
        { t: "p", x: "We quote render soft washing as part of our exterior cleaning. Send photos and say whether it is monocouche, dry dash or painted render if you know. See [pressure washing](/services/pressure-washing) for our general approach, and [roof cleaning](/services/roof-cleaning) if the walls and the roof are both due." },
      ],
    },
  ],
  faqs: [
    ["Can you pressure wash render?", "Carefully, if at all. Use a fan nozzle at the lowest effective pressure, and never on cracked, loose or dry dash render."],
    ["What is the best way to clean green render?", "Treat it with an algae biocide, then rinse gently. Soft washing is often the safest approach."],
    ["How do I clean monocouche render?", "Test a mild cleaner on a small patch, treat algae with a biocide and rinse with low pressure. Stop if the colour lightens."],
    ["How often should render be cleaned?", "There is no fixed rule. Many guides suggest roughly once a year or when growth appears."],
    ["Do you clean render in Birmingham?", "Yes. Send photos for a quote."],
  ],
  related: ["how-to-clean-fascias-and-soffits", "gutter-cleaning-cost", "how-to-remove-moss-from-a-roof"],
  service: { href: "/services/pressure-washing", label: "pressure washing" },
};
