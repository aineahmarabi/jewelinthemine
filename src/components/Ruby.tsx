"use client";
import { useEffect, useRef } from "react";

/**
 * The actual favicon, used as the site mark. Every so often a streak of light crosses it.
 * The gap before each flash is random, so no two rubies share a rhythm.
 */
export default function Ruby({ className = "size-6" }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    let timer: ReturnType<typeof setTimeout>;
    const schedule = () => {
      timer = setTimeout(() => {
        el.classList.remove("ruby-go");
        void el.offsetWidth; // restart the animation
        el.classList.add("ruby-go");
      }, 1500 + Math.random() * 11000);
    };
    const done = () => {
      el.classList.remove("ruby-go");
      schedule();
    };
    el.addEventListener("animationend", done);
    schedule();
    return () => {
      clearTimeout(timer);
      el.removeEventListener("animationend", done);
    };
  }, []);

  return (
    <span ref={ref} className={`ruby-shine ${className}`} aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/favicon.ico" alt="" width={32} height={32} className="size-full object-contain" />
    </span>
  );
}

/** The real favicon, plain: the tilted ruby that stands in where a story has no photograph. */
export function Favicon({ className = "size-10" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/favicon.ico" alt="" width={32} height={32} className={`${className} object-contain`} aria-hidden />
  );
}

/** Same ruby redrawn as vector, for large sizes where the 32px icon would blur. */
export function RubyLarge({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <polygon points="6,3 18,3 23,9 12,22 1,9" fill="#a8171f" />
      <polygon points="6,3 12,9 1,9" fill="#d3303a" />
      <polygon points="6,3 18,3 12,9" fill="#e5535b" />
      <polygon points="18,3 23,9 12,9" fill="#bf2430" />
      <polygon points="1,9 12,9 12,22" fill="#8a1219" />
      <polygon points="12,9 23,9 12,22" fill="#70101a" />
    </svg>
  );
}
