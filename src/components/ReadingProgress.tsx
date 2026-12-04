"use client";
import { useEffect, useState } from "react";
import { RubyLarge } from "./Ruby";

/** A ruby that travels along a thin line as the story is read. */
export default function ReadingProgress({ targetId }: { targetId: string }) {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = document.getElementById(targetId);
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight * 0.5;
      setPct(Math.min(1, Math.max(0, (window.innerHeight * 0.25 - r.top) / total)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [targetId]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[55] h-1 bg-black/5">
      <div className="h-full bg-accent" style={{ width: `${pct * 100}%` }} />
      <span className="absolute top-[3px] -translate-x-1/2" style={{ left: `${pct * 100}%` }}>
        <RubyLarge className="size-4 drop-shadow" />
      </span>
    </div>
  );
}
