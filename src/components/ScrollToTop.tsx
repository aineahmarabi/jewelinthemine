"use client";
import { useEffect, useState } from "react";

/** A round button that appears after the reader has scrolled a screen or so. */
export default function ScrollToTop() {
  const [show, setShow] = useState(false);
  const [lift, setLift] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const left = document.documentElement.scrollHeight - window.scrollY - window.innerHeight;
      setShow(window.scrollY > 700);
      setLift(left < 140); // at the footer: rise above its last line
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        })
      }
      className={`fixed right-4 z-40 grid size-11 place-items-center rounded-full bg-accent text-white shadow-lg transition duration-300 hover:scale-105 hover:opacity-90 active:scale-95 sm:bottom-6 sm:right-6 ${
        lift ? "bottom-20" : "bottom-4"
      } ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <svg className="size-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden>
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
