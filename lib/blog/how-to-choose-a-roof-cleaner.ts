import type { Post } from "./types";

const ca = "https://www.citizensadvice.org.uk/about-us/media-centre/press-releases/citizens-advice-says-roofing-scams-are-leaving-people-thousands-of-pounds-out-of-pocket/";
const cov = "https://www.coventry.gov.uk/trading-standards/rogue-traders-doorstep-crime/6";
const nfrc = "https://www.nfrc.co.uk/asset/573FB9FB%2DCF9D%2D4C29%2DAEB33A069570EEE5";

export const post: Post = {
  slug: "how-to-choose-a-roof-cleaner",
  title: "How to choose a roof cleaner (and spot a dodgy one)",
  metaTitle: "How to Choose a Roof Cleaner: 2027 Checklist | Washzilla",
  description: "How to choose a roof cleaner: the questions to ask, warning signs of doorstep scams, what a written quote should say and your right to cancel.",
  excerpt: "A knock at the door and a worried face looking at your ridge tiles? Read this before you say yes.",
  date: "2027-01-11",
  category: "Roof cleaning",
  hero: "washzilla-bungalow-roof-from-the-front.webp",
  heroAlt: "Bungalow with a tiled roof seen from the front",
  heroIsPhoto: true,
  quick: "Choose a roof cleaner who inspects the roof, gives a written fixed quote, explains the method, shows insurance documents for the work and does not rush you. Be very wary of anyone who knocks on your door with an urgent problem and wants an answer today.",
  sections: [
    {
      id: "warning",
      h: "What are the warning signs of a roofing scam?",
      blocks: [
        { t: "p", x: "The biggest warning sign is someone turning up uninvited. Citizens Advice reported in October 2026 that [doorstep sales tactics featured in 77% of suspected roofing scams](" + ca + ") it saw, and that rogue roofers were inventing problems and charging for repairs that never happened." },
        { t: "ul", items: ["They noticed your roof “while passing” and it is suddenly an emergency.", "The price is only good today.", "They want money up front, preferably in cash.", "There is no business address or nothing in writing.", "They get oddly vague when you say you will think about it."] },
        { t: "p", x: "A real roof problem will still be there tomorrow. Moss is famously not a sprinter." },
      ],
    },
    {
      id: "ask",
      h: "What should you ask before booking?",
      blocks: [
        { t: "table", head: ["Question", "A good answer sounds like"], rows: [
          ["How will you clean it?", "A named method, chosen for your tile, without high pressure"],
          ["Will you walk on my roof?", "A clear plan for access that protects the tiles"],
          ["Can I see your insurance?", "Documents that cover this kind of work"],
          ["What is the total price?", "A fixed figure in writing"],
          ["What is guaranteed?", "Written terms, with a time limit"],
        ] },
        { t: "p", x: "The method question sorts people quickly. The National Federation of Roofing Contractors says [pressure washing to remove moss is not recommended](" + nfrc + ") because it can force water into the roof space." },
        { t: "p", x: "For our part: we do not walk on your tiles, we give a fixed quote, and there is no deposit. Our moss guarantee is written and lasts 3 years. See [how we clean roofs](/services/roof-cleaning)." },
        { t: "img", src: "washzilla-clean-porch-roof-and-gutter-line.webp", alt: "Clean porch roof and gutter line beside a brick house", cap: "Ask where the debris goes. The gutters should not be the answer." },
      ],
    },
    {
      id: "quote",
      h: "What should a written roof cleaning quote include?",
      blocks: [
        { t: "ol", items: ["The business name, address and phone number", "Which roof areas are included", "The method and any treatment used", "What happens to gutters and fallen moss", "The total price and when it is payable", "The guarantee terms, and what they do not cover"] },
        { t: "p", x: "Compare quotes line by line, not just by the bottom figure. A cheap one that skips treatment and gutters is not the same job. Our [roof cleaning cost guide](/blog/roof-cleaning-cost) shows typical prices by size." },
      ],
    },
    {
      id: "cancel",
      h: "Can you change your mind after agreeing at home?",
      blocks: [
        { t: "p", x: "Often, yes. Coventry trading standards says [the law gives you 14 days to cancel contracts signed in the home](" + cov + ") where the work costs more than £42, and that the trader must give you your cancellation rights in writing. There are exceptions and conditions, so check the guidance for your situation." },
        { t: "p", x: "If someone has pressured you, talk to Citizens Advice or your local trading standards. There is no prize for being polite to a scammer." },
        { t: "p", x: "Want a calm, no-rush second opinion? [Send us photos](/contact) and we will tell you if we think it needs doing at all." },
      ],
    },
  ],
  faqs: [
    ["Should I pay a deposit for roof cleaning?", "Be cautious about large payments up front. We take no deposit and you pay on completion."],
    ["Is a doorstep roof cleaner always a scam?", "No, but uninvited offers with pressure to decide quickly are a common scam pattern. Check before you agree."],
    ["How long should a roof cleaning guarantee last?", "It varies. Ours is a written 3-year guarantee against moss coming back."],
    ["Do I need my roof cleaned at all?", "Not always. A few patches with clear gutters and no leaks can often be left."],
  ],
  related: ["roof-cleaning-cost", "how-to-remove-moss-from-a-roof", "lichen-and-black-stains-on-roof-tiles"],
  service: { href: "/services/roof-cleaning", label: "roof cleaning" },
};
