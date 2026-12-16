type Tone = "dark" | "card" | "paper";
type Base = { h: string; p?: string[]; tone?: Tone };
export type Block = Base &
  (
    | { t: "text" }
    | { t: "areas" | "steps"; items: [string, string][] }
    | { t: "table"; head: string[]; rows: string[][] }
    | { t: "photos"; imgs: [string, string][] }
    | { t: "quote"; quote: string; by: string }
  );

export type AreaPage = {
  service: "roof-cleaning" | "gutter-cleaning" | "driveway-cleaning" | "pressure-washing";
  slug: string;
  town: string;
  layout: "split" | "full";
  title: string;
  description: string;
  kicker: string;
  h1: string;
  intro: string;
  hero: [string, string];
  blocks: Block[];
  faqTitle: string;
  faqs: [string, string][];
};

export const areaPages: AreaPage[] = [
  {
    service: "roof-cleaning",
    slug: "solihull",
    town: "Solihull",
    layout: "split",
    title: "Roof Cleaning Solihull | Moss Removal from £700",
    description: "Roof cleaning in Solihull from a local Rubery firm. Hand moss removal, soft wash and biocide, typically £700 to £900. Send photos for a fixed price.",
    kicker: "Shirley to Dorridge",
    h1: "Roof cleaning in Solihull",
    intro: "Mossy tiles lifted clean by hand, then treated. We have cleaned roofs in Solihull and we price a typical house at £700 to £900.",
    hero: ["washzilla-bungalow-roof-and-porch.webp", "Tiled bungalow roof and porch"],
    blocks: [
      { t: "quote", h: "What a Solihull customer said", by: "Benyamin Shams", quote: "Had our roof cleaned by Washzilla in Solihull and the results have been fantastic. The house looks so much fresher from the outside now. Professional service, good communication and a great finish. Definitely worth getting done.", tone: "card" },
      {
        t: "areas",
        h: "Where in Solihull do roofs green over?",
        p: ["Shade and damp decide it more than the postcode. A north-facing slope under trees can be thick with moss while the sunny side looks fine."],
        items: [
          ["Near Malvern and Brueton Parks", "Homes close to mature trees collect leaf litter and seed in the gutters and the tile laps."],
          ["Knowle and Dorridge", "Village edges and open green belt mean wind-blown spores and plenty of shade from hedgerow trees."],
          ["Shirley and Olton", "Porches, garages and rear extensions are often lower and damper than the main roof. Ask us to price them together."],
        ],
      },
      {
        t: "table",
        h: "What should a Solihull roof quote include?",
        tone: "paper",
        p: ["A typical house is £700 to £900. Compare quotes line by line, because a cheaper one may leave things out."],
        head: ["Ask about", "What we do"],
        rows: [
          ["Moss removal", "Manual scraping, not a high-pressure blast"],
          ["Treatment", "Soft wash and biocide after the moss is off"],
          ["Gutters", "Cleared of the moss we bring down"],
          ["Payment", "Fixed quote, no deposit, paid on completion"],
          ["Snags", "If it isn't right, we return"],
        ],
      },
      { t: "photos", h: "Roofs we have cleaned", imgs: [["washzilla-tiled-roof-in-sunlight.webp", "Tiles clear of moss"], ["washzilla-clean-roof-tiles-and-ridge.webp", "Ridge and tiles after cleaning"]] },
    ],
    faqTitle: "Solihull roof questions",
    faqs: [
      ["Which Solihull postcodes do you cover?", "We quote across B90, B91, B92 and the surrounding villages. Send your postcode with a couple of photos."],
      ["Do I need to clean the roof before selling?", "You don't have to, but a clear roof photographs better on a listing and removes an obvious talking point for buyers."],
      ["Can you clean a garage or porch roof on its own?", "Yes. Our minimum job is £150."],
      ["Will neighbours be affected?", "We clear our debris from the ground when we finish. Tell us about shared drives or close boundaries before we start."],
    ],
  },
  {
    service: "roof-cleaning",
    slug: "sutton-coldfield",
    town: "Sutton Coldfield",
    layout: "full",
    title: "Roof Cleaning Sutton Coldfield | Moss Removal",
    description: "Roof cleaning in Sutton Coldfield for Four Oaks, Boldmere, Walmley and Mere Green. Moss removed by hand and treated, typically £700 to £900.",
    kicker: "B72 to B76",
    h1: "Roof cleaning in Sutton Coldfield",
    intro: "Living near Sutton Park is lovely. Your roof may disagree, because trees and shade are what moss likes best.",
    hero: ["washzilla-clean-tiled-roof-from-the-eaves.webp", "Tiled roof seen from the eaves"],
    blocks: [
      {
        t: "text",
        h: "Why does moss build up on Sutton Coldfield roofs?",
        p: ["Moss needs moisture, shade and somewhere to root. Sutton Park covers more than 2,000 acres and many streets have big garden trees of their own, so roofs that sit under or beside them dry slowly. Once moss takes hold it holds water against the tiles and breaks off into gutters."],
      },
      {
        t: "areas",
        h: "Sutton Coldfield areas we quote",
        tone: "card",
        items: [
          ["Four Oaks and Mere Green", "Larger houses with several roof levels. Tell us about dormers and garages so the price covers everything."],
          ["Boldmere and Wylde Green", "Homes close to the park side of town often have shaded rear slopes worth checking from an upstairs window."],
          ["Walmley and Falcon Lodge", "Extensions and porches are quick to green over even when the main roof looks tidy."],
        ],
      },
      {
        t: "steps",
        h: "How a visit goes",
        items: [
          ["Photos first", "Send shots of each side. We reply with a fixed price, usually within 24 hours."],
          ["Condition check", "Before any cleaning we look for slipped or cracked tiles and tell you what we find."],
          ["Scrape and treat", "Moss comes off by hand, then soft wash and biocide go on."],
          ["Gutters and tidy", "We clear the gutters and downpipes of what we removed and tidy the ground."],
        ],
      },
      { t: "photos", h: "A mossy porch and a clean extension", tone: "paper", imgs: [["washzilla-porch-roof-with-moss-growth.webp", "Porch roof with moss"], ["washzilla-clean-tiled-extension-roof.webp", "A clean extension roof"]] },
    ],
    faqTitle: "Questions from Sutton homeowners",
    faqs: [
      ["My house is in a conservation area. Can you still clean it?", "Sutton has conservation areas around the High Street and Anchorage Road. Cleaning is different from altering a roof, but check with the council if your property is listed. We remove moss by hand rather than blasting it."],
      ["Will the moss come back under trees?", "Eventually, especially in heavy shade. Biocide slows it down, and a later maintenance treatment keeps on top of it."],
      ["How much is a larger detached house?", "A typical house is £700 to £900. Large or complex roofs can cost more, so we price from your photos or a visit."],
      ["Do you clear leaves as well as moss?", "Yes, debris in the gutters and downpipes is cleared as part of the roof clean."],
    ],
  },
  {
    service: "roof-cleaning",
    slug: "coventry",
    town: "Coventry",
    layout: "split",
    title: "Roof Cleaning Coventry | Moss Treatment and Prices",
    description: "Roof cleaning in Coventry for Earlsdon, Coundon, Tile Hill and beyond. Scrape, soft wash and biocide, typically £700 to £900 with no deposit.",
    kicker: "Earlsdon · Coundon · Tile Hill",
    h1: "Roof cleaning in Coventry",
    intro: "From 1930s semis to post-war estates, we take the moss off by hand and treat what is left behind. Typical house: £700 to £900.",
    hero: ["washzilla-clean-tiled-extension-roof.webp", "Clean tiled extension roof beside a brick house"],
    blocks: [
      {
        t: "table",
        h: "What affects a roof clean on different Coventry homes?",
        p: ["Coventry grew in waves, and the roof you have changes how we plan the job."],
        head: ["Type of home", "Common in", "What we check"],
        rows: [
          ["Interwar semi or terrace", "Radford, Coundon, Cheylesmore, Canley", "Older tiles and pointing before anyone scrapes"],
          ["Post-war house", "Tile Hill, Wood End, Stoke Aldermoor", "Porch and outbuilding roofs, gutter runs"],
          ["Newer or extended home", "Across the city", "Flat sections, valleys and roof windows"],
        ],
      },
      {
        t: "text",
        h: "Is it worth removing moss from a Coventry roof?",
        tone: "paper",
        p: ["Usually yes when the growth is thick. Moss holds water against tiles, sheds into gutters and can push tiles out of line. A thin green film is less urgent, and we will tell you if your roof can wait."],
      },
      {
        t: "areas",
        h: "Shared roofs, terraces and rentals",
        items: [
          ["Semis and terraces", "Your moss does not stop at the party wall. Ask next door whether they want their half done on the same visit."],
          ["Landlords", "We send before and after photos, so you can see the job without travelling to it."],
          ["Commercial buildings", "For units and larger roofs, see our commercial roof cleaning service."],
        ],
      },
      { t: "photos", h: "Our roof work", tone: "card", imgs: [["washzilla-clean-tiled-roof-at-sunset.webp", "Clean roof at sunset"], ["washzilla-roof-tiles-with-moss-growth.webp", "Heavy moss on tiles"]] },
    ],
    faqTitle: "Coventry roof cleaning FAQs",
    faqs: [
      ["Do you travel to Coventry from Birmingham?", "Yes. We are based in Rubery and Coventry is part of our regular West Midlands area."],
      ["Can you quote without visiting?", "Often, from clear photos of each side. Bigger or unusual roofs get a site visit."],
      ["What if my tiles are old?", "We check condition first. If scraping would do more harm than good, we say so."],
      ["Do you take card payments?", "Yes, or bank transfer, after the work is complete."],
    ],
  },
  {
    "service": "roof-cleaning",
    "slug": "wolverhampton",
    "town": "Wolverhampton",
    "layout": "full",
    "title": "Roof Cleaning Wolverhampton | Moss Scraped by Hand",
    "description": "Roof cleaning in Wolverhampton, Tettenhall and Wednesfield. Moss removed by hand, soft wash and biocide, typically £700 to £900. No deposit.",
    "kicker": "Tettenhall · Wednesfield · Bushbury",
    "h1": "Roof cleaning in Wolverhampton",
    "intro": "Green, lumpy tiles make a tidy house look neglected. We lift the moss by hand, treat what is left and agree the price before we start.",
    "hero": [
      "washzilla-bungalow-roof-from-the-front.webp",
      "Tiled bungalow roof seen from the front"
    ],
    "blocks": [
      {
        "t": "table",
        "h": "What will a Wolverhampton roof clean cost?",
        "tone": "paper",
        "p": [
          "Most house roofs come to £700 to £900. These are the things that move the figure."
        ],
        "head": [
          "What we look at",
          "Why it matters"
        ],
        "rows": [
          [
            "Roof size",
            "More tiles means more scraping and treatment"
          ],
          [
            "How thick the moss is",
            "Heavy cushions take longer to lift"
          ],
          [
            "Extensions and garages",
            "Extra roofs can be priced on the same visit"
          ],
          [
            "Access",
            "Narrow sides and conservatories change how we reach the tiles"
          ]
        ]
      },
      {
        "t": "areas",
        "h": "Roofs from one side of the city to the other",
        "items": [
          [
            "Tettenhall and Compton",
            "Gardens and the Smestow Valley green space mean shade and leaf litter are worth checking for."
          ],
          [
            "Low Hill, Oxley and Bushbury",
            "Semis and terraces share party walls, so ask next door about doing both halves."
          ],
          [
            "Wednesfield and Fallings Park",
            "Porches and rear extensions often green over before the main roof does."
          ]
        ]
      },
      {
        "t": "text",
        "h": "Will scraping damage old tiles?",
        "tone": "card",
        "p": [
          "We look before we touch. Sound tiles cope well with careful hand scraping. If yours are brittle, loose or already cracked, we tell you and photograph them, and a roofer may be the right call before any cleaning."
        ]
      },
      {
        "t": "photos",
        "h": "Moss off, tiles showing",
        "imgs": [
          [
            "washzilla-tiled-roof-in-sunlight.webp",
            "Cleared tiles"
          ],
          [
            "washzilla-roof-tiles-with-moss-growth.webp",
            "Moss before removal"
          ]
        ]
      },
      {
        "t": "steps",
        "h": "Getting your price",
        "tone": "paper",
        "items": [
          [
            "Snap each side",
            "From the pavement and garden is fine. No ladders needed."
          ],
          [
            "Add your postcode",
            "It helps us plan the visit."
          ],
          [
            "Get a fixed figure",
            "Usually within 24 hours, with nothing to pay up front."
          ]
        ]
      }
    ],
    "faqTitle": "Wolverhampton roof questions",
    "faqs": [
      [
        "Is Wolverhampton too far from Rubery?",
        "No. It is part of the West Midlands area we cover."
      ],
      [
        "Can you do just the back of the house?",
        "Yes, tell us which slopes you want priced. Our minimum job is £150."
      ],
      [
        "Do you sell roof coatings?",
        "This service is moss removal, soft wash and biocide. We are not pushing a coating on you."
      ],
      [
        "How do I pay?",
        "Bank transfer or card, once the work is done."
      ]
    ]
  },
  {
    "service": "roof-cleaning",
    "slug": "dudley",
    "town": "Dudley",
    "layout": "split",
    "title": "Roof Cleaning Dudley | Moss Removal and Treatment",
    "description": "Roof cleaning in Dudley, Sedgley, Kingswinford and Brierley Hill. Hand moss removal and biocide treatment with before and after photos.",
    "kicker": "Across the DY postcodes",
    "h1": "Roof cleaning in Dudley",
    "intro": "Hills give Dudley its views, and they can also make a roof awkward to get to. Tell us how your house sits and we price the job to suit.",
    "hero": [
      "washzilla-clean-roof-with-guttering-along-the-eaves.webp",
      "Tiled roof with guttering along the eaves"
    ],
    "blocks": [
      {
        "t": "text",
        "h": "Can you clean a roof on a sloping plot?",
        "p": [
          "Often, yes, but access decides how. A house that is two storeys at the front may be much higher at the back. Send a photo from the low side as well as the street, so we can plan the equipment before we arrive."
        ]
      },
      {
        "t": "areas",
        "h": "Dudley borough neighbourhoods",
        "tone": "card",
        "items": [
          [
            "Eve Hill, Kates Hill and Holly Hall",
            "Closer-set homes where we need to know about shared passages and parking."
          ],
          [
            "Sedgley, Gornal and Coseley",
            "Look at whichever slope gets the least sun. That is usually where moss starts."
          ],
          [
            "Kingswinford, Wordsley and Brierley Hill",
            "Family houses with garages and extensions that can be quoted together."
          ]
        ]
      },
      {
        "t": "table",
        "h": "Signs it is time",
        "tone": "paper",
        "head": [
          "If you notice",
          "It suggests"
        ],
        "rows": [
          [
            "Green clumps on the path",
            "Moss is breaking off the roof"
          ],
          [
            "Water spilling from gutters",
            "Roof debris has blocked the run"
          ],
          [
            "Tiles that look uneven",
            "Growth may be lifting them, or a repair is due"
          ],
          [
            "Black streaking",
            "Algae and grime have built up"
          ]
        ]
      },
      {
        "t": "steps",
        "h": "The order we work in",
        "items": [
          [
            "Check",
            "Tile condition and access first."
          ],
          [
            "Scrape",
            "Moss and lichen off by hand."
          ],
          [
            "Wash and treat",
            "Low-pressure cleaning, then biocide."
          ],
          [
            "Clear up",
            "Gutters, downpipes and ground debris."
          ]
        ]
      },
      {
        "t": "photos",
        "h": "Finished roof work",
        "tone": "card",
        "imgs": [
          [
            "washzilla-clean-dormer-roof.webp",
            "Dormer roof after cleaning"
          ],
          [
            "washzilla-clean-roof-tiles-and-ridge.webp",
            "Tiles and ridge"
          ]
        ]
      }
    ],
    "faqTitle": "Dudley roof cleaning FAQs",
    "faqs": [
      [
        "What is the typical price?",
        "£700 to £900 for a house roof. Higher or harder-to-reach roofs can cost more, and you hear the figure before we start."
      ],
      [
        "Do I need scaffolding?",
        "Rarely. Most roofs can be reached with roof ladders and our equipment, and we tell you if yours is different."
      ],
      [
        "Which postcodes?",
        "DY1, DY2, DY3 and the wider borough."
      ],
      [
        "What if something is missed?",
        "Tell us and we return."
      ]
    ]
  },
  {
    "service": "roof-cleaning",
    "slug": "walsall",
    "town": "Walsall",
    "layout": "full",
    "title": "Roof Cleaning Walsall | Get a Fixed Price First",
    "description": "Roof cleaning in Walsall, Bloxwich side, Rushall and The Delves. Moss removed by hand and treated, typically £700 to £900. Fixed quote first.",
    "kicker": "Price first. Pay after.",
    "h1": "Roof cleaning in Walsall",
    "intro": "No vague estimates and no deposit. Send photos, get one fixed figure, and pay when your roof is clean.",
    "hero": [
      "washzilla-porch-roof-with-moss-growth.webp",
      "Porch roof covered in moss beside a brick house"
    ],
    "blocks": [
      {
        "t": "steps",
        "h": "Your money stays with you until the job is done",
        "tone": "card",
        "items": [
          [
            "Fixed quote",
            "The figure is agreed before anyone climbs up."
          ],
          [
            "Roof check",
            "We confirm the condition with you."
          ],
          [
            "Clean and treat",
            "Hand removal, soft wash, biocide, gutters cleared."
          ],
          [
            "Photos, then payment",
            "You see before and after shots and pay on completion."
          ]
        ]
      },
      {
        "t": "areas",
        "h": "Walsall homes we quote",
        "items": [
          [
            "Rushall and Shelfield",
            "Include any detached garage in your photos."
          ],
          [
            "The Delves, Paddock and Chuckery",
            "If trees overhang, show us the slope underneath them."
          ],
          [
            "Blakenall Heath, Harden and Coal Pool",
            "Housing here ranges from interwar to recent, so we check the tile type before choosing how to clean."
          ]
        ]
      },
      {
        "t": "text",
        "h": "What happens to a roof if moss is left?",
        "tone": "paper",
        "p": [
          "Moss acts like a sponge. It stays wet long after the rain stops, can freeze in winter, and sheds into the gutters. Removing it early is kinder to the tiles than waiting until it is thick."
        ]
      },
      {
        "t": "table",
        "h": "Porch, garage or whole house?",
        "head": [
          "Job",
          "How we price it"
        ],
        "rows": [
          [
            "Porch or bay roof",
            "Small job, from our £150 minimum"
          ],
          [
            "Garage or extension",
            "Quoted from size and growth"
          ],
          [
            "Full house roof",
            "Typically £700 to £900"
          ]
        ]
      },
      {
        "t": "photos",
        "h": "Roofs we have cleaned",
        "tone": "card",
        "imgs": [
          [
            "washzilla-clean-tiled-roof-at-sunset.webp",
            "A cleaned roof"
          ],
          [
            "washzilla-clean-porch-roof-and-gutter-line.webp",
            "A cleared porch roof"
          ]
        ]
      }
    ],
    "faqTitle": "Before you book in Walsall",
    "faqs": [
      [
        "Can you clean just a porch?",
        "Yes, and it is a good way to see our work."
      ],
      [
        "Is there a deposit?",
        "No."
      ],
      [
        "Are you open weekends?",
        "We are open every day, so ask for the day that suits you."
      ],
      [
        "Do you cover WS postcodes?",
        "Yes, send yours with your photos."
      ]
    ]
  },
];

