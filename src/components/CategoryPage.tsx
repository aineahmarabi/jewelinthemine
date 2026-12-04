import Link from "next/link";
import { getPosts } from "@/lib/sanity";
import { urlFor } from "@/lib/sanityImage";
import { LAYERS } from "./layers";
import { Favicon, RubyLarge } from "./Ruby";
import { GENRES, fmtDate, postHref, type Post } from "./PostList";

/**
 * A category is an index: its own colour on the left, every story listed on the right
 * like the contents page of a book.
 */
export default async function CategoryPage({ name }: { name: string }) {
  const all: Post[] = await getPosts();
  const posts = all.filter((p) => p.category?.toLowerCase() === name.toLowerCase());
  const idx = Math.max(0, GENRES.findIndex((g) => g.name === name));
  const L = LAYERS[idx];
  const blurb = GENRES[idx]?.blurb;
  const fg = L.dark ? "#f3e9d6" : "#1d1b18";
  const others = GENRES.filter((g) => g.name !== name);

  return (
    <main className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      {/* the category: stays in view while the list scrolls */}
      <header
        style={{ background: L.bg, color: fg }}
        className="relative flex flex-col justify-between overflow-hidden px-4 py-10 sm:px-8 lg:sticky lg:top-[4.1rem] lg:h-[calc(100svh-4.1rem)] lg:self-start lg:px-12 lg:py-14"
      >
        <RubyLarge className="pointer-events-none absolute -bottom-10 -right-10 size-72 opacity-[0.12]" />

        <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-[0.2em] opacity-75">
          <Link href="/" className="hover:underline">Home</Link>
          <span aria-hidden className="mx-2">/</span>
          <span className="font-semibold">{name}</span>
        </nav>

        <div className="my-10 lg:my-0">
          <p className="text-xs uppercase tracking-[0.25em] opacity-70">
            {String(idx + 1).padStart(2, "0")} &middot; {L.motif}
          </p>
          <h1 className="mt-3 text-5xl font-normal leading-none sm:text-7xl">{name}</h1>
          {blurb && <p className="mt-5 max-w-sm text-lg leading-relaxed opacity-80">{blurb}</p>}
          <p className="mt-6 text-sm opacity-75">
            {posts.length} {posts.length === 1 ? "story" : "stories"}
          </p>
        </div>

        {/* the other categories, one tap away */}
        <div>
          <p className="text-[0.65rem] uppercase tracking-[0.25em] opacity-65">Also in the mine</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {others.map((g) => (
              <li key={g.name}>
                <Link
                  href={`/${g.name.toLowerCase()}`}
                  style={{ borderColor: `${fg}55` }}
                  className="inline-block border px-3 py-1.5 text-sm transition hover:bg-black/10"
                >
                  {g.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </header>

      {/* the stories, as an index */}
      <section className="min-w-0 px-4 py-10 sm:px-8 lg:px-12 lg:py-14 xl:px-16">
        {posts.length === 0 ? (
          <p className="text-muted">Nothing here yet. Check back soon.</p>
        ) : (
          <ol className="border-t border-line">
            {posts.map((p, i) => (
              <li key={p._id} className="border-b border-line">
                <Link href={postHref(p)} className="group flex items-center gap-4 py-6 sm:gap-6">
                  <span className="w-8 shrink-0 font-serif text-2xl tabular-nums text-muted/60 transition-colors group-hover:text-accent sm:w-12 sm:text-3xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs uppercase tracking-[0.2em] text-muted">{fmtDate(p.publishedAt)}</span>
                    <span className="mt-1 block font-serif text-xl leading-snug text-ink transition-colors group-hover:text-accent sm:text-2xl">
                      {p.title}
                    </span>
                    {p.excerpt && (
                      <span className="mt-2 line-clamp-2 hidden text-sm leading-relaxed text-muted sm:block">
                        {p.excerpt}
                      </span>
                    )}
                  </span>
                  <span className="relative h-20 w-20 shrink-0 overflow-hidden bg-[#2a2119] sm:h-24 sm:w-32">
                    {p.mainImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={urlFor(p.mainImage)}
                        alt=""
                        className="size-full object-cover transition duration-700 ease-out group-hover:scale-110"
                      />
                    ) : (
                      <span className="grid size-full place-items-center">
                        <Favicon className="size-10" />
                      </span>
                    )}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </section>
    </main>
  );
}
