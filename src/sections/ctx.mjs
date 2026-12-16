import fs from 'node:fs';
export const cfg = JSON.parse(fs.readFileSync(new URL('../../site.config.json', import.meta.url), 'utf8'));
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const strip = (s) => s.replace(/<[^>]+>/g, '');
export const tel = `tel:${cfg.phoneHref}`;
// photo(): responsive <img> from the optimized company photographs (960x1280 originals)
export const photo = (r, i, { alt = '', pos = '50% 50%', sizes = '(min-width:900px) 40vw, 90vw', lazy = true, cls = '' } = {}) =>
  `<img class="${cls}" src="${r}img/photos/tc-${i}-800.webp" srcset="${r}img/photos/tc-${i}-480.webp 480w, ${r}img/photos/tc-${i}-800.webp 800w, ${r}img/photos/tc-${i}-960.webp 960w" sizes="${sizes}" width="960" height="1280" alt="${esc(alt)}" style="object-position:${pos}" ${lazy ? 'loading="lazy" decoding="async"' : 'fetchpriority="high"'}>`;
