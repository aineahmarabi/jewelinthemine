import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPostBySlug } from "@/lib/sanity";
import { urlFor } from "@/lib/sanityImage";
import StoryPage from "@/components/StoryPage";
import { GENRES } from "@/components/PostList";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ category: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  const url = `/${category.toLowerCase()}/${slug}`;
  const description = post.excerpt || "Stories of discovery, faith, and adventure.";
  // the story's own photo, cropped to the shape link previews like
  const images = post.mainImage ? [`${urlFor(post.mainImage)}?w=1200&h=630&fit=crop&auto=format`] : undefined;
  return {
    title: `${post.title} | Jewel in the Mines`,
    description,
    alternates: { canonical: url },
    openGraph: { title: post.title, description, url, type: "article", images, publishedTime: post.publishedAt },
    twitter: { card: "summary_large_image", title: post.title, description, images },
  };
}

export default async function Page({ params }: Props) {
  const { category, slug } = await params;
  if (!GENRES.some((g) => g.name.toLowerCase() === category.toLowerCase())) return notFound();
  return <StoryPage slug={slug} category={category} />;
}
