"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { RubyLarge } from "./Ruby";

export type Story = { title: string; img?: string };
export type Bulletin = { name: string; href: string; stories: Story[] };

/** One tall poster per category. Its stories take turns on it, each at its own unpredictable moment. */
function Poster({ b, i }: { b: Bulletin; i: number }) {
  const [n, setN] = useState(0);
  const total = b.stories.length;
  const s = b.stories[n];

  useEffect(() => {
    if (total < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t: ReturnType<typeof setTimeout>;
    const next = () => {
      t = setTimeout(() => {
        setN((v) => (v + 1) % total);
        next();
      }, 6500 + Math.random() * 5000);
    };
    t = setTimeout(next, 800 + Math.random() * 3500);
    return () => clearTimeout(t);
  }, [total]);

  return (
    <li className="poster-rise w-[13rem] shrink-0 snap-start sm:w-60" style={{ animationDelay: `${i * 90}ms` }}>
      <Link
        href={b.href}
        className="group relative block h-80 overflow-hidden bg-[#2a2119] text-white lg:h-[30rem]"
        aria-label={`${b.name}, ${total} ${total === 1 ? "story" : "stories"}`}
      >
        {/* the story on show */}
        {s?.img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={n} src={s.img} alt="" className="poster-img absolute inset-0 size-full object-cover" />
        ) : (
          <span key={n} className="poster-img absolute inset-0 grid place-items-center bg-[#3a2e23]">
            <RubyLarge className="size-20 opacity-90" />
          </span>
        )}
        <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/40" />

        {/* a streak of light crosses on hover */}
        <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[330%]" />

        <span className="absolute inset-x-0 top-0 block p-4">
          <span className="block font-serif text-xl leading-none sm:text-2xl lg:text-[1.35rem]">{b.name}</span>
          <span className="mt-2 block text-[0.65rem] tabular-nums uppercase tracking-widest text-white/75">
            {total ? `No. ${n + 1} of ${total}` : ""}
          </span>
        </span>

        <span className="absolute inset-x-0 bottom-0 p-4">
          <span key={n} className="poster-line block text-sm font-medium leading-snug sm:text-base">
            {s?.title ?? "Nothing here yet"}
          </span>
          <span className="mt-3 block h-0.5 w-full origin-left scale-x-[0.12] bg-[#e5535b] transition-transform duration-500 group-hover:scale-x-100" />
        </span>
      </Link>
    </li>
  );
}

export default function Bulletins({ items }: { items: Bulletin[] }) {
  const track = useRef<HTMLUListElement>(null);
  const paused = useRef(false);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const step = (el.firstElementChild as HTMLElement | null)?.getBoundingClientRect().width ?? 240;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else el.scrollBy({ left: dir * (step + 12), behavior: "smooth" });
  };

  // the carousel starts on its own and rests while a visitor is on it
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (!paused.current) go(1);
    }, 8000);
    return () => clearInterval(id);
  }, []);

  const arrow =
    "absolute top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-lg transition hover:scale-105 hover:bg-accent hover:text-white";

  return (
    <div
      className="relative"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
    >
      <ul
        ref={track}
        aria-label="Categories and their latest stories"
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((b, i) => (
          <Poster key={b.name} b={b} i={i} />
        ))}
      </ul>
      <button type="button" onClick={() => go(-1)} className={`${arrow} left-2`} aria-label="Previous categories">
        &larr;
      </button>
      <button type="button" onClick={() => go(1)} className={`${arrow} right-2`} aria-label="Next categories">
        &rarr;
      </button>
    </div>
  );
}
