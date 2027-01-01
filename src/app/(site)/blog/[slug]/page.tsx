import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPosts } from "@/components/site/blog/blogData";
import BlogPostPage from "@/components/site/blog/BlogPostPage";

/* Wait for the whole page before showing it, so no loading placeholder is needed. */
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

/* Every post in blogData.ts gets a page. */
export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  return post ? { title: `${post.title} | Safi Eye Care`, description: post.excerpt } : { title: "Page Not Found | Safi Eye Care" };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();
  return <BlogPostPage post={post} />;
}
