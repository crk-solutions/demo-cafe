import Image from "next/image";
import { site } from "@/lib/site";
import SectionHeading from "./SectionHeading";

/** Instagram-style grid: profile strip, square tiles, caption on hover. */
export default function Gallery() {
  const handle = site.instagramHandle;
  const igUrl = site.social.instagram;
  return (
    <section id="gallery" className="px-5 py-24 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Gallery" title="Fresh from our feed" intro="A peek at what's brewing, baking and blooming this week." />

        {handle && (
          <div className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-ink/10 bg-white/60 px-4 py-3 sm:px-5">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-fuchsia-600 p-[2px]">
                <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-bg bg-primary font-display text-lg font-semibold text-primary-text">
                  {site.name.charAt(0)}
                </span>
              </span>
              <div>
                <p className="font-bold leading-tight">@{handle}</p>
                <p className="text-sm text-ink/55">{site.locality}</p>
              </div>
            </div>
            {igUrl && (
              <a href={igUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-text transition hover:brightness-110">
                Follow
              </a>
            )}
          </div>
        )}

        <ul className="grid grid-cols-3 gap-1 overflow-hidden rounded-2xl sm:gap-2">
          {site.gallery.map((img) => (
            <li key={img.src} className="group relative aspect-square overflow-hidden bg-surface">
              <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 330px, 33vw" className="object-cover transition duration-500 group-hover:scale-105" />
              {img.caption && (
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/65 via-black/10 to-transparent p-3 opacity-0 transition duration-300 group-hover:opacity-100 sm:p-4">
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-white sm:text-sm">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="shrink-0" aria-hidden>
                      <path d="M12 21l-1.4-1.3C5.4 15 2 11.9 2 8.1 2 5 4.4 2.6 7.5 2.6c1.7 0 3.4.8 4.5 2.1 1.1-1.3 2.8-2.1 4.5-2.1C19.6 2.6 22 5 22 8.1c0 3.8-3.4 6.9-8.6 11.6L12 21z" />
                    </svg>
                    {img.caption}
                  </p>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
