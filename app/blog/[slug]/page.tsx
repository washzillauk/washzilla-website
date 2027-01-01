import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogArticle from "@/components/BlogArticle";
import { blogPosts } from "@/lib/blog";
import { livePosts } from "@/lib/live";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post || !(await livePosts()).some((p) => p.slug === slug)) return {};
  const url = `${site.url}/blog/${post.slug}`;
  const image = post.heroIsPhoto ? `/media/${post.hero}` : "/og-image.jpg";
  return {
    title: { absolute: post.metaTitle },
    description: post.description,
    alternates: { canonical: url },
    openGraph: { type: "article", title: post.metaTitle, description: post.description, url, images: [image] },
    twitter: { card: "summary_large_image", title: post.metaTitle, description: post.description, images: [image] },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post || !(await livePosts()).some((p) => p.slug === slug)) notFound();
  return <BlogArticle post={post} />;
}
