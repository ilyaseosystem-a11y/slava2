// Dependency-free static site generator: node build.mjs  ->  dist/
import fs from 'node:fs';
import path from 'node:path';
import { cfg, esc, strip, tel, photo } from './src/sections/ctx.mjs';
import { icon } from './src/sections/icons.mjs';
import { plate } from './src/sections/art.mjs';
import * as C from './src/sections/components.mjs';
import { faqs, steps, areas } from './src/data/content.mjs';
import { landings } from './src/data/landings.mjs';

const root = path.dirname(new URL(import.meta.url).pathname);
const dist = path.join(root, 'dist');
const site = (process.env.SITE_URL || cfg.siteUrl).replace(/\/$/, '');
if (site.includes('example.com')) console.warn('\n⚠  siteUrl is still the placeholder (site.config.json). Set your real domain before launch — canonical URLs, Open Graph and sitemap depend on it.\n');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

const fonts = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700&family=Inter:wght@400;500;600&family=Instrument+Serif:ital@1&display=swap';
const areaServed = areas.map((a) => ({ '@type': 'AdministrativeArea', name: a.county.replace(' County', ' County, Florida') }));
const business = {
  '@context': 'https://schema.org', '@type': 'LocalBusiness', '@id': `${site}/#business`, name: 'TERMOCOOL LLC', alternateName: 'TERMOCOOL — Technical Service',
  description: 'Appliance repair for luxury and everyday household appliances, commercial clients and private yachts in Miami-Dade, Broward and Palm Beach counties, Florida.',
  url: `${site}/`, telephone: cfg.phoneFull.replace(/-(\d\d)$/, '$1').replace(/\s|\(|\)/g, '').replace(/-/g, ''), image: `${site}/img/og-image.jpg`, logo: `${site}/img/logo/logo-stacked-blue.webp`,
  geo: { '@type': 'GeoCoordinates', latitude: cfg.geo.lat, longitude: cfg.geo.lng }, hasMap: cfg.googleProfileUrl, sameAs: [cfg.googleProfileUrl], areaServed,
  paymentAccepted: 'Online payment',
  address: { '@type': 'PostalAddress', addressLocality: 'Miami', addressRegion: 'FL', addressCountry: 'US' }
};
business.telephone = '+13059549925';
const serviceNames = ['Refrigerator & Freezer Repair', 'Oven, Range & Cooktop Repair', 'Dishwasher Repair', 'Washer & Dryer Repair', 'Wine Cooler Repair', 'Ice Maker Repair', 'Built-In Microwave Repair', 'Built-In Coffee Machine Repair', 'Yacht Appliance Repair'];
const services = serviceNames.map((n) => ({ '@context': 'https://schema.org', '@type': 'Service', name: n, serviceType: n, provider: { '@id': `${site}/#business` }, areaServed }));
const faqLd = (list) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: list.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.plain || strip(f.a) } })) });
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`;

function layout({ rel, url, title, desc, body, jsonld }) {
  return `<!doctype html>
