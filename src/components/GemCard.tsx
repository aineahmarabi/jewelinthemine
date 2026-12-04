import Link from "next/link";
import { urlFor } from "@/lib/sanityImage";
import { RubyLarge as Ruby } from "./Ruby";
import { fmtDate, postHref, type Post } from "./PostList";

// A brilliant-cut silhouette, the same shape as the ruby in the favicon
const CUT = "polygon(20% 3%, 80% 3%, 99% 32%, 99% 50%, 50% 98%, 1% 50%, 1% 32%)";

/** A story as a cut gem embedded in the rock. */
export default function GemCard({ post, dark = false }: { post: Post; dark?: boolean }) {
  return (
    <li>
      <Link href={postHref(post)} className="group block text-center">
        <div className="relative mx-auto aspect-square w-full max-w-[11.5rem] drop-shadow-[0_16px_12px_rgba(20,10,0,0.35)] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:rotate-[-2deg] group-focus-visible:-translate-y-1.5">
          {/* no photo: show the favicon ruby itself */}
          {!post.mainImage && <Ruby className="absolute inset-0 size-full" />}
          <div
            className={`absolute inset-0 overflow-hidden ${post.mainImage ? "bg-[#2a2119]" : "hidden"}`}
            style={{ clipPath: CUT }}
          >
            {post.mainImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={urlFor(post.mainImage)} alt="" className="size-full object-cover" />
            ) : null}
            {/* facets */}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
              <polygon points="20,3 50,3 36,32" fill="rgba(255,255,255,.22)" />
              <polygon points="50,3 80,3 64,32" fill="rgba(255,255,255,.08)" />
              <polygon points="1,50 36,50 50,98" fill="rgba(0,0,0,.2)" />
              <polygon points="99,50 64,50 50,98" fill="rgba(0,0,0,.32)" />
              <g stroke="rgba(255,255,255,.4)" strokeWidth=".5" fill="none">
                <path d="M1 32H99M20 3L36 32M80 3L64 32M50 3L36 32M50 3L64 32M1 50H99M36 32L36 50M64 32L64 50M36 50L50 98M64 50L50 98" />
              </g>
            </svg>
            {/* sheen that sweeps across on hover */}
            <span className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[320%]" />
          </div>
        </div>
        <p className={`mt-2 text-[0.65rem] uppercase tracking-widest ${dark ? "text-[#f3e9d6]/65" : "text-[#6b5a45]"}`}>
          {fmtDate(post.publishedAt)}
        </p>
        <h3
          className={`mx-auto mt-1 max-w-[16rem] text-base font-normal leading-snug ${dark ? "text-[#f3e9d6]" : "text-ink"}`}
        >
          {post.title}
        </h3>
      </Link>
    </li>
  );
}
