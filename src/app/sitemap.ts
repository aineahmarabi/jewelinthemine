import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/sanity";
import { GENRES, postHref, type Post } from "@/components/PostList";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.jewelinthemines.com").replace(/\/$/, "");

// regenerate hourly so new stories appear without a redeploy
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let posts: Post[] = [];
  try {
    posts = await getPosts();
  } catch {
    // if the CMS is unreachable, still serve the fixed pages
  }
  const newest = posts[0]?.publishedAt ? new Date(posts[0].publishedAt) : new Date();

  return [
    { url: `${SITE}/`, lastModified: newest, changeFrequency: "weekly", priority: 1 },
    ...GENRES.map((g) => ({
      url: `${SITE}/${g.name.toLowerCase()}`,
      lastModified: newest,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    { url: `${SITE}/about`, changeFrequency: "yearly" as const, priority: 0.5 },
    { url: `${SITE}/contact`, changeFrequency: "yearly" as const, priority: 0.3 },
    ...posts
      .filter((p) => p.slug?.current)
      .map((p) => ({
        url: `${SITE}${postHref(p)}`,
        lastModified: p.publishedAt ? new Date(p.publishedAt) : undefined,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
  ];
}
