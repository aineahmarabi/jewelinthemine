import Image from "next/image";
import Link from "next/link";
import Ruby from "./Ruby";

/** Left: who and what, over her portrait. Right (children): the categories, as a moving carousel. */
export default function Hero({ children }: { children?: React.ReactNode }) {
  return (
    <section className="relative flex min-h-[calc(100svh-4.1rem)] items-center overflow-hidden border-b border-line px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-6 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-8">
        <div className="relative isolate flex flex-col justify-end overflow-hidden bg-[#2a2119] p-6 text-white sm:p-8 lg:h-[30rem]">
          <Image
            src="/Ime.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 22rem, 100vw"
            className="-z-20 object-cover object-top"
            priority
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/55 to-transparent" />

          <div className="flex items-center gap-3">
            <Ruby className="size-5" />
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-white/80">
              Imelda Nasubo &middot; Mining Engineer
            </p>
          </div>
          <h1 className="mt-3 text-3xl font-normal leading-[1.1] text-white lg:text-[2rem]">
            Lessons and stories from a career in mining.
          </h1>
          <p className="mt-3 font-serif italic text-[#f4a6ab]">Stories of discovery, faith, and adventure.</p>
          <p className="mt-2 text-sm leading-relaxed text-white/80">
            Writing on mining, mentorship, faith, travel, reflection and relationships, from the mine site to everyday
            life.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href="#level-mining"
              className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Read the stories
            </a>
            <Link
              href="/about"
              className="rounded-full border border-white/60 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white hover:text-ink"
            >
              About Imelda
            </Link>
          </div>
        </div>

        <div className="min-w-0 self-center">{children}</div>
      </div>
    </section>
  );
}