// Second half of each page: the in-depth advice, kept separate so each page's local angle is easy to edit.
const more: Record<string, Block[]> = {
  "roof-cleaning/solihull": [
    { t: "text", h: "Should you clean or replace a mossy Solihull roof?", p: [
      "Moss on its own rarely means the roof is finished. If the tiles are whole, sit flat and no water is getting in, cleaning and treating is usually the sensible first step and costs far less than a new roof.",
      "Cracked or slipped tiles, sagging lines or damp in the loft point to a repair job. We photograph what we find and tell you, so you can speak to a roofer before spending money on cleaning.",
    ] },
    { t: "text", h: "How to get an accurate price first time", tone: "card", p: [
      "Stand across the road and take one photo of each side you can see, then one close-up of the worst moss. Mention conservatories, solar panels and anything that limits access, such as a narrow side path or a locked gate. That is normally enough for a fixed figure without a visit.",
    ] },
  ],
  "roof-cleaning/sutton-coldfield": [
    { t: "table", h: "Moss, lichen or algae: what is on your roof?", p: ["They look similar from the pavement and behave differently."], head: ["Growth", "Looks like", "What it needs"], rows: [
      ["Moss", "Raised green or brown cushions, mostly in tile laps", "Scraping off, then treatment"],
      ["Lichen", "Flat pale or orange crusts stuck to the tile", "Treatment and patience, as it releases slowly"],
      ["Algae", "Green or black film and streaks", "Soft wash"],
    ] },
    { t: "text", h: "Keeping it clean after we leave", p: [
      "Trim back branches that overhang the roof if you can do it safely and are allowed to, and keep the gutters running. More light and less leaf litter means a slower return. The biocide keeps working after our visit, so the last traces of staining often fade over the following weeks.",
    ] },
  ],
  "roof-cleaning/coventry": [
    { t: "steps", h: "What we do on the day", tone: "paper", items: [
      ["Protect", "Planting and anything delicate below the eaves is covered or moved."],
      ["Remove", "Moss and lichen are scraped off the tiles by hand."],
      ["Clean", "Low pressure and a neutralising rinse take off what is loosened."],
      ["Treat", "Biocide goes on to deal with the spores left behind."],
      ["Clear", "Gutters, downpipes and the ground are cleared of debris."],
    ] },
    { t: "text", h: "Before you accept a very cheap roof quote", p: [
      "Ask how the moss will be removed, whether a biocide is included, who clears the gutters and whether you are asked for money up front. Our answers are by hand, yes, we do and no.",
    ] },
  ],
};

