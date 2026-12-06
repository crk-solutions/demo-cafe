"use client";

import { useState } from "react";
import { formatPKR, labels, orderLink, site, whatsappLink } from "@/lib/site";
import SectionHeading from "./SectionHeading";
import WhatsAppIcon from "./WhatsAppIcon";

/** Menu with category tabs. Every item has its own "Order on WhatsApp" button. */
export default function Menu() {
  const { menu } = site;
  const [active, setActive] = useState(0);
  const category = menu.categories[active];

  return (
    <section id="menu" className="bg-surface px-5 py-24 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow={labels.menu} title={menu.heading} intro={menu.intro} />

        <div
          role="tablist"
          aria-label={`${labels.menu} categories`}
          className="no-scrollbar -mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
        >
          {menu.categories.map((c, i) => (
            <button
              key={c.name}
              role="tab"
              id={`tab-${i}`}
              aria-selected={i === active}
              aria-controls="menu-panel"
              onClick={() => setActive(i)}
              className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                i === active
                  ? "border-primary bg-primary text-primary-text shadow-lg shadow-primary/25"
                  : "border-ink/15 bg-bg/60 text-ink/75 hover:border-primary/50 hover:text-ink"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div id="menu-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="rounded-[2rem] bg-bg p-4 shadow-[0_30px_60px_-40px_rgba(46,32,25,0.5)] sm:p-8">
          <h3 className="mb-2 px-2 font-display text-2xl font-semibold text-primary sm:text-3xl">{category.name}</h3>
          <ul className="grid gap-x-8 md:grid-cols-2">
            {category.items.map((item) => (
              <li key={item.name} className="flex items-start gap-4 border-b border-ink/8 px-2 py-5">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <h4 className="text-base font-bold sm:text-lg">{item.name}</h4>
                    {item.tag && (
                      <span className="rounded-full bg-accent/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">{item.tag}</span>
                    )}
                  </div>
                  {item.description && <p className="mt-1 text-sm leading-relaxed text-ink/55">{item.description}</p>}
                  <p className="mt-1.5 font-semibold text-primary">
                    {item.priceNote && <span className="mr-1 text-xs font-normal text-ink/50">{item.priceNote}</span>}
                    {formatPKR(item.price)}
                  </p>
                </div>
                <a
                  href={orderLink(item)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Order ${item.name} on WhatsApp`}
                  className="mt-1 flex shrink-0 items-center gap-1.5 rounded-full border border-primary/25 px-3.5 py-2 text-xs font-bold text-primary transition hover:border-primary hover:bg-primary hover:text-primary-text"
                >
                  <WhatsAppIcon size={14} />
                  Order
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col items-center gap-4 text-center">
          {menu.footnote && <p className="text-sm text-ink/55">{menu.footnote}</p>}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 font-semibold text-primary-text transition hover:brightness-110"
          >
            <WhatsAppIcon size={18} />
            {labels.order}
          </a>
        </div>
      </div>
    </section>
  );
}
