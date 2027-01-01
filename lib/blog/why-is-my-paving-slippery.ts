import type { Post } from "./types";

const hse = "https://www.hse.gov.uk/slips/employers.htm";
const env = "https://hse.gov.uk/slips/environment.htm";
const faq = "https://www.hse.gov.uk/slips/faq.htm";
const eccl = "https://www.ecclesiastical.com/media/3zsfdqh3/slips-and-trips-guidance.pdf";

export const post: Post = {
  slug: "why-is-my-paving-slippery",
  title: "Why is my paving slippery? Green algae, moss and how to fix it",
  metaTitle: "Why Is My Paving Slippery? Algae, Moss and How to Fix It",
  description: "Green, slippery paving and steps: what causes it, what to do today, how to clean and treat it, and what businesses need to think about.",
  excerpt: "That green film is more than an eyesore. What causes it, what to do today, and how to stop the ice-rink effect.",
  date: "2027-01-01",
  category: "Patios and paths",
  hero: "washzilla-garden-paving-with-algae-growth.webp",
  heroAlt: "Garden paving covered in green algae",
  heroIsPhoto: true,
  quick: "Paving usually turns slippery when algae, moss or wet leaves build up on a damp, shaded surface. Keep off the worst patches, clear loose debris, then clean and treat the area. Fixing poor drainage and cutting back shade helps slow it coming back.",
  sections: [
    {
      id: "cause",
      h: "What makes paving and steps slippery?",
      blocks: [
        { t: "p", x: "Slippery paving is usually a thin layer of something between your shoe and the slab. Insurer Ecclesiastical lists [growth of algae or moss on pathways](" + eccl + ") as an outdoor slip hazard, alongside poor drainage and wet leaves." },
        { t: "p", x: "Water alone can be enough on the wrong surface. The HSE says [rainwater on a smooth surface, inside or outside, may create a slip hazard](" + env + "). Add a green film and your back step starts auditioning as a water slide." },
        { t: "ul", items: ["**Shade:** north-facing gardens and side passages stay damp.", "**Poor drainage:** puddles that sit give growth a head start.", "**Leaves:** they trap moisture and rot into the surface.", "**Smooth slabs:** less grip when wet, clean or not."] },
      ],
    },
    {
      id: "today",
      h: "What should you do today?",
      blocks: [
        { t: "ol", items: ["Use another route if you can, or block off the worst part.", "Sweep off leaves and loose moss.", "Put a light on dark steps and check handrails.", "Tell visitors, especially anyone unsteady on their feet.", "Book or plan a proper clean."] },
        { t: "p", x: "Do not try to fix a frosty, slimy step with a bucket of water. You will simply have a colder, wetter version of the same problem, plus a bucket to trip over." },
        { t: "img", src: "washzilla-garden-steps-with-moss-growth.webp", alt: "Garden steps with moss and algae", cap: "Steps are the first place to deal with: a slip there has further to go." },
      ],
    },
    {
      id: "fix",
      h: "How do you clean slippery paving properly?",
      blocks: [
        { t: "p", x: "Cleaning slippery paving takes two parts: remove what is there, then treat what is left. Washing alone can look wonderful and turn green again sooner than you would like." },
        { t: "p", x: "We choose the pressure for the surface, clean evenly with a surface cleaner where it suits, rinse, and apply a biocide. Sandstone and porcelain need different handling, covered in [how to clean patio slabs](/blog/how-to-clean-patio-slabs)." },
        { t: "p", x: "Prefer not to spend Saturday doing it? See [patio cleaning](/services/patio-cleaning) and send us a photo of the green bit. We have seen greener. Probably." },
        { t: "img", src: "washzilla-clean-garden-paving-and-steps.webp", alt: "The same garden paving after cleaning, free of algae", cap: "Garden paving after a clean: same slabs, no green coat." },
        { t: "quote", x: "Really pleased with the work Josh and his team have done on our driveway. The transformation is amazing, and we couldn’t be happier with the result! Would definitely recommend them. Thank you again! 😊", by: "Bianca Taylor, Google review" },
      ],
    },
    {
      id: "business",
      h: "What if the slippery path is at a business?",
      blocks: [
        { t: "p", x: "A business has duties as well as a dirty path. The HSE says employers are required to [assess slip and trip risks and act where necessary](" + hse + "). Record what you found, what you did and when you will check again." },
        { t: "p", x: "Be careful with quick promises about anti-slip coatings or etching. The HSE advises being [wary of products claiming to change slip resistance without changing the appearance](" + faq + ")." },
        { t: "p", x: "Cleaning removes contamination. It cannot turn a very smooth slab into a grippy one, so if a clean surface is still slippery when wet, take advice on the surface itself. For sites with vulnerable visitors, see our [care home cleaning](/services/commercial-exterior-cleaning/care-homes)." },
      ],
    },
  ],
  faqs: [
    ["Why is my patio green and slippery in winter?", "Winter brings damp, shade and slow drying, which suit algae and moss."],
    ["Will pressure washing stop paving being slippery?", "It removes the growth that is there. Treatment and better drainage help slow it returning."],
    ["Can I just use bleach on green paving?", "We would be careful. It can harm plants and may mark some stone. Check the product label and your paving supplier's advice."],
    ["How much does patio cleaning cost?", "It depends on size and condition. Our minimum job is £150. See [driveway and patio cleaning cost](/blog/driveway-and-patio-cleaning-cost) for guidance."],
  ],
  related: ["how-to-clean-patio-slabs", "driveway-and-patio-cleaning-cost", "soft-washing-vs-pressure-washing"],
  service: { href: "/services/patio-cleaning", label: "patio cleaning" },
};