<html lang="en-US"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${site}${url}"><meta name="theme-color" content="#171918">
<meta property="og:type" content="website"><meta property="og:site_name" content="TERMOCOOL — Technical Service"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${site}${url}"><meta property="og:image" content="${site}/img/og-image.jpg"><meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" sizes="32x32" href="${rel}img/favicon-32.png"><link rel="apple-touch-icon" href="${rel}img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" as="image" href="${rel}img/logo/logo-horizontal-light.webp">
<link rel="stylesheet" href="${fonts}"><link rel="stylesheet" href="${rel}css/styles.css">
<script>document.documentElement.classList.add('js');try{if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&!sessionStorage.getItem('tc_seen')){document.documentElement.classList.add('is-loading');setTimeout(function(){document.documentElement.classList.remove('is-loading')},2200)}}catch(e){}</script>
${jsonld.map(ld).join('\n')}
</head><body>
<div class="preloader" aria-hidden="true"><img src="${rel}img/logo/mark-light.webp" width="512" height="604" alt=""><i></i></div>
<a class="skip" href="#main">Skip to content</a>
${body}
<script src="${rel}js/site-config.js"></script><script src="${rel}js/main.js" defer></script>
</body></html>`;
}

const write = (p, s) => { const f = path.join(dist, p); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };

// ---------- Home ----------
const homeBody = [C.header('', ''), '<main id="main">', C.hero(''), C.quick(''), C.marqueeSec(), C.problemsSec(''), C.servicesSec('', ''), C.luxurySec(), C.everydaySec(), C.segmentsSec(''), C.yachtSec(), C.whySec(), C.techSec(''), C.stepsSec(), C.workSec(''), C.reviewsSec(), C.areasSec(), C.faqSec(faqs), C.finalCta(), '</main>', C.footer('', '')].join('\n');
write('index.html', layout({ rel: '', url: '/', title: 'Appliance Repair Miami, Broward & Palm Beach | TERMOCOOL', desc: 'Premium appliance repair in Miami-Dade, Broward and Palm Beach counties. Sub-Zero, Wolf, Miele, Thermador and everyday brands — homes, businesses and yachts. 10% OFF your first repair.', body: homeBody, jsonld: [business, ...services, faqLd(faqs)] }));

// ---------- Landing pages ----------
const pages = [{ url: '/', pri: '1.0' }];
for (const L of landings) {
  const rel = '../'; const h = '../';
  const media = L.photo !== undefined ? photo(rel, L.photo, { alt: `TERMOCOOL technician — ${L.name}`, pos: L.pos, sizes: '(min-width:900px) 40vw, 90vw', lazy: false }) : `<div class="art art--hero">${plate(L.art)}</div>`;
  const chips = (arr) => `<ul class="blist blist--sm">${arr.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>`;
  const own = L.faq.map((f) => ({ q: f.q, a: esc(f.a) }));
  const allFaq = [...own, ...faqs.filter((f) => /diagnostic fee work|areas of South Florida/.test(f.q))].slice(0, 5);
  const body = [C.header(rel, h), '<main id="main">',
    `<section class="hero hero--lp"><div class="wrap hero__grid"><div class="hero__copy"><p class="eyebrow">${esc(L.name)} · Miami · Broward · Palm Beach</p><h1 id="h1">${L.h1}</h1><p class="lede">${esc(L.lede)}</p>${C.offersWidget()}<div class="hero__cta"><a class="btn btn--primary" href="#request" data-track="request_service_click"><span>REQUEST SERVICE</span>${icon.arrow}</a><a class="btn btn--ghost" href="${tel}" data-track="phone_click">${icon.phone}<span>CALL NOW — ${cfg.phoneDisplay}</span></a></div></div><figure class="hero__fig hero__fig--lp">${media}</figure></div></section>`,
    C.quick(rel),
    `<section class="svc lp"><div class="wrap lp__grid"><div><h2>Common <em>symptoms</em> we diagnose</h2><ul class="lp__sym">${L.symptoms.map((s) => `<li>${icon.check}${esc(s)}</li>`).join('')}</ul></div><div><h2>What we <em>repair</em></h2><ul class="lp__sym">${L.covers.map((s) => `<li>${icon.check}${esc(s)}</li>`).join('')}</ul></div></div></section>`,
    (L.luxuryBrands.length || L.everydayBrands.length) ? `<section class="evd"><div class="wrap">${L.luxuryBrands.length ? `<h2 class="h3x">Luxury brands we repair</h2>${chips(L.luxuryBrands)}` : ''}${L.everydayBrands.length ? `<h2 class="h3x" style="margin-top:2.5rem">Everyday brands we repair</h2>${chips(L.everydayBrands)}` : ''}</div></section>` : '',
    C.stepsSec(), C.faqSec(allFaq, 'faq'),
    `<section class="rel"><div class="wrap"><h2 class="h3x">More TERMOCOOL services</h2><ul class="rel__list">${landings.filter((x) => x.slug !== L.slug).map((x) => `<li><a href="${h}${x.slug}/">${x.name}${icon.arrow}</a></li>`).join('')}</ul></div></section>`,
    C.finalCta(), '</main>', C.footer(rel, h)].join('\n');
  const bc = { '@context': 'https://schema.org', '@type': 'Service', name: L.name, serviceType: L.name, provider: { '@id': `${site}/#business` }, areaServed };
  write(`${L.slug}/index.html`, layout({ rel, url: `/${L.slug}/`, title: L.title, desc: L.desc, body, jsonld: [business, bc, faqLd(allFaq)] }));
  pages.push({ url: `/${L.slug}/`, pri: '0.8' });
}

// ---------- Static assets ----------
const copy = (a, b) => fs.cpSync(path.join(root, a), path.join(dist, b), { recursive: true });
copy('src/img', 'img'); copy('src/js', 'js');
const css = fs.readFileSync(path.join(root, 'src/css/styles.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '');
write('css/styles.css', css);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${site}${p.url}</loc><priority>${p.pri}</priority></url>`).join('\n')}\n</urlset>\n`);
console.log(`Built ${pages.length} pages → dist/`);
