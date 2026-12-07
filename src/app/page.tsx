import type { Metadata } from "next";
import Link from "next/link";
import { getPosts } from "@/lib/sanity";
import { GENRES, fmtDate, postHref, type Post } from "@/components/PostList";
import GemCard from "@/components/GemCard";
import DepthGauge from "@/components/DepthGauge";
import Hero from "@/components/Hero";
import Bulletins from "@/components/Bulletins";
import { urlFor } from "@/lib/sanityImage";
import Ruby from "@/components/Ruby";
import { LAYERS } from "@/components/layers";

export const dynamic = "force-dynamic";

// the newest story, wherever it sits in the list
function newest(posts: Post[]): Post | undefined {
  return [...posts].sort((a, b) => +new Date(b.publishedAt ?? 0) - +new Date(a.publishedAt ?? 0))[0];
}

// Sharing the main site shows the ruby, the real favicon, not any single story
export const metadata: Metadata = {
  title: { absolute: "Jewel in the Mines | Stories of discovery, faith, and adventure" },
  alternates: { canonical: "/" },
  description: "Stories of discovery, faith, and adventure.",
  openGraph: {
    title: "Jewel in the Mines",
    description: "Stories of discovery, faith, and adventure.",
    url: "/",
    images: [{ url: "/og-ruby.png", width: 512, height: 512, alt: "Jewel in the Mines" }],
  },
  twitter: {
    card: "summary",
    title: "Jewel in the Mines",
    description: "Stories of discovery, faith, and adventure.",
    images: ["/og-ruby.png"],
  },
};

export default async function Home() {
  const posts: Post[] = await getPosts();

  if (!posts || posts.length === 0) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center">
        <p className="text-lg text-muted">No posts found.</p>
      </main>
    );
  }

  const layers = GENRES.map((g, i) => ({
    ...g,
    ...LAYERS[i],
    depth: i * 100,
    id: `level-${g.name.toLowerCase()}`,
    items: posts.filter((p) => p.category?.toLowerCase() === g.name.toLowerCase()),
  })).filter((l) => l.items.length > 0);

  return (
    <main>
      <Hero
        latest={(() => {
          const l = newest(posts);
          return l
            ? {
                title: l.title,
                href: postHref(l),
                img: l.mainImage ? urlFor(l.mainImage) : undefined,
                excerpt: l.excerpt,
                date: fmtDate(l.publishedAt),
                category: l.category,
              }
            : undefined;
        })()}
      >
        <Bulletins
          items={GENRES.map((g) => ({
            name: g.name,
            href: `/${g.name.toLowerCase()}`,
            stories: posts
              .filter((p) => p.category?.toLowerCase() === g.name.toLowerCase())
              .slice(0, 5)
              .map((p) => ({ title: p.title, img: p.mainImage ? urlFor(p.mainImage) : undefined })),
          }))}
        />
      </Hero>
      {layers.map((l) => {
        const fg = l.dark ? "#f3e9d6" : "#1d1b18";
        return (
          <section
            key={l.name}
            id={l.id}
            aria-labelledby={`${l.id}-h`}
            className="border-b border-black/10 px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
            style={{ background: l.bg, color: fg }}
          >
            <div className="mx-auto max-w-6xl">
              <header className="mb-6 flex items-baseline justify-between gap-4">
                <div className="flex flex-wrap items-baseline gap-x-4">
                  <h2 id={`${l.id}-h`} className="text-2xl font-normal sm:text-3xl">
                    {l.name}
                  </h2>
                  <p className="basis-full text-[0.65rem] uppercase tracking-[0.2em] opacity-70 sm:basis-auto sm:text-xs sm:tracking-[0.25em] sm:opacity-60">
                    {l.depth === 0 ? "Surface" : `${l.depth} m`} &middot; {l.motif}
                  </p>
                </div>
                <Link
                  href={`/${l.name.toLowerCase()}`}
                  className="shrink-0 text-sm underline underline-offset-4 hover:opacity-70"
                >
                  View all {l.items.length} &rarr;
                </Link>
              </header>

              <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-6">
                {l.items.slice(0, 4).map((p) => (
                  <GemCard key={p._id} post={p} dark={l.dark} />
                ))}
              </ul>
            </div>
          </section>
        );
      })}
      <section id="depth-end" className="bg-[#3a2e23] px-4 py-12 text-center text-[#f3e9d6] sm:py-16">
        <Ruby className="mx-auto size-8" />
        <h2 className="mt-4 text-2xl font-normal sm:text-3xl">That is as deep as it goes.</h2>
        <p className="mx-auto mt-4 max-w-md leading-relaxed text-[#f3e9d6]/70">
          Every story above is a treasure!
        </p>
      </section>
      <DepthGauge levels={layers.map((l) => ({ id: l.id, name: l.name, depth: l.depth }))} />
    </main>
  );
}
