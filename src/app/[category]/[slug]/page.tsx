import { notFound } from "next/navigation";
import StoryPage from "@/components/StoryPage";
import { GENRES } from "@/components/PostList";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ category: string; slug: string }> };

export default async function Page({ params }: Props) {
  const { category, slug } = await params;
  if (!GENRES.some((g) => g.name.toLowerCase() === category.toLowerCase())) return notFound();
  return <StoryPage slug={slug} category={category} />;
}
