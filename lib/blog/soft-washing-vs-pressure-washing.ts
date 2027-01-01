import type { Post } from "./types";

const nfrc = "https://www.nfrc.co.uk/asset/573FB9FB%2DCF9D%2D4C29%2DAEB33A069570EEE5";
const marleyClay = "https://cm.marley.co.uk/support/latest/how-to-clean-clay-roof-tiles";
const wien = "https://www.wienerberger.co.uk/tips-and-advice/roofing/how-to-clean-roof-tiles.html";
const govuk = "https://www.gov.uk/guidance/pollution-prevention-for-businesses";

export const post: Post = {
  slug: "soft-washing-vs-pressure-washing",
  title: "Soft washing vs pressure washing: which does your property need?",
  metaTitle: "Soft Washing vs Pressure Washing: Which Do You Need?",
  description: "Soft washing uses chemistry and low pressure. Pressure washing uses force. Which suits roofs, render, patios and driveways, and what can go wrong.",
  excerpt: "One lets chemistry do the work, the other uses force. Picking the wrong one is how surfaces get hurt.",
  date: "2027-01-01",
  category: "Guides",
  hero: "washzilla-clean-tiled-extension-roof.webp",
  heroAlt: "Clean tiled extension roof beside a brick house",
  heroIsPhoto: true,
  quick: "Soft washing uses a cleaning solution at low pressure to kill and loosen growth. Pressure washing uses water force to knock dirt off. Roofs and render generally suit soft washing. Sound hard surfaces such as concrete driveways usually suit pressure washing, often followed by treatment.",
  sections: [
    {
      id: "difference",
      h: "What is the difference between soft washing and pressure washing?",
      blocks: [
        { t: "p", x: "Soft washing and pressure washing differ in what does the work. With soft washing the chemistry does it, and water rinses gently. With pressure washing the water does it, by hitting the dirt hard enough to make it leave." },
        { t: "table", head: ["", "Soft washing", "Pressure washing"], rows: [
          ["Main tool", "Cleaning solution and biocide", "High-pressure water, cold or hot"],
          ["Pressure", "Low", "High"],
          ["Good for", "Algae and growth on delicate surfaces", "Ground-in dirt on hard surfaces"],
          ["Main risk", "Wrong chemical harms plants or finishes", "Damage to surfaces and joints"],
          ["Speed of result", "Some growth clears gradually", "Visible straight away"],
        ] },
        { t: "p", x: "Pressure washing is the more satisfying one to watch. There is a whole corner of the internet devoted to it. Your render does not subscribe." },
      ],
    },
    {
      id: "roofs",
      h: "Which method is right for a roof?",
      blocks: [
        { t: "p", x: "A roof generally suits low pressure. The National Federation of Roofing Contractors says [removing moss by pressure washing is not recommended](" + nfrc + "), because it can force water into the roof space. Tile maker Wienerberger says to [avoid high-pressure jet washers](" + wien + "), and Marley says [not to pressure wash clay tiles](" + marleyClay + ")." },
        { t: "p", x: "Wienerberger adds that if a washer is used at all, it should be on low pressure and [work from the top downwards, never upwards](" + wien + "). Water aimed up under a tile goes exactly where tiles are designed to stop it going." },
        { t: "p", x: "Our [roof cleaning](/services/roof-cleaning) starts with an inspection, and we do not walk on your tiles. If the roof needs a roofer rather than a cleaner, we would rather say so first." },
        { t: "img", src: "washzilla-clean-dormer-roof.webp", alt: "Clean tiled roof with a dormer window", cap: "Dormers, valleys and ridges are where care matters more than force." },
      ],
    },
    {
      id: "walls-ground",
      h: "What about render, patios and driveways?",
      blocks: [
        { t: "table", head: ["Surface", "Usual approach"], rows: [
          ["Render", "Soft wash"],
          ["Roof tiles", "Soft wash or very low pressure"],
          ["Concrete driveway", "Pressure wash, then biocide"],
          ["Block paving", "Surface cleaner, then re-sand the joints"],
          ["Natural stone patio", "Lower pressure, chosen for the stone"],
          ["Timber decking", "Gentle pressure and a suitable cleaner"],
        ], note: "A starting point only. Condition, age and coatings can change the answer." },
        { t: "p", x: "Render is the big one. It can look tough because it is on a wall, but force can mark it, and a striped house is very hard to un-stripe. See our [render cleaning guide](/blog/render-cleaning-guide)." },
        { t: "p", x: "Block paving takes pressure better, but the jet can lift the sand from the joints, so plan to [re-sand afterwards](/blog/how-to-resand-block-paving). We have a rotary surface cleaner for an even finish, which beats drawing zebra stripes with a lance." },
        { t: "img", src: "washzilla-stone-patio-and-steps.webp", alt: "Stone patio and steps in a back garden", cap: "Stone patios: the pressure is chosen for the stone, not the mood of the operator." },
      ],
    },
    {
      id: "choose",
      h: "How do you choose, and what should you ask?",
      blocks: [
        { t: "p", x: "Choosing well means asking what the contractor will do to your surface before asking the price. Three questions sort it out quickly:" },
        { t: "ol", items: ["What pressure and what chemical will you use on this surface, and why?", "How will you protect plants, ponds and neighbours?", "Where will the dirty water go?"] },
        { t: "p", x: "That last one matters. GOV.UK says [surface water drains discharge directly to the environment](" + govuk + "), and businesses must keep contaminated water out of them. It is a fair thing to ask anyone cleaning your property." },
        { t: "p", x: "Not sure which you need? [Send us a few photos](/contact) and we will say which method we would use and why." },
      ],
    },
  ],
  faqs: [
    ["Is soft washing better than pressure washing?", "Neither is better everywhere. Soft washing suits delicate surfaces such as render and roofs. Pressure washing suits many sound, hard surfaces."],
    ["Is soft washing safe for plants?", "It can be when the product is chosen well and plants are protected and rinsed. Tell us about ponds, pets and planting before we start."],
    ["Does soft washing work instantly?", "Some dirt comes off on the day. Dead moss and lichen can take longer to weather away."],
    ["Can pressure washing damage a driveway?", "Yes, if used badly. It can wash out joint sand or mark weak surfaces."],
  ],
  related: ["render-cleaning-guide", "lichen-and-black-stains-on-roof-tiles", "how-to-clean-block-paving"],
  service: { href: "/services/pressure-washing", label: "pressure washing" },
};
