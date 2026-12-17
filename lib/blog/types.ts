// A blog post is plain data. Inline text supports [link text](url) and **bold**.
export type Block =
  | { t: "p"; x: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "table"; head: string[]; rows: string[][]; note?: string }
  | { t: "img"; src: string; alt: string; cap: string }
  | { t: "quote"; x: string; by: string };

export type Section = { id: string; h: string; blocks: Block[] };

export type Post = {
  slug: string;
  title: string; // H1
  metaTitle: string; // <title>, about 60 characters
  description: string; // meta description, about 155 characters
  excerpt: string; // blog index card
  date: string; // ISO
  category: string;
  hero: string; // path under /media
  heroAlt: string;
  heroIsPhoto: boolean; // false = branded title card, so social previews use the default image
  quick: string; // quick answer, plain
  sections: Section[];
  faqs: [string, string][];
  related: string[]; // other post slugs
  service: { href: string; label: string };
};
