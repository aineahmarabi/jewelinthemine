import Link from "next/link";
import { urlFor } from "@/lib/sanityImage";
import { Favicon } from "./Ruby";
import { fmtDate, postHref, type Post } from "./PostList";

/** A story as a plain square picture, with its date and title below. */
export default function GemCard({ post, dark = false }: { post: Post; dark?: boolean }) {
  return (
    <li>
      <Link href={postHref(post)} className="group block">
        <div className="relative aspect-square w-full overflow-hidden bg-[#2a2119] shadow-md">
          {post.mainImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`${urlFor(post.mainImage)}?w=600&h=600&fit=crop&auto=format`}
              alt=""
              className="size-full object-cover transition duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            // no photo: the logo's own tilted ruby on a plain square
            <span className="grid size-full place-items-center bg-[#efe6d2]">
              <Favicon className="size-20" />
            </span>
          )}
          {/* a streak of light crosses on hover */}
          <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[320%]" />
        </div>
        <p className={`mt-3 text-[0.65rem] uppercase tracking-widest ${dark ? "text-[#f3e9d6]/65" : "text-[#6b5a45]"}`}>
          {fmtDate(post.publishedAt)}
        </p>
        <h3
          className={`mt-1 text-base font-normal leading-snug transition-colors group-hover:text-accent ${
            dark ? "text-[#f3e9d6]" : "text-ink"
          }`}
        >
          {post.title}
        </h3>
      </Link>
    </li>
  );
}
