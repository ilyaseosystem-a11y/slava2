# TERMOCOOL — Technical Service · Website

Premium static website for TERMOCOOL LLC (South Florida appliance & yacht appliance repair).
No runtime dependencies. Node ≥ 18 is only needed to *build* the site.

## Run locally
```bash
cd termocool
npm run build      # generates ./dist  (home + 9 service landing pages, sitemap.xml, robots.txt)
npm run serve      # http://localhost:4173   (or: npm start = build + serve)
```
Deploy the contents of `dist/` to any static host (Netlify, Vercel, Cloudflare Pages, S3, shared hosting).

## Before launch — required configuration
| What | Where | Notes |
|---|---|---|
| **Real domain** | `site.config.json → siteUrl` (or `SITE_URL=https://… npm run build`) | Used for canonical URLs, Open Graph, JSON-LD, sitemap. Currently a placeholder — the build prints a warning. |
| **Form destination** | `src/js/site-config.js → form.endpoint` | Until set, the form validates, then tells the visitor to call — it never pretends a request was sent. Works with Formspree, Web3Forms, Zapier/Make webhooks or your own API (`format: 'json'` or `'form'`, `extraFields` for access keys). |
| **Tracking** | `src/js/site-config.js → tracking` | `gtmId` (recommended) or `ga4Id` + `googleAdsId` + `adsConversionLabels`. Nothing loads while empty. |
| **Reviews** | `src/data/reviews.json` | Empty = the section links to the Google Business Profile. Paste *real* reviews as `[{ "author":"…", "text":"…", "rating":5, "date":"…" }]` and they render automatically. |
| **ZIP codes / cities** | `src/data/content.mjs → areas` | Cities shown are examples inside the three counties. Add the supplied ZIP list when available. |

### Tracking events pushed to `dataLayer`
`phone_click` · `request_service_click` · `request_yacht_service_click` · `google_profile_click` · `form_submit_success` · `form_submit_error` · `form_not_connected`.
In GTM, create triggers on these custom events; mark `phone_click` and `form_submit_success` as Google Ads conversions.

## Photography
Real company photos (10) live in `src/img/photos/` (`tc-0 … tc-9`, 480/800/960 px WebP). Originals are in `src_assets/`.
Where no photograph exists (dishwasher, oven, dryer, wine cooler, coffee machine, microwave, yacht) the site uses blueprint-style
illustrations (`src/sections/art.mjs`). To replace any with a real photo: add the image as `tc-10-*.webp` (same three sizes) and give the item a
`photo: 10` field in `src/data/content.mjs` (problems / services) — the illustration is dropped automatically. Yacht section: swap the `.yacht__art` markup in `components.mjs → yachtSec`.

## Adding a service landing page
Add an entry to `src/data/landings.mjs` (slug, title, meta description, H1, symptoms, brands, 2 FAQs) → `npm run build`. The page, sitemap entry,
JSON-LD (Service + FAQPage) and "More services" links are generated. Included: refrigerator, Sub-Zero, Wolf, Thermador, Miele, dishwasher, oven, wine cooler, yacht.

## Structure
```
build.mjs / serve.mjs     generator + preview server (no dependencies)
site.config.json          domain, phone, Google profile
src/data/                 brands, problems, services, FAQ, areas, landings, reviews
src/sections/             components (HTML), icons, blueprint art
src/css/styles.css        design system   ·   src/js/main.js  behaviour
src/js/site-config.js     tracking + form config (edit this)
src/img/                  logos (light/blue variants), favicons, OG image, photos
```

## Notes
- Fonts: Inter Tight, Inter, Instrument Serif via Google Fonts (`display=swap`, preconnect). Self-host them if you want zero third-party requests.
- Accessibility: skip link, keyboard tabs/slider/lightbox, `prefers-reduced-motion` disables auto-rotation, marquee, preloader and reveal animations.
- Structured data: LocalBusiness (no rating/hours/street address — none were supplied), Service, FAQPage.
- No warranty terms, prices, certifications or review figures are stated anywhere.
