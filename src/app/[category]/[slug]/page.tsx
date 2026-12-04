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
  // the story's own photograph, whole and uncropped (size read from the Sanity asset id)
  let images: { url: string; width?: number; height?: number; alt: string }[] | undefined;
  if (post.mainImage) {
    const dims = /-(\d+)x(\d+)-/.exec(String(post.mainImage.asset?._ref ?? ""));
    const ow = dims ? +dims[1] : undefined;
    const oh = dims ? +dims[2] : undefined;
    const w = ow ? Math.min(1200, ow) : 1200;
    images = [
      {
        url: `${urlFor(post.mainImage)}?w=${w}&fm=jpg&q=82`,
        width: w,
        height: ow && oh ? Math.round((w * oh) / ow) : undefined,
        alt: post.title,
      },
    ];
  }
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