for (const page of areaPages) page.blocks.push(...(more[`${page.service}/${page.slug}`] ?? []));

const roofExtra: Record<string, Block[]> = {
  wolverhampton: [
    { t: "text", h: "Planning a roof clean with other jobs", p: [
      "If you are also having solar panels fitted, gutters replaced or the house painted, clean the roof first. Moss coming off a roof makes a mess, and you do not want it landing on new paintwork or filling a brand new gutter. Tell us your dates and we will try to fit around them.",
    ] },
  ],
  dudley: [
    { t: "text", h: "Why treat the roof after scraping?", tone: "paper", p: [
      "Scraping removes what you can see. Tiny spores and roots stay behind in the surface of the tile, ready to start again. A biocide treatment deals with those, and it carries on working after we have gone, so faint staining often keeps fading over the following weeks. It slows regrowth rather than stopping it for good, and a shaded slope will green up sooner than a sunny one.",
    ] },
  ],
  walsall: [
    { t: "text", h: "Comparing roof quotes in Walsall", p: [
      "Two quotes can look alike and buy very different work. Check whether the moss is scraped by hand or blasted off, whether a biocide is included, whether the gutters are cleared afterwards and when payment is due. A very low figure sometimes means one of those has been left out.",
      "Ours covers hand removal, soft wash, biocide and a gutter clear-out, with before and after photos and payment on completion.",
    ] },
  ],
};

for (const page of areaPages) page.blocks.push(...(roofExtra[page.slug] ?? []));
