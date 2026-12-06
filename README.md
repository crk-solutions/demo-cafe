# Demo: Brew & Bloom Café (fictional café)

Sales demo built from `crk-starter`. Everything (name, reviews, phone, address, Instagram handle) is fictional.
Set in Bukhari Commercial, DHA Phase 6, Karachi. Soft brown/cream theme (Fraunces + Manrope fonts).
Run with `npm run dev` and open http://localhost:3002 (port 3002 so it can run next to the starter and the restaurant demo).

Extra features added on top of the starter (all optional fields in `site.config.ts`):
- "Order on WhatsApp" button on **every menu item**, with the item and price pre-filled (`orderLink()` in `src/lib/site.ts`)
- `featured`: "Bestsellers" photo cards, built from menu items with `image` + `featured: true`
- `workspace`: study/work-friendly section (Wi-Fi, UPS backup, plug points, Study Pass price, reserve-a-table WhatsApp button)
- Instagram-style gallery (`instagramHandle`, `caption` on each photo)
- `hero.kicker`, `hero.stats`, `hero.insetImage`, `hero.insetCard`, `reviewsNote`, `demoNotice`
- Fake reviews are marked "(sample)" and are not added to Google structured data.

Production build next to a running dev server: `$env:BUILD_DIR=".next-build"; npm run build`

---

# CRK Starter: client website template

One-page website for restaurants, cafés and salons, built with Next.js 15, TypeScript and Tailwind CSS.
**All client content lives in one file: `site.config.ts`.**

Includes: Navbar, Hero, About, Menu/Services (categories + PKR prices), Gallery, Reviews,
Opening hours + Google Map, Contact form (saves to Supabase), Footer, floating WhatsApp button,
click-to-call button on mobile, SEO metadata, auto-generated share image and favicon, sitemap and Google business data.

---

## Make a new client site (about 30 minutes)

1. **Copy the template**
   ```powershell
   robocopy "04-templates\crk-starter" "03-clients\<client-name>\website" /E /XD node_modules .next .git /XF .env.local
   cd "03-clients\<client-name>\website"
   npm install
   ```

2. **Edit `site.config.ts`** (the only file you need to change)
   - `type`: `"restaurant"`, `"cafe"` or `"salon"` (salons show "Services" instead of "Menu")
   - Name, tagline, area, colours, hero text and image
   - Menu/services: categories with items and prices in PKR (just the number, e.g. `850`)
   - Opening hours, address, `mapQuery` (what Google Maps should search for)
   - Phone, WhatsApp (format `923001234567`), email, social links
   - Gallery images and reviews (use the client's real Google reviews, with permission)
   - `url`: the final website address (used for SEO and share previews)

3. **Pick the package** with `sections` in the config:
   | Package | Sections on |
   |---|---|
   | Landing page (Rs 15,000) | menu, hours, contact (about/gallery/reviews off) |
   | Business website (Rs 25,000–35,000) | everything on |

4. **Replace placeholder photos** with the client's own photos. Put them in `public/images/` and use paths like `/images/front.jpg`, or keep Unsplash URLs for a demo.
   Optional: add `src/app/icon.png` (and delete `icon.tsx`) to use the client's real logo as favicon.

5. **Run it locally**
   ```powershell
   npm run dev
   ```
   Open http://localhost:3000. Check it on mobile size too.

## Contact form (Supabase)

1. Create a free project at https://supabase.com (one per client).
2. In **SQL Editor**, paste and run `supabase/contact_messages.sql`. This creates the `contact_messages` table. Visitors can send messages but nobody can read them through the website.
3. Copy `.env.example` to `.env.local` and fill in the values from **Project Settings → API**:
   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   ```
   `.env.local` is ignored by git, so keys never get committed. Never use the `service_role` key here.
4. Messages appear in **Table Editor → contact_messages**.

Without keys, the form still shows and asks visitors to use WhatsApp instead, which is fine for demos.

## Deploy to Vercel

1. Push the client folder to a new GitHub repo.
2. Import it on https://vercel.com → add the two Supabase variables under **Environment Variables** → Deploy.
3. Send the client the preview link. After the final payment, connect their domain in Vercel → Settings → Domains and update `url` in `site.config.ts`.

## Checks before handover

```powershell
npm run build
npm run lint
```
Both should finish without errors. Then test the form, WhatsApp button and call button on a real phone.

## File map

```
site.config.ts             <- all client content (edit this)
src/components/            <- one file per section
src/app/page.tsx           <- section order + Google business data
src/app/actions.ts         <- contact form saving logic
src/app/opengraph-image.tsx, icon.tsx, apple-icon.tsx  <- generated images
supabase/contact_messages.sql
```
