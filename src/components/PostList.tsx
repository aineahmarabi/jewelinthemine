import Link from "next/link";
import { urlFor } from "@/lib/sanityImage";

export type Post = {
  _id: string;
  title: string;
  slug: { current: string };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  mainImage?: any;
  excerpt?: string;
  publishedAt?: string;
  category?: string;
  author?: { name?: string };
};

export const GENRES = [
  { name: "Mining", blurb: "Field notes from the pit, the plant and the people who keep both running." },
  { name: "Mentorship", blurb: "Lessons passed hand to hand: what I was taught and what I try to pass on." },
  { name: "Faith", blurb: "Where belief meets ordinary days: gratitude, God's sovereignty, grace and mercy" },
  { name: "Travel", blurb: "Roads, places and the history nobody handed us in school." },
  { name: "Reflections", blurb: "Quiet pages written to make sense of a season." },
  { name: "Relationship", blurb: "Family, friendship and love: the people who shape us." },
];

export const fmtDate = (d?: string) =>
  d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "";

/** Where a story lives: /category/story */
export const postHref = (p: Post) =>
  p.category ? `/${p.category.toLowerCase()}/${p.slug.current}` : `/blog/${p.slug.current}`;

/** One story: date and genre, a serif title, a short excerpt, a small picture. */
export function PostRow({ post }: { post: Post }) {
  return (
    <li>
      <Link
        href={postHref(post)}
        className="group grid gap-4 border-t border-line py-7 sm:grid-cols-[1fr_8rem] sm:gap-8"
      >
        <div>
          <p className="text-xs uppercase tracking-widest text-muted">
            {fmtDate(post.publishedAt)}
            {post.category && <span> &middot; {post.category}</span>}
          </p>
          <h3 className="mt-2 text-2xl font-normal leading-snug text-ink group-hover:text-accent">{post.title}</h3>
          {post.excerpt && (
            <p className="mt-2 line-clamp-2 max-w-2xl leading-relaxed text-muted">{post.excerpt}</p>
          )}
        </div>
        {post.mainImage && (
          <div className="order-first aspect-[4/3] overflow-hidden rounded-lg bg-line/50 sm:order-none sm:aspect-square">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={urlFor(post.mainImage)} alt="" className="size-full object-contain" />
          </div>
        )}
      </Link>
    </li>
  );
}

/** Equal-weight card: picture, genre and date, serif title. */
export function PostCard({ post }: { post: Post }) {
  return (
    <li>
      <Link
        href={postHref(post)}
        className="group block h-full rounded-2xl border border-line bg-white p-3 shadow-[0_1px_2px_rgba(60,40,20,0.06),0_10px_24px_-14px_rgba(60,40,20,0.35)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_2px_4px_rgba(60,40,20,0.08),0_22px_34px_-16px_rgba(60,40,20,0.45)]"
      >
        <div className="aspect-[4/5] overflow-hidden rounded-xl bg-[#f1ece0]">
          {post.mainImage && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={urlFor(post.mainImage)}
              alt=""
              className="size-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
            />
          )}
        </div>
        <p className="mt-4 px-1 text-xs uppercase tracking-widest text-accent">
          {post.category}
          {post.publishedAt && <span> &middot; {fmtDate(post.publishedAt)}</span>}
        </p>
        <h3 className="mt-1.5 px-1 pb-2 text-xl font-normal leading-snug text-ink">{post.title}</h3>
      </Link>
    </li>
  );
}
