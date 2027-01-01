// Blog listing for /blog, the sitemap and related links. New posts: add a file in lib/blog and list it in lib/blog/index.ts.
import { blogPosts } from "./blog";

export type PostSummary = { slug: string; title: string; excerpt: string; date: string; category: string; image: string; alt: string };

const first: PostSummary = {
  slug: "roof-cleaning-cost",
  title: "Roof cleaning cost: what should you expect to pay?",
  excerpt: "Real prices by house size, what changes them, and how to tell a cheap quote from a good one.",
  date: "2026-12-17",
  category: "Roof cleaning",
  image: "/media/washzilla-clean-roof-with-guttering-along-the-eaves.webp",
  alt: "Cleaned tiled roof with guttering along the eaves",
};

// Newest first.
export const posts: PostSummary[] = [
  first,
  ...blogPosts.map((p) => ({ slug: p.slug, title: p.title, excerpt: p.excerpt, date: p.date, category: p.category, image: `/media/${p.hero}`, alt: p.heroAlt })),
].sort((a, b) => b.date.localeCompare(a.date));
