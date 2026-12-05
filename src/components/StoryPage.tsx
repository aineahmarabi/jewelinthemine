import { getPostBySlug, getPosts } from "@/lib/sanity";
import { urlFor } from "@/lib/sanityImage";
import { notFound } from "next/navigation";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import ShareButtons from "@/components/ShareButtons";
import GemCard from "@/components/GemCard";
import ReadingProgress from "@/components/ReadingProgress";
import { Favicon } from "@/components/Ruby";
import { LAYERS } from "@/components/layers";
import { GENRES, fmtDate, postHref, type Post } from "@/components/PostList";
import Link from "next/link";

// the story text, set for reading: generous size, line height and paragraph spacing
const body: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="mb-6 leading-[1.85] text-ink/90">{children}</p>,
    h2: ({ children }) => <h2 className="mb-4 mt-12 text-3xl font-normal leading-tight">{children}</h2>,
    h3: ({ children }) => <h3 className="mb-3 mt-10 text-2xl font-normal leading-tight">{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="my-8 border-l-4 border-accent pl-6 font-serif text-xl italic leading-relaxed text-muted">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="mb-6 list-disc space-y-2 pl-6 leading-[1.8]">{children}</ul>,
    number: ({ children }) => <ol className="mb-6 list-decimal space-y-2 pl-6 leading-[1.8]">{children}</ol>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
    link: ({ children, value }) => (
      <a href={value?.href} className="text-accent underline underline-offset-4 hover:opacity-80">
        {children}
      </a>
    ),
  },
};

// minutes to read, from the portable text body
function readingTime(b: unknown): number {
  if (!Array.isArray(b)) return 1;
  const words = b
    .map((x: { children?: { text?: string }[] }) => (x.children ?? []).map((c) => c.text ?? "").join(" "))
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export default async function StoryPage({ slug, category }: { slug: string; category: string }) {
  const post = await getPostBySlug(slug);

  // a story only lives under its own category
  if (!post || String(post.category ?? "").toLowerCase() !== category.toLowerCase()) return notFound();

  const site = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.jewelinthemines.com").replace(/\/$/, "");
  const currentUrl = `${site}/${category.toLowerCase()}/${slug}`;
  const all: Post[] = await getPosts();

  const gi = Math.max(0, GENRES.findIndex((g) => g.name.toLowerCase() === category.toLowerCase()));
  const L = LAYERS[gi];
  const fg = L.dark ? "#f3e9d6" : "#1d1b18";
  const catHref = `/${GENRES[gi].name.toLowerCase()}`;
  const sameCat = all.filter((p) => p.category && p.category === post.category);
  const at = sameCat.findIndex((p) => p.slug?.current === slug);
  const next = (at >= 0 && at < sameCat.length - 1 ? sameCat[at + 1] : sameCat[at - 1]) ?? null;
  const more = sameCat.filter((p) => p.slug?.current !== slug && p._id !== next?._id).slice(0, 4);
  const mins = readingTime(post.body);

  // structured data so search engines understand this is an article
  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt || undefined,
    datePublished: post.publishedAt,
    mainEntityOfPage: currentUrl,
    image: post.mainImage ? [`${urlFor(post.mainImage)}?w=1200&fm=jpg&q=82`] : undefined,
    author: { "@type": "Person", name: post.author?.name || "Imelda Nasubo" },
    publisher: { "@type": "Organization", name: "Jewel in the Mines", logo: { "@type": "ImageObject", url: `${site}/og-ruby.png` } },
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <ReadingProgress targetId="story-text" />

      <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {/* the photograph: stays in view while the story scrolls */}
        <header
          style={{ background: L.bg }}
          className="relative isolate flex h-[28rem] flex-col justify-end overflow-hidden text-white sm:h-[34rem] lg:sticky lg:top-[4.1rem] lg:h-[calc(100svh-4.1rem)] lg:self-start"
        >
          {post.mainImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={urlFor(post.mainImage)} alt="" className="absolute inset-0 -z-20 size-full object-cover" />
          ) : (
            <span className="absolute inset-0 -z-20 grid place-items-center">
              <Favicon className="size-32" />
            </span>
          )}
          <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />

          <div className="p-6 sm:p-10">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/80"
            >
              <Link href="/" className="hover:underline">
                Home
              </Link>
              <span aria-hidden>/</span>
              <Link
                href={catHref}
                style={{ background: L.bg, color: fg }}
                className="px-2.5 py-1 font-semibold transition hover:opacity-90"
              >
                {post.category}
              </Link>
            </nav>
            <h1 className="mt-5 text-4xl font-normal leading-[1.08] sm:text-5xl">{post.title}</h1>
            <p className="mt-4 text-sm text-white/80">
              {fmtDate(post.publishedAt)}
              {post.author?.name && <span> &middot; {post.author.name}</span>}
              <span> &middot; {mins} min read</span>
            </p>
          </div>
        </header>

        {/* the story */}
        <article className="min-w-0 px-4 py-12 sm:px-8 lg:px-12 lg:py-20 xl:px-20">
          <div className="mx-auto max-w-[40rem]">
            {post.excerpt && (
              <p className="mb-10 border-l-4 border-accent pl-5 font-serif text-xl italic leading-relaxed text-ink/80 sm:text-2xl">
                {post.excerpt}
              </p>
            )}

            <div id="story-text" className="story-body text-lg text-ink">
              <PortableText value={post.body} components={body} />
            </div>

            <div className="mt-14 border-t border-line pt-8">
              <ShareButtons
                url={currentUrl}
                title={post.title}
                excerpt={post.excerpt || ""}
                className="flex flex-wrap gap-3"
              />
            </div>
          </div>
        </article>
      </div>

      {/* the next find, big */}
      {next && (
        <Link href={postHref(next)} className="group relative isolate block overflow-hidden bg-[#2a2119] text-white">
          {next.mainImage && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={urlFor(next.mainImage)}
              alt=""
              className="absolute inset-0 -z-20 size-full object-cover opacity-80 transition duration-1000 ease-out group-hover:scale-105"
            />
          )}
          <span className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/55 to-black/20" />
          <span className="mx-auto block max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <span className="text-xs uppercase tracking-[0.3em] text-white/75">Next find in {post.category}</span>
            <span className="mt-4 block max-w-2xl font-serif text-3xl leading-tight sm:text-5xl">{next.title}</span>
            <span className="mt-6 inline-block border-b border-white/70 pb-1 text-sm transition group-hover:border-white">
              Continue reading &rarr;
            </span>
          </span>
        </Link>
      )}

      {more.length > 0 && (
        <section style={{ background: L.bg, color: fg }} className="px-4 py-10 sm:px-6 sm:py-14">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 flex items-baseline justify-between gap-4">
              <h2 className="text-2xl font-normal sm:text-3xl">More from {post.category}</h2>
              <Link href={catHref} className="text-sm underline underline-offset-4 hover:opacity-70">
                View all &rarr;
              </Link>
            </div>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
              {more.map((p) => (
                <GemCard key={p._id} post={p} dark={L.dark} />
              ))}
            </ul>
          </div>
        </section>
      )}
    </main>
  );
}
