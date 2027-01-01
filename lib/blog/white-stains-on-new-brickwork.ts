import type { Post } from "./types";

const wien = "https://www.wienerberger.co.uk/tips-and-advice/brickwork/how-to-clean-bricks.html";

export const post: Post = {
  slug: "white-stains-on-new-brickwork",
  title: "White stains on new brickwork: efflorescence and what to do",
  metaTitle: "White Stains on New Brickwork: Efflorescence Explained",
  description: "White powder on new brickwork is often efflorescence. How to tell it from lime staining, why you should not blast it, and when to get help.",
  excerpt: "New wall, white bloom. Often it leaves by itself, provided nobody panics with a pressure washer.",
  date: "2027-01-11",
  category: "Brickwork",
  hero: "blog/white-stains-on-new-brickwork.svg",
  heroAlt: "Washzilla title card: white stains on brickwork",
  heroIsPhoto: false,
  quick: "A white powdery bloom on new brickwork is often efflorescence: salts drawn to the surface as wet bricks dry. It is generally harmless and weathers away with time. Avoid high pressure washing, which adds water. Lime staining looks similar but needs different treatment.",
  sections: [
    {
      id: "what",
      h: "What is the white powder on brickwork?",
      blocks: [
        { t: "p", x: "It is often efflorescence. Brick maker Wienerberger explains that [water dissolves salts inside the brick and drying draws them to the surface](" + wien + "), where they appear as a white crystalline powder." },
        { t: "p", x: "So the wall is not mouldy and the builder has not dusted it with icing sugar. It got wet and is drying out." },
        { t: "table", head: ["Type", "What to know"], rows: [
          ["Efflorescence", "White powder or bloom, generally temporary"],
          ["Lime staining", "Also white, but a different cause and treatment"],
          ["Mortar smears", "Building residue left on the brick face"],
        ], note: "Efflorescence and lime staining as described by [Wienerberger](" + wien + ")." },
      ],
    },
    {
      id: "do",
      h: "Should you clean it off?",
      blocks: [
        { t: "p", x: "Usually wait first. Wienerberger says efflorescence is [generally harmless and temporary and should weather away](" + wien + "). You can help with a gentle spray that imitates rain." },
        { t: "p", x: "Do not blast it. The same guide says [high-pressure hoses should not be used](" + wien + "), because soaking the brickwork brings more salts to the surface. It is the rare stain that gets worse the harder you fight it." },
        { t: "p", x: "Never use a wire brush either. Wienerberger warns that [wire brushes and metal tools can damage the brick face](" + wien + ")." },
      ],
    },
    {
      id: "help",
      h: "When should you get help?",
      blocks: [
        { t: "p", x: "Get help when the mark does not behave like a temporary bloom. Talk to the builder or brick maker if:" },
        { t: "ul", items: ["It keeps returning in the same place.", "It is hard and crusted rather than powdery.", "There are mortar smears across the faces.", "Bricks or joints look damaged, or there is damp indoors."] },
        { t: "p", x: "Returning salts can mean water is getting in somewhere. Cleaning the face will not fix a leak, however shiny the result." },
      ],
    },
    {
      id: "builders",
      h: "What about post-build cleans?",
      blocks: [
        { t: "p", x: "Post-build cleaning should start by identifying each stain. Mortar residue, lime and salts are not removed the same way, and acid used on the wrong brick can leave lasting marks." },
        { t: "p", x: "We quote brickwork cleans after seeing photos or the site, and test a small area first. Builders and developers can see [construction cleaning](/services/commercial-exterior-cleaning/construction), or simply [send us a photo](/contact)." },
        { t: "p", x: "Tell us the brick make and when it was laid, if you know. Handover dates have a habit of arriving early." },
      ],
    },
  ],
  faqs: [
    ["Will efflorescence go away on its own?", "It generally weathers away with time. How long depends on the wall and the weather."],
    ["Can I pressure wash efflorescence?", "No. Extra water can bring more salts to the surface, and high pressure can damage brick and mortar."],
    ["Is efflorescence damp?", "It shows that water has moved through the brick. If it keeps returning, look for the source of the water."],
    ["Do you clean new brickwork?", "Yes, after checking what the stain is and testing a small area."],
  ],
  related: ["soft-washing-vs-pressure-washing", "render-cleaning-guide", "how-often-should-cladding-be-cleaned"],
  service: { href: "/services/commercial-exterior-cleaning", label: "commercial exterior cleaning" },
};
