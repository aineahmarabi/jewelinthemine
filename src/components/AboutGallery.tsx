import Image from "next/image";

// DOM order = mobile order: wide, the two verticals side by side, wide. Desktop placement is explicit.
const PHOTOS = [
  {
    src: "/imelda-pit.webp",
    alt: "Imelda laughing at the pit, hands up, a CAT excavator behind her",
    // mobile: full-width wide; desktop: top of the middle column
    cls: "col-span-2 aspect-[16/9] md:col-span-1 md:col-start-2 md:row-start-1 md:aspect-auto",
    pos: "object-[50%_35%]",
    priority: true,
  },
  {
    src: "/imelda-mug.webp",
    alt: "Imelda in profile, laughing, holding a mug of rock samples",
    cls: "aspect-[9/16] md:col-start-1 md:row-span-2 md:row-start-1 md:aspect-auto",
    pos: "object-[40%_30%]",
  },
  {
    src: "/imelda-truck.webp",
    alt: "Imelda on site with a CAT dump truck tipping behind her",
    cls: "aspect-[9/16] md:col-start-3 md:row-span-2 md:row-start-1 md:aspect-auto",
    pos: "object-[50%_50%]",
  },
  {
    src: "/imelda-dozer.webp",
    alt: "Imelda beside a mud-caked CAT dozer, leaning on a levelling staff",
    cls: "col-span-2 aspect-[4/3] md:col-span-1 md:col-start-2 md:row-start-2 md:aspect-auto",
    pos: "object-[50%_45%]",
  },
];

/** All four photos at once, each in a tile shaped for its orientation. */
export default function AboutGallery() {
  return (
    <section aria-label="Photos of Imelda on site" className="mt-14">
      <div className="grid grid-cols-2 gap-3 md:aspect-[25/12] md:grid-cols-[1fr_1.7fr_1fr] md:grid-rows-2 md:gap-4">
        {PHOTOS.map((p) => (
          <div key={p.src} className={`group relative overflow-hidden rounded-xl bg-line/40 ${p.cls}`}>
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes="(min-width: 1024px) 40rem, (min-width: 768px) 60vw, 100vw"
              className={`object-cover transition-transform duration-700 group-hover:scale-105 ${p.pos}`}
              priority={p.priority}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
