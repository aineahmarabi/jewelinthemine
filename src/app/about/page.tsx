import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "About",
  description: "Imelda Nasubo is a mining engineer in Nairobi writing about discovery, faith and adventure.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-16">
      <header className="grid items-center gap-8 md:grid-cols-[12rem_1fr] md:gap-12">
        <div className="relative mx-auto size-40 overflow-hidden rounded-full border-4 border-accent bg-line md:size-48">
          <Image src="/Ime.webp" alt="Imelda Nasubo" fill sizes="192px" className="object-cover" priority />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-accent">Mining engineer &middot; Nairobi</p>
          <h1 className="mt-3 text-4xl font-normal leading-[1.1] sm:text-6xl">Imelda Nasubo</h1>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">
            Every stone, like every person, has a unique story to tell.
          </p>
        </div>
      </header>

      <div className="mt-12 grid gap-10 md:grid-cols-[1fr_16rem] md:gap-14">
        <div className="max-w-[42rem] space-y-5 text-lg leading-relaxed text-ink/85">
          <p>
            I had always dreamt of working in an industry that let me dig deep, literally and figuratively. As a mining
            engineer, I get to explore the earth&rsquo;s treasures, solve real-world challenges, and make a difference in
            communities. My journey has been filled with adventure, learning, and a passion for discovery.
          </p>
          <p>
            When I am not at a mining site or working on new projects, you will find me lost in a good novel, sipping
            coffee, or marveling at the beauty of gemstones, especially citrine, my birthstone. I believe every stone,
            like every person, has a unique story to tell.
          </p>
          <p>
            <span className="font-semibold text-accent">Jewel in the Mines</span> is my space to share stories, insights,
            and inspiration from my life as an engineer, adventurer, and believer. Whether you&rsquo;re curious about
            mining, love gemstones, or just want to enjoy a good story, I hope you&rsquo;ll find something here that
            resonates with you.
          </p>
          <p>
            Thank you for stopping by! If you would like to connect, feel free to{" "}
            <Link href="/contact" className="text-accent underline underline-offset-4 hover:opacity-80">
              reach out
            </Link>{" "}
            or{" "}
            <Link href="/" className="text-accent underline underline-offset-4 hover:opacity-80">
              start reading
            </Link>
            .
          </p>
        </div>

        <aside className="self-start rounded-xl border border-line bg-white/60 p-5">
          <dl className="space-y-4 text-sm">
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-muted">Works in</dt>
              <dd className="mt-1 font-serif text-lg">Mining</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-muted">Based in</dt>
              <dd className="mt-1 font-serif text-lg">Nairobi, Kenya</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-muted">Birthstone</dt>
              <dd className="mt-1 font-serif text-lg">Citrine</dd>
            </div>
          </dl>
        </aside>
      </div>

      <div className="relative mt-14 aspect-[16/9] overflow-hidden rounded-xl bg-line/40">
        <Image
          src="/imelda-pit.webp"
          alt="Imelda laughing on site at the pit, hands up, with a CAT excavator behind her"
          fill
          sizes="(min-width: 1024px) 64rem, 100vw"
          className="object-cover object-[50%_35%]"
        />
      </div>
    </main>
  );
}
