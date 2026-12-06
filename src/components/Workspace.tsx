import Image from "next/image";
import { formatPKR, site, whatsappLink } from "@/lib/site";
import WhatsAppIcon from "./WhatsAppIcon";

const icons = [
  // wifi
  <path key="w" d="M2 8.5a15 15 0 0120 0M5 12a10 10 0 0114 0M8.5 15.5a5 5 0 017 0M12 19h.01" />,
  // battery / backup
  <path key="b" d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />,
  // plug
  <path key="p" d="M9 2v6M15 2v6M6 8h12v3a6 6 0 01-12 0V8zM12 17v5" />,
  // quiet
  <path key="q" d="M11 5L6 9H2v6h4l5 4V5zM22 9l-6 6M16 9l6 6" />,
];

export default function Workspace() {
  const ws = site.workspace;
  if (!ws) return null;
  return (
    <section id="work" className="relative overflow-hidden bg-primary px-5 py-24 text-primary-text sm:px-6">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{ backgroundImage: "radial-gradient(40rem 24rem at 100% 0%, rgba(200,149,109,0.35), transparent 70%)" }}
        aria-hidden
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2 md:gap-16">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-accent">Study & work friendly</p>
          <h2 className="font-display text-[2rem] font-medium leading-[1.1] tracking-tight sm:text-5xl">{ws.heading}</h2>
          <p className="mt-5 text-lg leading-relaxed text-primary-text/75">{ws.intro}</p>

          <dl className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
            {ws.perks.map((perk, i) => (
              <div key={perk.title} className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 sm:p-5">
                <dt className="flex items-center gap-2.5 font-semibold">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-accent" aria-hidden>
                    {icons[i % icons.length]}
                  </svg>
                  {perk.title}
                </dt>
                <dd className="mt-1.5 text-sm leading-snug text-primary-text/65">{perk.text}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={whatsappLink(ws.ctaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-bg px-7 py-3.5 font-semibold text-primary transition hover:bg-white"
            >
              <WhatsAppIcon size={18} />
              {ws.cta}
            </a>
            {ws.note && <p className="text-sm text-primary-text/60">{ws.note}</p>}
          </div>
        </div>

        <div className="relative pb-10 sm:pb-0">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl shadow-black/30 sm:w-[82%]">
            <Image src={ws.image} alt={`Laptop and coffee on a table at ${site.name}`} fill sizes="(min-width: 768px) 40vw, 90vw" className="object-cover" />
          </div>
          {ws.secondImage && (
            <div className="absolute -bottom-2 right-0 hidden aspect-[4/3] w-[55%] overflow-hidden rounded-[1.5rem] border-[6px] border-primary shadow-2xl sm:block">
              <Image src={ws.secondImage} alt="Friends studying together in the café" fill sizes="25vw" className="object-cover" />
            </div>
          )}
          {ws.pass && (
            <div className="absolute bottom-0 left-4 right-4 rounded-2xl bg-bg p-5 text-ink shadow-2xl sm:bottom-auto sm:left-auto sm:right-0 sm:top-8 sm:w-60">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">{ws.pass.name}</p>
              <p className="mt-1 font-display text-3xl font-semibold">{formatPKR(ws.pass.price)}</p>
              <p className="mt-1.5 text-sm leading-snug text-ink/60">{ws.pass.includes}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
