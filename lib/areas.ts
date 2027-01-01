type Tone = "dark" | "card" | "paper";
type Base = { h: string; p?: string[]; tone?: Tone };
export type Block = Base &
  (
    | { t: "text" }
    | { t: "areas" | "steps"; items: [string, string][] }
    | { t: "table"; head: string[]; rows: string[][] }
    | { t: "photos"; imgs: [string, string][] }
    | { t: "quote"; quote: string; by: string }
    | { t: "reviews"; items: [string, string][] }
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
    title: "Roof Cleaning Solihull | Moss Removal from £700, No Deposit",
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
    title: "Roof Cleaning Sutton Coldfield | Moss Removal by Hand",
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
    "title": "Roof Cleaning Dudley | Moss Removal and Biocide Treatment",
    "description": "Roof cleaning in Dudley, Sedgley, Kingswinford and Brierley Hill. Hand moss removal and biocide treatment with before and after photos. Free quote.",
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
    "title": "Roof Cleaning Walsall | Moss Removal, Fixed Price First",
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

// Town pages without job photos yet. Add real local photos and reviews as jobs come in.
// Review text is word for word from Google; do not edit it.
areaPages.push(...([
  {
    "service": "roof-cleaning",
    "slug": "tamworth",
    "town": "Tamworth",
    "layout": "split",
    "h1": "Roof cleaning in Tamworth",
    "title": "Roof Cleaning Tamworth | Hand Moss Removal | Washzilla",
    "description": "Roof cleaning for Tamworth homes, from Amington to Wilnecote. Moss lifted by hand and treated, typically £700 to £900. Send photos for a fixed price.",
    "kicker": "B77, B78 and B79",
    "intro": "A lot of Tamworth was built in a hurry to house families moving out of Birmingham. Those roofs have now had decades of weather, and many are carrying moss.",
    "hero": [
      "washzilla-roof-tiles-with-moss-growth.webp",
      "Roof tiles with moss growth"
    ],
    "blocks": [
      {
        "t": "text",
        "h": "Why so many Tamworth roofs are a similar age",
        "tone": "card",
        "p": [
          "Tamworth grew quickly after the war by taking overspill from the Birmingham area. By the end of 1967, 780 houses had been built for that scheme, and the plan then was to keep adding about 700 a year until 1971. Belgrave gained two more estates in the 1970s.",
          "That matters for your roof. A street built in one go tends to weather at one pace, so if your neighbours' tiles are turning green, yours are probably on the same clock. Homes of this period often have concrete tiles, whose rough surface gives moss something to grip. We check what you have before choosing how to clean it."
        ]
      },
      {
        "t": "areas",
        "h": "Which part of Tamworth are you in?",
        "tone": "dark",
        "items": [
          [
            "Belgrave",
            "Estate homes from the 1970s. Include the porch and garage roofs in your photos, as they are easy to price together."
          ],
          [
            "Stonydelph and Wilnecote",
            "Stonydelph is post-war housing just north of the older village of Wilnecote, so roof types can change within a short drive."
          ],
          [
            "Amington",
            "A separate village until the 1960s. Tell us roughly how old your house is, older roofs need a gentler first look."
          ]
        ]
      },
      {
        "t": "reviews",
        "h": "Roof reviews from our customers",
        "tone": "paper",
        "items": [
          [
            "Our roof was looking tired and old had moss falling onto our drive it was that bad! Josh managed to get it looking brand new was very surprised at how good it looked too service from a top company.",
            "Chad"
          ],
          [
            "Great company done a fantastic job on my roof would highly recommend 😀",
            "doreen garbett"
          ]
        ]
      },
      {
        "t": "table",
        "h": "Sharing a price question with the neighbours?",
        "tone": "dark",
        "head": [
          "If",
          "What we do"
        ],
        "rows": [
          [
            "Two houses on the same street book",
            "Each gets its own photos check and its own fixed quote"
          ],
          [
            "Semi with a shared roof line",
            "We can quote your side only, but the join will show"
          ],
          [
            "Just the garage or porch",
            "Quoted from our £150 minimum"
          ],
          [
            "Whole house roof",
            "Typically £700 to £900"
          ]
        ],
        "p": [
          "Matching estate houses are quick to compare, so it is worth asking the person next door."
        ]
      },
      {
        "t": "photos",
        "h": "From our roof jobs",
        "tone": "card",
        "imgs": [
          [
            "washzilla-clean-tiled-roof-from-the-eaves.webp",
            "Part way through a roof clean"
          ],
          [
            "washzilla-clean-tiled-extension-roof.webp",
            "Extension roof after cleaning"
          ]
        ]
      }
    ],
    "faqTitle": "Tamworth roof questions",
    "faqs": [
      [
        "My whole street is mossy. Is that normal?",
        "It is common where houses were built together, because the tiles are the same age and face the same weather. The side that gets least sun usually shows it first."
      ],
      [
        "Can you work from one side of a semi?",
        "Yes. Expect a visible line where the clean half meets the other, which is why some neighbours book both."
      ],
      [
        "Are concrete tiles safe to clean?",
        "Usually, when the moss is taken off by hand and the rinse is low pressure. If tiles are cracked or slipped we tell you before starting."
      ]
    ]
  },
  {
    "service": "roof-cleaning",
    "slug": "nuneaton",
    "town": "Nuneaton",
    "layout": "full",
    "h1": "Roof cleaning in Nuneaton",
    "title": "Roof Cleaning Nuneaton | Fixed Price, No Deposit Needed",
    "description": "Nuneaton roof cleaning for Stockingford, Weddington, Whitestone and the town centre. Hand moss removal and biocide. Fixed price from photos, no deposit.",
    "kicker": "CV10 and CV11",
    "intro": "From Victorian streets near the centre to newer closes on the edge of town, Nuneaton roofs do not all want the same treatment. We look first, then price.",
    "hero": [
      "washzilla-porch-roof-with-moss-growth.webp",
      "Porch roof covered in moss beside a brick house"
    ],
    "blocks": [
      {
        "t": "areas",
        "h": "Old streets, newer streets",
        "tone": "dark",
        "items": [
          [
            "Near the Abbey and town centre",
            "Both are conservation areas with Victorian building in them. If your home is listed, or you are unsure what rules apply, check with the borough council before any roof work."
          ],
          [
            "Stockingford",
            "Send a photo from the pavement and one from the garden. Front and back slopes often look very different."
          ],
          [
            "Weddington and Whitestone",
            "Where homes are newer, moss often starts on north-facing slopes and garage roofs long before the whole house looks green."
          ]
        ]
      },
      {
        "t": "steps",
        "h": "From photo to clean roof",
        "tone": "card",
        "items": [
          [
            "You send pictures",
            "Two or three from the ground is enough to start."
          ],
          [
            "We reply with one figure",
            "Usually within 24 hours, with a visit for bigger or awkward roofs."
          ],
          [
            "Condition check",
            "Loose, cracked or slipped tiles are pointed out before we touch anything."
          ],
          [
            "Moss off, then treatment",
            "Hand scraping, a low-pressure rinse and biocide."
          ],
          [
            "You pay at the end",
            "No money up front."
          ]
        ]
      },
      {
        "t": "text",
        "h": "Victorian terrace roofs: what to tell us",
        "tone": "paper",
        "p": [
          "Older terraces can have slate or clay rather than modern concrete, and the two are not cleaned the same way. Tell us which you think you have, whether there is a rear outrigger roof, and how someone would get to the back: through the house, a shared entry or a side gate. Access often changes the plan more than the size of the roof does."
        ]
      },
      {
        "t": "reviews",
        "h": "What people say after a roof clean",
        "tone": "dark",
        "items": [
          [
            "Booked Washzilla to pop out and clean our roof and we were so happy with the results couldn’t thank Josh and the team enough! They managed to do it in one whole day as well. Would most definitely recommend!",
            "Franki Gates"
          ],
          [
            "Really happy with the results washzilla achieved cleaning our roof it’s come up lovely would highly recommend. Will be getting them out to do our driveway soon 🙂 Thanks guys.",
            "Lyndsey Sharp"
          ]
        ]
      },
      {
        "t": "photos",
        "h": "Ridge and tile work",
        "tone": "card",
        "imgs": [
          [
            "washzilla-clean-roof-tiles-and-ridge.webp",
            "Ridge and tiles cleared"
          ],
          [
            "washzilla-clean-dormer-roof.webp",
            "Dormer roof after cleaning"
          ]
        ]
      }
    ],
    "faqTitle": "Asked about Nuneaton roofs",
    "faqs": [
      [
        "There is no side access to my back garden. Is that a problem?",
        "Not necessarily. Tell us in advance so we can plan how to reach the rear slope, or say if we cannot do it safely."
      ],
      [
        "Do you need me to be at home?",
        "Not all day. We need access and water agreed beforehand, and you get before and after photos."
      ],
      [
        "What does it cost?",
        "A typical house roof is £700 to £900 and our minimum job is £150. Your quote is fixed before we start."
      ]
    ]
  },
  {
    "service": "roof-cleaning",
    "slug": "rugby",
    "town": "Rugby",
    "layout": "split",
    "h1": "Roof cleaning in Rugby",
    "title": "Roof Cleaning Rugby | Bilton to Hillmorton | Washzilla",
    "description": "Roof cleaning in Rugby, including Bilton, Hillmorton, Cawston and Houlton. Moss removed by hand, soft washed and treated. Fixed quote before we start.",
    "kicker": "Bilton · Hillmorton · Cawston",
    "intro": "Rugby has 19 conservation areas and plenty of brand new homes, so roofs here run from early Victorian slate to tiles only a few years old.",
    "hero": [
      "washzilla-bungalow-roof-from-the-front.webp",
      "Bungalow roof seen from the front"
    ],
    "blocks": [
      {
        "t": "text",
        "h": "Is your Rugby home in a conservation area?",
        "tone": "paper",
        "p": [
          "The borough has 19 of them, including Bilton, Hillmorton Locks and the Clifton Road, Hillmorton Road and Whitehall Road area. The council has extra powers to control development inside them.",
          "Cleaning is maintenance, but if your building is listed or you plan repairs or new materials at the same time, ask Rugby Borough Council first. We would rather you checked than guessed."
        ]
      },
      {
        "t": "table",
        "h": "Which kind of roof have you got?",
        "tone": "dark",
        "head": [
          "Roof",
          "What to watch for",
          "How we approach it"
        ],
        "rows": [
          [
            "Slate, on older streets",
            "Slipped or brittle slates",
            "Condition first; we say if cleaning is not sensible"
          ],
          [
            "Clay or concrete tile",
            "Thick moss in the laps",
            "Hand scrape, low-pressure rinse, biocide"
          ],
          [
            "New-build tile",
            "Early green staining",
            "Treatment may be enough; send photos"
          ]
        ],
        "p": [
          "Some houses on Hillmorton Road date from the 1830s, with yellow brick and Welsh slate. A roof like that is not treated like one in Houlton."
        ]
      },
      {
        "t": "areas",
        "h": "Around the town",
        "tone": "card",
        "items": [
          [
            "Bilton",
            "Once its own village. Older cottages and later houses sit close together, so tell us the age if you know it."
          ],
          [
            "Hillmorton",
            "Mature gardens can shade one slope. Photograph the darkest side."
          ],
          [
            "Cawston and Houlton",
            "Newer homes rarely need heavy scraping yet. A porch or garage clean may be all that is worth doing."
          ]
        ]
      },
      {
        "t": "reviews",
        "h": "In our customers' words",
        "tone": "dark",
        "items": [
          [
            "Had our roof cleaned by Washzilla in Solihull and the results have been fantastic. The house looks so much fresher from the outside now. Professional service, good communication and a great finish. Definitely worth getting done.",
            "Benyamin Shams"
          ],
          [
            "Great company done a fantastic job on my roof would highly recommend 😀",
            "doreen garbett"
          ]
        ]
      },
      {
        "t": "photos",
        "h": "Cleaned roofs",
        "tone": "card",
        "imgs": [
          [
            "washzilla-tiled-roof-in-sunlight.webp",
            "Tiled roof in sunlight"
          ],
          [
            "washzilla-clean-roof-with-guttering-along-the-eaves.webp",
            "Roof and gutter line cleared"
          ]
        ]
      }
    ],
    "faqTitle": "Rugby homeowners ask",
    "faqs": [
      [
        "Do I need permission to clean my roof?",
        "Ordinary cleaning is maintenance, but listed buildings have their own rules. If yours is listed, speak to the council before booking."
      ],
      [
        "Is it worth cleaning a new-build roof?",
        "Often not yet. Send photos and we will say if it can wait."
      ],
      [
        "Will you clean a slate roof?",
        "Only after looking at it. Old slate can be fragile, and we would sooner decline than break it."
      ]
    ]
  },
  {
    "service": "roof-cleaning",
    "slug": "lichfield",
    "town": "Lichfield",
    "layout": "full",
    "h1": "Roof cleaning in Lichfield",
    "title": "Roof Cleaning Lichfield | Clay Tile Care | Washzilla",
    "description": "Careful roof cleaning in Lichfield, from Stowe and Gaia Lane to Boley Park. Moss removed by hand, never blasted. Typically £700 to £900, fixed quote.",
    "kicker": "WS13 and WS14",
    "intro": "Most roofs in central Lichfield are clay tile, with the odd slate one. Clay rewards patience: moss comes off by hand, not under a high-pressure lance.",
    "hero": [
      "washzilla-clean-tiled-roof-at-sunset.webp",
      "A cleaned tiled roof at sunset"
    ],
    "blocks": [
      {
        "t": "text",
        "h": "Clay tiles in a historic city",
        "tone": "dark",
        "p": [
          "The city's conservation area appraisal notes that most roofs in the centre cannot be seen from the street, and that most are clay tile with the occasional slate. Around Stowe, the other historic buildings are described as having clay tile roofs.",
          "A roof you cannot see from the pavement is easy to forget until moss turns up on the path. An upstairs window at the back is often the best place to take a photo."
        ]
      },
      {
        "t": "table",
        "h": "Article 4: know this before changing anything",
        "tone": "paper",
        "head": [
          "Part of the city",
          "Covered by an Article 4 direction"
        ],
        "rows": [
          [
            "Town centre and Beacon Street",
            "Yes, for the properties on the council schedule"
          ],
          [
            "Mousley Terrace and Frog Lane",
            "Yes, for the properties on the council schedule"
          ],
          [
            "Gaia Lane, St Chad's Road and Curborough Road junction",
            "Yes, for the properties on the council schedule"
          ]
        ],
        "p": [
          "These directions tighten control over changes to the outside of certain houses facing a road or open space. Cleaning is not the same as replacing tiles, but check the council schedule if your address is near any of these."
        ]
      },
      {
        "t": "areas",
        "h": "Where we quote in Lichfield",
        "tone": "card",
        "items": [
          [
            "Stowe and Stowe Pool",
            "Historic clay roofs sit near twentieth-century homes. The method is chosen roof by roof."
          ],
          [
            "Boley Park",
            "An estate in the south-east of the city. Garage and porch roofs are often the first to go green."
          ],
          [
            "Gaia Lane and Beacon Street",
            "Send the house number with your photos so we know whether extra care or checks are needed."
          ]
        ]
      },
      {
        "t": "photos",
        "h": "Tiles after cleaning",
        "tone": "dark",
        "imgs": [
          [
            "washzilla-clean-tiled-extension-roof.webp",
            "A cleaned extension roof"
          ],
          [
            "washzilla-clean-roof-tiles-and-ridge.webp",
            "Clean tiles and ridge"
          ]
        ]
      },
      {
        "t": "reviews",
        "h": "Recommendations from roof customers",
        "tone": "card",
        "items": [
          [
            "Really happy with the results washzilla achieved cleaning our roof it’s come up lovely would highly recommend. Will be getting them out to do our driveway soon 🙂 Thanks guys.",
            "Lyndsey Sharp"
          ],
          [
            "Booked Washzilla to pop out and clean our roof and we were so happy with the results couldn’t thank Josh and the team enough! They managed to do it in one whole day as well. Would most definitely recommend!",
            "Franki Gates"
          ]
        ]
      }
    ],
    "faqTitle": "Lichfield roof FAQs",
    "faqs": [
      [
        "Do you pressure wash clay tiles?",
        "We do not blast them. Moss is lifted by hand, the rinse is low pressure and biocide deals with what is left."
      ],
      [
        "Can you repair tiles while you are up there?",
        "Our service is cleaning. We point out damage we see so you can get a roofer to it."
      ],
      [
        "When do I pay?",
        "After the work is done, by bank transfer or card. We take no deposit."
      ]
    ]
  },
  {
    "service": "roof-cleaning",
    "slug": "stourbridge",
    "town": "Stourbridge",
    "layout": "split",
    "h1": "Roof cleaning in Stourbridge",
    "title": "Roof Cleaning Stourbridge | Moss Removal | Washzilla",
    "description": "Stourbridge roof cleaning in Oldswinford, Pedmore, Norton, Wollaston and Amblecote. Moss scraped by hand, roof treated, gutters cleared. Fixed quote.",
    "kicker": "DY8 and DY9",
    "intro": "Stourbridge is really a cluster of older villages and suburbs, from Oldswinford to Amblecote, strung around the River Stour. Each has its own mix of roofs.",
    "hero": [
      "washzilla-bungalow-roof-and-porch.webp",
      "Tiled bungalow roof and porch"
    ],
    "blocks": [
      {
        "t": "areas",
        "h": "Suburb by suburb",
        "tone": "card",
        "items": [
          [
            "Oldswinford and Pedmore",
            "Both were places of their own before the town grew. Older and larger roofs may need a visit before we can price them."
          ],
          [
            "Norton",
            "Trees drop leaves and seed on roofs and into gutters. Photograph the gutters as well as the tiles."
          ],
          [
            "Wollaston",
            "Part of Wollaston is a conservation area. Check with Dudley Council if your home is listed or you are planning changes too."
          ],
          [
            "Amblecote and Lye",
            "Near the river and canal, tell us about tight frontages or parking so we can plan access."
          ]
        ]
      },
      {
        "t": "reviews",
        "h": "Customers on their roof cleans",
        "tone": "dark",
        "items": [
          [
            "Our roof was looking tired and old had moss falling onto our drive it was that bad! Josh managed to get it looking brand new was very surprised at how good it looked too service from a top company.",
            "Chad"
          ],
          [
            "Had our roof cleaned by Washzilla in Solihull and the results have been fantastic. The house looks so much fresher from the outside now. Professional service, good communication and a great finish. Definitely worth getting done.",
            "Benyamin Shams"
          ]
        ]
      },
      {
        "t": "text",
        "h": "Living near water or under trees",
        "tone": "paper",
        "p": [
          "Moss likes shade and tiles that stay wet. A roof under overhanging branches, or one that faces north, dries slowly and greens first. Cutting back branches where you are allowed to will help the roof stay cleaner for longer. In a conservation area, ask the council before touching a tree."
        ]
      },
      {
        "t": "steps",
        "h": "What the day involves",
        "tone": "dark",
        "items": [
          [
            "Set up and protect",
            "We agree where to park and where to keep debris."
          ],
          [
            "Scrape",
            "Moss comes off by hand."
          ],
          [
            "Rinse and treat",
            "Low pressure, then biocide."
          ],
          [
            "Gutters and ground",
            "What came down gets cleared away."
          ]
        ]
      },
      {
        "t": "photos",
        "h": "Roof work up close",
        "tone": "card",
        "imgs": [
          [
            "washzilla-clean-porch-roof-and-gutter-line.webp",
            "Porch roof and gutter line"
          ],
          [
            "washzilla-clean-dormer-roof.webp",
            "A cleaned dormer"
          ]
        ]
      }
    ],
    "faqTitle": "Before you book in Stourbridge",
    "faqs": [
      [
        "Do you cover Kingswinford or Wordsley too?",
        "Send your postcode and photos and we will confirm when we quote."
      ],
      [
        "Parking on my road is tight. What do you need?",
        "Somewhere close to unload is ideal. Tell us about permits, narrow drives or shared access in your message."
      ],
      [
        "How long does the treatment keep working?",
        "Biocide carries on after we leave, so faint marks can fade over the following weeks. It slows regrowth; it does not stop it for ever."
      ]
    ]
  },
  {
    "service": "roof-cleaning",
    "slug": "cannock",
    "town": "Cannock",
    "layout": "full",
    "h1": "Roof cleaning in Cannock",
    "title": "Roof Cleaning Cannock & Hednesford | Hand Moss Removal",
    "description": "Roof cleaning for Cannock, Hednesford, Heath Hayes and Chadsmoor. Hand moss removal and biocide treatment, typically £700 to £900. No deposit.",
    "kicker": "On the edge of the Chase",
    "intro": "Cannock and Hednesford grew up on coal, and their houses range from Victorian terraces to post-war estates. With the Chase on the doorstep, green roofs are no surprise.",
    "hero": [
      "washzilla-roof-tiles-with-moss-growth.webp",
      "Moss spreading across roof tiles"
    ],
    "blocks": [
      {
        "t": "steps",
        "h": "How your quote works",
        "tone": "card",
        "items": [
          [
            "Photos in",
            "Front, back and any outbuilding."
          ],
          [
            "Fixed price out",
            "One figure, usually inside a day."
          ],
          [
            "Work done",
            "Scrape, rinse, treat, clear gutters."
          ],
          [
            "Then you pay",
            "Nothing before the job is finished."
          ]
        ]
      },
      {
        "t": "areas",
        "h": "Mining-town housing, street by street",
        "tone": "dark",
        "items": [
          [
            "Hednesford",
            "Grew as a coal mining settlement in the later 1800s. Older terraces may have slate or clay, so say if you know."
          ],
          [
            "Chadsmoor",
            "Mostly interwar and post-war, with denser Victorian streets around Blackfords and the centre."
          ],
          [
            "Heath Hayes and Wimblebury",
            "Two former villages now joined by newer building. Post-war homes dominate, and their garage roofs often need attention first."
          ]
        ]
      },
      {
        "t": "text",
        "h": "Does living near Cannock Chase make a difference?",
        "tone": "paper",
        "p": [
          "It can. Hednesford is the southern gateway to the protected landscape of Cannock Chase. Homes near woodland catch more leaf litter and wind-blown material, which sits in gutters and between tiles, holds damp and helps moss get going. Trees are not the only cause: shade, age and the direction your roof faces matter just as much."
        ]
      },
      {
        "t": "reviews",
        "h": "Don't just take our word for it",
        "tone": "card",
        "items": [
          [
            "Great company done a fantastic job on my roof would highly recommend 😀",
            "doreen garbett"
          ],
          [
            "Booked Washzilla to pop out and clean our roof and we were so happy with the results couldn’t thank Josh and the team enough! They managed to do it in one whole day as well. Would most definitely recommend!",
            "Franki Gates"
          ],
          [
            "Really happy with the results washzilla achieved cleaning our roof it’s come up lovely would highly recommend. Will be getting them out to do our driveway soon 🙂 Thanks guys.",
            "Lyndsey Sharp"
          ]
        ]
      },
      {
        "t": "table",
        "h": "What affects your price",
        "tone": "dark",
        "head": [
          "Factor",
          "Why it matters"
        ],
        "rows": [
          [
            "Size and pitch",
            "More area and steeper slopes take longer"
          ],
          [
            "Depth of moss",
            "Thick growth means more scraping"
          ],
          [
            "Access",
            "Terraces and tight drives need planning"
          ],
          [
            "Extras",
            "Conservatories below the roof need protecting"
          ]
        ],
        "p": [
          "Most houses land between £700 and £900."
        ]
      }
    ],
    "faqTitle": "Cannock and Hednesford questions",
    "faqs": [
      [
        "My terrace has a shared entry. Can you still do the back?",
        "Usually, if neighbours are happy for access. Mention it when you enquire."
      ],
      [
        "Can you do an outbuilding roof only?",
        "Yes, from £150. Tell us what it is made of, as some older sheet roofs should not be scraped at all."
      ]
    ]
  },
  {
    "service": "roof-cleaning",
    "slug": "redditch",
    "town": "Redditch",
    "layout": "split",
    "h1": "Roof cleaning in Redditch",
    "title": "Roof Cleaning Redditch | New Town Homes | Washzilla",
    "description": "Roof cleaning in Redditch: Church Hill, Winyates, Matchborough, Woodrow and Webheath. Moss removed by hand and treated. Price agreed before work.",
    "kicker": "B97 and B98",
    "intro": "Redditch was named a New Town in 1964, and whole districts went up in the years that followed. Many of those roofs are now well into middle age.",
    "hero": [
      "washzilla-porch-roof-with-moss-growth.webp",
      "Moss on a porch roof"
    ],
    "blocks": [
      {
        "t": "areas",
        "h": "The New Town districts",
        "tone": "dark",
        "items": [
          [
            "Church Hill and Winyates",
            "Development Corporation districts. If you own an end house, photograph the gable end and any lower roofs."
          ],
          [
            "Matchborough and Woodrow",
            "Woodland and ponds are part of the setting around Matchborough. Shaded slopes are worth a close look."
          ],
          [
            "Oakenshaw and Webheath",
            "Webheath sits on the western edge of town with newer building. Newer roofs may only need a light treatment."
          ]
        ]
      },
      {
        "t": "text",
        "h": "A town built quickly, weathering now",
        "tone": "card",
        "p": [
          "The Development Corporation ran until 1985 and put up more than 10,000 rented homes, many of them since bought by the people living there. If you are one of the first private owners in your row, the roof may never have been cleaned.",
          "Walkways and parking courts can mean the back of a house is some distance from where a van can stop. Tell us the layout so we arrive prepared."
        ]
      },
      {
        "t": "reviews",
        "h": "Roof customers, unedited",
        "tone": "paper",
        "items": [
          [
            "Booked Washzilla to pop out and clean our roof and we were so happy with the results couldn’t thank Josh and the team enough! They managed to do it in one whole day as well. Would most definitely recommend!",
            "Franki Gates"
          ],
          [
            "Had our roof cleaned by Washzilla in Solihull and the results have been fantastic. The house looks so much fresher from the outside now. Professional service, good communication and a great finish. Definitely worth getting done.",
            "Benyamin Shams"
          ]
        ]
      },
      {
        "t": "photos",
        "h": "Before you wonder what clean looks like",
        "tone": "dark",
        "imgs": [
          [
            "washzilla-clean-tiled-roof-from-the-eaves.webp",
            "Part way through a roof clean"
          ],
          [
            "washzilla-tiled-roof-in-sunlight.webp",
            "A clean roof in daylight"
          ]
        ]
      },
      {
        "t": "table",
        "h": "Clean now or leave it?",
        "tone": "card",
        "head": [
          "What you can see",
          "Our advice"
        ],
        "rows": [
          [
            "A few green patches",
            "Send photos; it can often wait"
          ],
          [
            "Clumps of moss on the path",
            "Book before winter rain and frost"
          ],
          [
            "Gutters overflowing",
            "Clear them soon, roof clean or not"
          ]
        ]
      }
    ],
    "faqTitle": "Redditch roof questions",
    "faqs": [
      [
        "I live in a terrace. Do my neighbours have to book too?",
        "No. We can clean just your section, though the boundary will be visible."
      ],
      [
        "Where will you park?",
        "As close as the layout allows. Tell us about courts, walkways or shared parking."
      ],
      [
        "Will moss damage my gutters?",
        "Fallen clumps can block them so water spills over. We clear what our work brings down."
      ]
    ]
  },
  {
    "service": "roof-cleaning",
    "slug": "bromsgrove",
    "town": "Bromsgrove",
    "layout": "full",
    "h1": "Roof cleaning in Bromsgrove",
    "title": "Roof Cleaning Bromsgrove | Near Rubery | Washzilla",
    "description": "Bromsgrove roof cleaning from a firm based in neighbouring Rubery. Catshill, Sidemoor, Aston Fields and Lickey End. Fixed quote from photos, no deposit.",
    "kicker": "Just down the road from Rubery",
    "intro": "We are based in Rubery, a few miles up the road, so Bromsgrove is close to home. Catshill, Sidemoor, Aston Fields, Lickey End: send a photo and we will price it.",
    "hero": [
      "washzilla-clean-roof-with-guttering-along-the-eaves.webp",
      "Clean roof with guttering along the eaves"
    ],
    "blocks": [
      {
        "t": "reviews",
        "h": "What our roof customers wrote",
        "tone": "card",
        "items": [
          [
            "Really happy with the results washzilla achieved cleaning our roof it’s come up lovely would highly recommend. Will be getting them out to do our driveway soon 🙂 Thanks guys.",
            "Lyndsey Sharp"
          ],
          [
            "Our roof was looking tired and old had moss falling onto our drive it was that bad! Josh managed to get it looking brand new was very surprised at how good it looked too service from a top company.",
            "Chad"
          ],
          [
            "Great company done a fantastic job on my roof would highly recommend 😀",
            "doreen garbett"
          ]
        ]
      },
      {
        "t": "areas",
        "h": "Around Bromsgrove",
        "tone": "dark",
        "items": [
          [
            "Catshill and Lickey End",
            "Close to the Lickey Hills. Homes near trees collect leaf litter in the gutters, which keeps the lower courses damp."
          ],
          [
            "Sidemoor",
            "Extensions and garages are often flatter and slower to dry than the main roof. Include them in the photos."
          ],
          [
            "Aston Fields",
            "Where older houses sit beside newer ones, tell us the age if you know it so we pick the right method."
          ],
          [
            "Town centre",
            "Bromsgrove's town centre has been a conservation area since 1968. Check with the council if your building is listed."
          ]
        ]
      },
      {
        "t": "text",
        "h": "A local firm, so a visit is easy to arrange",
        "tone": "paper",
        "p": [
          "When photos do not tell the whole story, being nearby helps: we can come and look before giving you a figure. That is useful for steep pitches, several roof levels or a conservatory tucked under the slope."
        ]
      },
      {
        "t": "table",
        "h": "Bromsgrove roof prices",
        "tone": "dark",
        "head": [
          "Job",
          "Price"
        ],
        "rows": [
          [
            "Typical house roof",
            "£700 to £900"
          ],
          [
            "Smallest job we take on",
            "£150"
          ],
          [
            "Deposit",
            "None"
          ],
          [
            "Payment",
            "When the work is complete"
          ]
        ]
      },
      {
        "t": "photos",
        "h": "Recent roof finishes",
        "tone": "card",
        "imgs": [
          [
            "washzilla-clean-tiled-roof-at-sunset.webp",
            "Clean tiled roof"
          ],
          [
            "washzilla-clean-porch-roof-and-gutter-line.webp",
            "Porch roof after clearing"
          ]
        ]
      }
    ],
    "faqTitle": "Bromsgrove questions",
    "faqs": [
      [
        "How soon can you look at my roof?",
        "Send photos first. We usually come back with a quote or a visit time within 24 hours."
      ],
      [
        "Do you do the gutters at the same time?",
        "We clear the moss and debris our roof work puts into them."
      ],
      [
        "Is a roof clean worth it before winter?",
        "If moss is thick, yes. It holds water, and water that freezes is hard on tiles."
      ]
    ]
  }
] as AreaPage[]));
