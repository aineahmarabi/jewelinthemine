"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Ruby from "./Ruby";

const categories = [
  { href: "/mining", label: "Mining" },
  { href: "/mentorship", label: "Mentorship" },
  { href: "/faith", label: "Faith" },
  { href: "/travel", label: "Travel" },
  { href: "/reflections", label: "Reflections" },
  { href: "/relationship", label: "Relationship" },
];
const pages = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
const links = [...categories, ...pages];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const closeRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);

  // close when the page changes
  useEffect(() => setOpen(false), [pathname]);

  // lock scroll, close on Esc, move focus in and back out
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    const opener = openRef.current;
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, [open]);

  const active = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3 text-ink">
            <Ruby className="size-7" />
            <span className="block">
              <span className="block font-serif text-xl leading-none tracking-tight sm:text-2xl">Jewel in the Mines</span>
              <span className="mt-1 block text-[0.62rem] italic leading-none tracking-wide text-muted sm:text-xs">
                Stories of discovery, faith, and adventure.
              </span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-7 text-sm">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active(l.href) ? "page" : undefined}
                    className={`transition-colors hover:text-accent ${active(l.href) ? "text-accent" : "text-muted"}`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <button
            ref={openRef}
            type="button"
            className="-mr-2 grid size-11 place-items-center text-ink lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span className="flex w-6 flex-col items-end gap-[6px]" aria-hidden>
              <span className="h-0.5 w-6 bg-current" />
              <span className="h-0.5 w-4 bg-current" />
              <span className="h-0.5 w-5 bg-current" />
            </span>
          </button>
        </div>
      </header>

      {/* backdrop */}
      <div
        onClick={() => setOpen(false)}
        aria-hidden
        className={`fixed inset-0 z-[60] bg-black/50 transition-opacity duration-500 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* drawer */}
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-y-0 right-0 z-[70] flex w-[min(22rem,88vw)] flex-col bg-paper shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <span className="flex items-center gap-2 font-serif text-lg text-ink">
            <Ruby className="size-5" />
            Menu
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="-mr-2 grid size-11 place-items-center text-ink transition-transform duration-300 hover:rotate-90"
          >
            <svg className="size-6" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          <p className="text-[0.65rem] uppercase tracking-[0.25em] text-muted">Categories</p>
          <ul className="mt-2">
            {categories.map((l, i) => (
              <li
                key={l.href}
                className={`transition-all duration-500 ease-out ${open ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"}`}
                style={{ transitionDelay: open ? `${120 + i * 50}ms` : "0ms" }}
              >
                <Link
                  href={l.href}
                  aria-current={active(l.href) ? "page" : undefined}
                  className={`flex items-baseline justify-between border-b border-line/60 py-3 font-serif text-2xl hover:text-accent ${
                    active(l.href) ? "text-accent" : "text-ink"
                  }`}
                >
                  {l.label}
                  <span className="font-sans text-xs tabular-nums text-muted">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ul>

          <ul className="mt-6 flex gap-3">
            {pages.map((l, i) => (
              <li
                key={l.href}
                className={`transition-all duration-500 ease-out ${open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
                style={{ transitionDelay: open ? `${480 + i * 60}ms` : "0ms" }}
              >
                <Link
                  href={l.href}
                  aria-current={active(l.href) ? "page" : undefined}
                  className="inline-block rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <p className="border-t border-line px-5 py-4 text-sm italic text-muted">
          Stories of discovery, faith, and adventure.
        </p>
      </nav>
    </>
  );
}
