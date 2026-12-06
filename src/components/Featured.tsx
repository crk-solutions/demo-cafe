import Image from "next/image";
import { formatPKR, labels, orderLink, site } from "@/lib/site";
import SectionHeading from "./SectionHeading";
import WhatsAppIcon from "./WhatsAppIcon";

/** "Bestsellers": menu items with a photo and featured: true. */
export default function Featured() {
  const items = site.menu.categories.flatMap((c) => c.items.filter((i) => i.featured && i.image).map((i) => ({ ...i, category: c.name })));
  if (!site.featured || items.length === 0) return null;

  return (
    <section id="bestsellers" className="px-5 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Loved in DHA" title={site.featured.heading} intro={site.featured.intro} />
        <ul className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.name} className="group w-[78%] shrink-0 snap-start overflow-hidden rounded-[1.75rem] border border-ink/8 bg-white shadow-[0_20px_40px_-28px_rgba(46,32,25,0.45)] sm:w-auto">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={item.image!} alt={item.name} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 80vw" className="object-cover transition duration-700 group-hover:scale-105" />
                {item.tag && (
                  <span className="absolute left-4 top-4 rounded-full bg-bg/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary backdrop-blur">
                    {item.tag}
                  </span>
                )}
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/45">{item.category}</p>
                <div className="mt-1 flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold leading-snug">{item.name}</h3>
                  <span className="whitespace-nowrap font-semibold text-primary">{formatPKR(item.price)}</span>
                </div>
                {item.description && <p className="mt-1.5 text-sm leading-relaxed text-ink/60">{item.description}</p>}
                <a
                  href={orderLink(item)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Order ${item.name} on WhatsApp`}
                  className="mt-5 flex items-center justify-center gap-2 rounded-full bg-primary py-3 text-sm font-semibold text-primary-text transition hover:brightness-110"
                >
                  <WhatsAppIcon />
                  {labels.order}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
