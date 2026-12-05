# Kavindu Grand: luxury redesign notes

Run: `npm install` (adds `@fontsource/bodoni-moda`), then `npm run dev`.

## What changed
- Type: Bodoni Moda (display) + Manrope (body). Eyebrows are now italic display text, not tracked caps.
- Palette: brand ruby / gold / ivory kept; added champagne gold gradient, garnet (deep wine) and pearl.
- Hero: full-bleed stage photo with a "Check availability" bar (occasion, date, guests). It carries the
  answers into the enquiry form (`/contact?type=&date=&guests=#enquiry`).
- Occasions (home + /events): Weddings & Receptions, Homecomings, Engagements use photographs.
  Birthdays, Anniversaries, Corporate and Private stay, as designed wine panels (gold chamfered keyline,
  lattice, watermark icon, corner flourishes). Nothing removed.
- New: How booking works, hall facilities list, mobile sticky Call / WhatsApp / Check date bar,
  SVG cliparts (`components/ui/Ornament.jsx`), octagon-cut panels (`.chamfer`, `.gold-frame`).
- Rules kept: rectangular photos only (no arches), the site quote, all events on /events.

## Check before launch
- Engagements uses a stand-in photo (k27). Swap `img` in `src/data/siteContent.js` for a real one.
- Home stats (15+ years, 500+ clients, 200+ events, 1000+ memories) are hard-coded in `views/Home.jsx`:
  confirm with the client.
- `public/video/welcome.mp4` was not in the zip; the poster image shows until it is added.
- Not built or previewed here (no network for `npm install`); every edited file passes a JSX syntax check.

## Round 2: package, dining, outdoor, facilities
New sections live in `src/components/sections/`; all copy and data are in `src/data/siteContent.js`
(`fullPackage`, `outdoor`, `dining`, `facilities`, `arrival`).
- **/packages**: `PackageBreakdown` (every poster item, English + Sinhala), `MenuPicker` (pick any 5 desserts + 5 bites,
  sends the choice via WhatsApp or the form), `DiningCatering`. Package point list now matches the poster.
- **Home**: Hall > `Facilities` (+ parking and free photo location cards) > `OutdoorFunctions` > `DiningCatering` > Package.
- **/hall**: `OutdoorFunctions` + `Facilities`. **/events**: `OutdoorFunctions` (jump-bar link). Ticker gets "Outdoor Functions".
- **Gallery**: new "Outdoor" filter (images k54 to k59). The photographer's caption bar was cropped off; the credit
  "Image x Studio" is shown beside the photos (`site.photoCredit`).
- Sinhala uses `@fontsource-variable/noto-sans-sinhala` (run `npm install`).

## Confirm with the venue
- Outdoor guest capacity: not shown (`outdoor.capacity = null`). "850" and "350" came from another site and are NOT used.
- Air-conditioned hall: confirmed by the owner, now shown on Home, Hall, FAQ and SEO.
- Poster items read from a low-resolution image, flagged `check: true`: second-day cake, Sprite/soda, 2 beer cases, wedding cake stand.
- Still missing from the zip: `public/video/welcome.mp4` and gallery images k38 to k40 (404 until added).

## Round 3
- **Hall page** now holds the full outdoor section (up to 100 guests) and every Hall section shares its layout
  (`SectionFrame`, `Shot`, `CapacityStrip` in `src/components/sections/`): hall intro + 600 capacity + captioned mosaic,
  the Inside-the-hall viewer, Outdoor, Facilities, and Suited-to.
- **Home** shows a short `OutdoorTeaser` linking to `/hall#outdoor`. Ticker and Events jump bar link there too.
- **Dining** appears on Home only (removed from /packages). Outdoor capacity set to 100 in `siteContent.js`.

## Round 4 (production pass)
- Buffet section: "The event buffet" (no restaurant or catering claims, no "unlimited", no menu or inclusions links). Home only.
- Packages: Special Wedding Package (weddings, homecomings, large events, 200+ guests) + Custom Packages for smaller events.
  Added Salad, Bread and Soup corners; desserts now "Unlimited 12 Desserts". "Your table" picker removed entirely.
- Packages hero mentions the wedding package only. Home preview links to /packages via "Show More Packages".
- SEO: every title/description names Weralugama or Kuliyapitiya; venue JSON-LD (EventVenue + LocalBusiness, amenities, region),
  Service/Offer JSON-LD on /packages, en_LK Open Graph locale.
- BEFORE LAUNCH: set `SITE_URL` (e.g. https://www.yourdomain.lk) in the host's environment, or canonical URLs, the sitemap and
  Open Graph will use the placeholder `https://www.your-domain.example`. Then submit /sitemap.xml in Google Search Console.
- The old flyer (`public/images/package-flyer.webp`) still says "Unlimited Desserts", shows "2027" and Corona branding, and has no
  corners: replace it with an updated flyer.
