import Link from "next/link";
import Ruby from "./Ruby";

type Latest = { title: string; href: string; img?: string; excerpt?: string; date?: string; category?: string };

/** Left: the newest story, always. Right (children): the categories, as a moving carousel. */
export default function Hero({ children, latest }: { children?: React.ReactNode; latest?: Latest }) {
  return (
    <section className="relative flex min-h-[calc(100svh-4.1rem)] items-center overflow-hidden border-b border-line px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="sr-only">Jewel in the Mines: lessons and stories from a career in mining</h1>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-6 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-8">
        <div>
          {/* who is writing, above the card */}
          <div className="mb-3 flex items-center gap-3">
            <Ruby className="size-5" />
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.15em] text-muted">
              Imelda Nasubo &middot; Mining Engineer
            </p>
          </div>

          <div className="relative isolate flex flex-col justify-end overflow-hidden bg-[#2a2119] p-6 text-white sm:p-8 lg:h-[28rem]">
            {/* the newest story's photograph */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={latest?.img ? `${latest.img}?w=900&h=1100&fit=crop&auto=format` : "/Ime.webp"}
              alt=""
              className="absolute inset-0 -z-20 size-full object-cover object-top"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/55 to-transparent" />

            {latest && (
              <>
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.25em] text-white/75">
                  Latest story{latest.category ? ` · ${latest.category}` : ""}
                </p>
                <h2 className="mt-3 text-3xl font-normal leading-[1.1] text-white lg:text-[2rem]">{latest.title}</h2>
                {latest.excerpt && (
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/80">{latest.excerpt}</p>
                )}
                {latest.date && <p className="mt-3 text-xs uppercase tracking-widest text-white/60">{latest.date}</p>}
              </>
            )}

            <div className="mt-5 flex flex-wrap gap-2">
              {/* the whole card leads to the latest story; "About" is the one other door */}
              <Link
                href={latest?.href ?? "#level-mining"}
                className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition after:absolute after:inset-0 after:content-[''] hover:opacity-90"
              >
                Read more &rarr;
              </Link>
              <Link
                href="/about"
                className="relative z-10 rounded-full border border-white/60 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white hover:text-ink"
              >
                About Imelda
              </Link>
            </div>
          </div>
        </div>

        <div className="min-w-0 self-center">{children}</div>
      </div>
    </section>
  );
}
