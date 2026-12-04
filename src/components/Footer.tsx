import Link from "next/link";
import Ruby from "./Ruby";

export const social = [
  {
    label: "X (Twitter)",
    href: "https://x.com/ImeldaNasubo",
    d: "M22.46 6c-.77.35-1.6.58-2.47.69a4.3 4.3 0 0 0 1.88-2.37 8.59 8.59 0 0 1-2.72 1.04A4.28 4.28 0 0 0 16.11 4c-2.37 0-4.29 1.92-4.29 4.29 0 .34.04.67.11.99C7.69 9.13 4.07 7.38 1.64 4.7c-.37.64-.58 1.39-.58 2.19 0 1.51.77 2.85 1.94 3.63-.72-.02-1.39-.22-1.98-.54v.05c0 2.11 1.5 3.87 3.5 4.27-.37.1-.76.16-1.16.16-.28 0-.55-.03-.82-.08.55 1.72 2.16 2.97 4.07 3a8.6 8.6 0 0 1-5.32 1.84c-.35 0-.7-.02-1.04-.06A12.13 12.13 0 0 0 8.29 21c7.55 0 11.68-6.26 11.68-11.68 0-.18-.01-.36-.02-.54A8.36 8.36 0 0 0 24 4.59a8.19 8.19 0 0 1-2.36.65 4.28 4.28 0 0 0 1.88-2.37z",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/nasubo-imelda",
    d: "M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-9h3v9zm-1.5-10.28c-.97 0-1.75-.79-1.75-1.75s.78-1.75 1.75-1.75 1.75.79 1.75 1.75-.78 1.75-1.75 1.75zm13.5 10.28h-3v-4.5c0-1.08-.02-2.47-1.5-2.47-1.5 0-1.73 1.17-1.73 2.39v4.58h-3v-9h2.89v1.23h.04c.4-.76 1.37-1.56 2.82-1.56 3.01 0 3.57 1.98 3.57 4.56v4.77z",
  },
  {
    label: "Medium",
    href: "https://medium.com/@JewelInTheMines",
    d: "M2.01 6.13c.02-.2-.06-.4-.22-.53L.27 3.67V3.41h6.16l4.76 10.45 4.19-10.45h5.89v.26l-1.67 1.6c-.14.11-.21.29-.18.47v12.97c-.03.18.04.36.18.47l1.63 1.6v.26h-8.36v-.26l1.69-1.64c.17-.17.17-.22.17-.47V7.91l-4.76 12.01h-.64L3.1 7.91v8.63c-.05.36.07.73.33.99l2.19 2.66v.26H.23v-.26l2.19-2.66c.25-.26.36-.63.31-.99V6.13z",
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#2a2119] text-[#f3e9d6]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="flex items-center gap-3 font-serif text-2xl text-[#f3e9d6]">
            <Ruby className="size-5" />
            Jewel in the Mines
          </p>
          <p className="mt-2 text-[#f3e9d6]/70">Stories of discovery, faith, and adventure.</p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#f3e9d6]/70">
            <li>
              <Link href="/about" className="hover:text-white">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex gap-3">
          {social.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="grid size-11 place-items-center rounded-full border border-white/15 text-[#f3e9d6] transition-colors hover:border-accent hover:text-white"
            >
              <svg className="size-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path d={s.d} />
              </svg>
            </a>
          ))}
        </div>
      </div>

      <div className="border-t border-white/15 py-6 px-4 text-center text-sm text-[#f3e9d6]/70">
        <p>&copy; {new Date().getFullYear()} Jewel in the Mines. All rights reserved.</p>
        <p className="mt-2">
          <a
            href="https://marabimadeit.co.ke"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#f4a6ab] hover:opacity-80"
          >
            <span className="underline underline-offset-4">Marabi Made It</span> <span aria-hidden>&#8599;</span>
          </a>
        </p>
      </div>
    </footer>
  );
}
