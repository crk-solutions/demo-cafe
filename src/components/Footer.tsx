import { navLinks, phoneLink, site } from "@/lib/site";

const socialLabels: Record<string, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  tiktok: "TikTok",
  googleReviews: "Google",
};

export default function Footer() {
  const socials = Object.entries(site.social).filter(([, url]) => !!url);
  return (
    <footer className="bg-ink px-4 pb-28 pt-14 text-white/80 sm:px-6 md:pb-14">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-semibold text-white">{site.name}</p>
          <p className="mt-2 text-sm">{site.tagline}</p>
          {socials.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-3 text-sm">
              {socials.map(([key, url]) => (
                <li key={key}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/25 px-3 py-1.5 hover:bg-white hover:text-ink">
                    {socialLabels[key] ?? key}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <nav aria-label="Footer">
          <p className="font-semibold text-white">Explore</p>
          <ul className="mt-3 space-y-2 text-sm">
            {navLinks().map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <address className="text-sm not-italic">
          <p className="font-semibold text-white">Find us</p>
          <p className="mt-3">{site.contact.address}</p>
          <p className="mt-2">
            <a href={phoneLink()} className="hover:text-white">
              {site.contact.phone}
            </a>
          </p>
          {site.contact.email && (
            <p className="mt-2">
              <a href={`mailto:${site.contact.email}`} className="hover:text-white">
                {site.contact.email}
              </a>
            </p>
          )}
        </address>
      </div>
      {site.demoNotice && (
        <p className="mx-auto mt-10 max-w-6xl rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-xs text-accent">{site.demoNotice}</p>
      )}
      <div className="mx-auto mt-6 flex max-w-6xl flex-col gap-2 border-t border-white/15 pt-6 text-xs sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        {site.credit && (
          <p>
            <a href="https://wa.me/923392766707" target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">
              Website by CRK Solutions — 0339 2766707
            </a>
          </p>
        )}
      </div>
    </footer>
  );
}
