import { notFound, permanentRedirect } from "next/navigation";
import { getPostBySlug } from "@/lib/sanity";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

// Old links (/blog/story) now lead to /category/story
export default async function LegacyStory({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return notFound();
  const category = String(post.category ?? "").toLowerCase();
  if (!category) return notFound();
  permanentRedirect(`/${category}/${slug}`);
}
