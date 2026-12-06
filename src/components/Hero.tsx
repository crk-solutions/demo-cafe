import Image from "next/image";
import { formatPKR, labels, site, whatsappLink } from "@/lib/site";

export default function Hero() {
  const { hero } = site;
  return (
    <section id="top" className="latte-glow relative overflow-hidden px-5 pb-16 pt-28 sm:px-6 md:pb-24 md:pt-36">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1.05fr_1fr] md:gap-14">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/60 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.22em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            {hero.kicker ?? site.locality}
          </p>
          <h1 className="font-display text-[2.7rem] font-medium leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-[4.6rem]">
            {hero.heading}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">{hero.subheading}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            {site.sections.menu && (
              <a
                href="#menu"
                className="rounded-full bg-primary px-8 py-4 text-center font-semibold text-primary-text shadow-[0_14px_30px_-12px] shadow-primary/60 transition hover:brightness-110"
              >
                {hero.primaryButton || labels.menuCta}
              </a>
            )}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-ink/20 bg-white/50 px-8 py-4 text-center font-semibold transition hover:border-primary hover:bg-white"
            >
              {hero.secondaryButton || labels.order}
            </a>
          </div>

          {hero.stats && hero.stats.length > 0 && (
            <dl className="mt-12 mr-14 grid max-w-xl grid-cols-3 divide-x sm:mr-0 divide-ink/10 border-t border-ink/10 pt-6">
              {hero.stats.map((s) => (
                <div key={s.label} className="px-3 first:pl-0 sm:px-5">
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block whitespace-nowrap font-display text-base font-semibold text-primary sm:text-2xl">{s.value}</span>
                    <span className="mt-1 block text-xs leading-snug text-ink/55 sm:text-sm">{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <div className="relative mx-auto w-full max-w-md md:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[12rem] rounded-b-[2rem] shadow-2xl shadow-primary/25">
            <Image src={hero.image} alt={`Inside ${site.name}, ${site.locality}`} fill priority sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent" />
          </div>

          {hero.insetImage && (
            <div className="absolute -left-4 bottom-20 hidden aspect-square w-36 overflow-hidden rounded-full border-[6px] border-bg shadow-xl sm:block lg:-left-10 lg:w-44">
              <Image src={hero.insetImage} alt="" fill sizes="176px" className="object-cover" />
            </div>
          )}

          {hero.insetCard && (
            <div className="absolute -bottom-6 right-3 flex items-center gap-4 rounded-2xl border border-ink/5 bg-bg/95 px-5 py-4 shadow-xl backdrop-blur sm:right-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent/20 text-xl" aria-hidden>
                🌸
              </span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">{hero.insetCard.label}</p>
                <p className="font-display text-lg font-semibold leading-tight">{hero.insetCard.title}</p>
                {hero.insetCard.price && <p className="text-sm text-ink/60">{formatPKR(hero.insetCard.price)}</p>}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
