import { phoneLink, site } from "@/lib/site";
import SectionHeading from "./SectionHeading";

/** Opening hours + address + Google Map embed (no API key needed). */
export default function Hours() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.contact.mapQuery)}&output=embed`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.contact.mapQuery)}`;

  return (
    <section id="visit" className="px-5 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Visit us" title="Come say hello" />
        <div className="grid gap-8 md:grid-cols-5">
          <div className="rounded-[1.75rem] bg-surface p-6 sm:p-8 md:col-span-2">
            <h3 className="font-display text-xl font-bold">Opening hours</h3>
            <dl className="mt-4 divide-y divide-ink/10 text-sm">
              {site.hours.map((h) => (
                <div key={h.day} className="flex justify-between gap-4 py-2.5">
                  <dt className="font-medium">{h.day}</dt>
                  <dd className={`text-right ${h.hours.toLowerCase() === "closed" ? "text-red-700" : "text-ink/75"}`}>{h.hours}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-8 font-display text-xl font-bold">Address</h3>
            <p className="mt-2 text-ink/80">{site.contact.address}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={directions} target="_blank" rel="noopener noreferrer" className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-text hover:opacity-90">
                Get directions
              </a>
              <a href={phoneLink()} className="rounded-full border border-ink/20 px-5 py-2.5 text-sm font-semibold hover:bg-white">
                Call {site.contact.phone}
              </a>
            </div>
          </div>
          <div className="min-h-80 overflow-hidden rounded-[1.75rem] shadow-sm md:col-span-3">
            <iframe
              title={`Map showing ${site.name}`}
              src={mapSrc}
              className="h-full min-h-80 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
