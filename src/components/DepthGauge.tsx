"use client";
import { useEffect, useState } from "react";
import Ruby from "./Ruby";

type Level = { id: string; name: string; depth: number };

/** A small gauge that follows the reader down the shaft. */
export default function DepthGauge({ levels }: { levels: Level[] }) {
  const [now, setNow] = useState<Level | null>(null);

  useEffect(() => {
    const onScroll = () => {
      // the layer under the middle of the screen is the one being read
      const mid = window.innerHeight * 0.5;
      let current: Level | null = null;
      for (const l of levels) {
        const r = document.getElementById(l.id)?.getBoundingClientRect();
        if (r && r.top <= mid && r.bottom > mid) current = l;
      }
      // stand down once the footer starts to appear, so it never sits on the footer
      const end = document.getElementById("depth-end");
      setNow(end && end.getBoundingClientRect().bottom <= window.innerHeight ? null : current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [levels]);

  return (
    <div
      aria-hidden
      className={`pointer-events-none fixed bottom-4 right-[4.5rem] z-40 flex items-center sm:bottom-6 sm:right-[5.5rem] gap-2 rounded-full border border-white/20 bg-[#1d1610]/85 px-4 py-2 text-xs tracking-widest text-[#f3e9d6] backdrop-blur transition-opacity duration-300 ${
        now ? "opacity-100" : "opacity-0"
      }`}
    >
      <Ruby className="size-3.5" />
      <span className="tabular-nums">{now ? `${now.depth} m` : ""}</span>
      <span className="text-[#f3e9d6]/60">{now?.name}</span>
    </div>
  );
}
