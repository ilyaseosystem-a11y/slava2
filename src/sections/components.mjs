import { cfg, esc, strip, tel, photo } from './ctx.mjs';
import { icon } from './icons.mjs';
import { plate } from './art.mjs';
import { luxury, everyday, marquee } from '../data/brands.mjs';
import { problems, services, whyUs, steps, yachtServices, gallery, areas, faqs, offers } from '../data/content.mjs';
import reviews from '../data/reviews.json' with { type: 'json' };

const btn = (href, label, cls = 'btn--primary', ev = 'request_service_click', extra = '') =>
  `<a class="btn ${cls}" href="${href}" data-track="${ev}" ${extra}><span>${label}</span>${icon.arrow}</a>`;
const callBtn = (cls = 'btn--ghost', label = `Call Now — ${cfg.phoneDisplay}`) =>
  `<a class="btn ${cls}" href="${tel}" data-track="phone_click">${icon.phone}<span>${label}</span></a>`;

export function header(r, h) {
  const nav = [['Home', `${h || './'}`], ['Services', `${h}#services`], ['Brands', `${h}#brands`], ['Yacht Repair', `${h}#yacht`], ['About Us', `${h}#about`], ['Contact', `${h}#contact`]];
  return `<header class="hdr" id="top"><div class="wrap hdr__in">
<a class="hdr__logo" href="${h || './'}" aria-label="TERMOCOOL — Home"><img src="${r}img/logo/logo-horizontal-light.webp" width="714" height="220" alt="TERMOCOOL"></a>
<nav class="hdr__nav" id="nav" aria-label="Main">${nav.map(([l, u]) => `<a href="${u}">${l}</a>`).join('')}
<a class="hdr__navcall" href="${tel}" data-track="phone_click">${icon.phone}<span>${cfg.phoneDisplay}</span></a></nav>
<a class="hdr__call" href="${tel}" data-track="phone_click"><span class="hdr__calllbl">Call Now:</span> <strong>${cfg.phoneDisplay}</strong></a>
<a class="hdr__callm" href="${tel}" data-track="phone_click" aria-label="Call TERMOCOOL ${cfg.phoneDisplay}">${icon.phone}<span>Call</span></a>
<button class="hdr__burger" aria-expanded="false" aria-controls="nav" aria-label="Open menu">${icon.menu}</button></div></header>`;
}

export const offersWidget = () => `<div class="offers" role="group" aria-label="Current offers" data-offers>
<span class="offers__dot" aria-hidden="true"></span>
<div class="offers__stage">${offers.map((o, i) => `<p class="offers__item${i === 0 ? ' is-on' : ''}" ${i ? 'aria-hidden="true"' : ''}>${esc(o)}</p>`).join('')}</div>
<div class="offers__ctl"><span class="offers__count" aria-hidden="true">${offers.map((_, i) => `<i class="${i === 0 ? 'is-on' : ''}"></i>`).join('')}</span>
<button type="button" class="offers__pause" aria-label="Pause offer rotation">${icon.pause}</button></div></div>`;

export function hero(r) {
  return `<section class="hero" aria-labelledby="h1"><div class="hero__mark" aria-hidden="true"><img src="${r}img/logo/mark-light.webp" alt="" width="512" height="604"></div>
<div class="wrap hero__grid"><div class="hero__copy">
<p class="eyebrow" data-reveal>Miami · Broward · Palm Beach</p>
<h1 id="h1" data-reveal>Expert <em>Appliance Repair</em> in South Florida.</h1>
<p class="lede" data-reveal>Specialized repair for luxury and everyday household appliances. From premium residences to private yachts, TERMOCOOL delivers professional technical service you can trust.</p>
${offersWidget()}
<div class="hero__cta" data-reveal>${btn('#request', 'REQUEST SERVICE')}${callBtn('btn--ghost', 'CALL NOW — (305) 954-9925')}</div>
<ul class="trust"><li>Luxury &amp; everyday appliances</li><li>Homes · Businesses · Yachts</li><li>Diagnostic fee waived with approved repair</li><li>Online payment accepted</li></ul></div>
<figure class="hero__fig" data-reveal>${photo(r, 4, { alt: 'TERMOCOOL technician Vyacheslav kneeling beside an open stainless steel refrigerator with a multimeter', pos: '50% 28%', sizes: '(min-width:900px) 38vw, 92vw', lazy: false })}
<figcaption><strong>Vyacheslav</strong><span>TERMOCOOL technician · Marine engineering background</span></figcaption></figure></div></section>`;
}

const applianceOpts = ['Refrigerator','Freezer','Ice Maker','Oven / Range / Cooktop','Dishwasher','Washer','Dryer','Wine Cooler','Built-In Microwave','Built-In Coffee Machine','Other'];
export function form(id, compact = false) {
  return `<form class="rf${compact ? ' rf--compact' : ''}" data-service-form novalidate aria-label="Service request">
<div class="f"><label for="${id}-name">Full Name</label><input id="${id}-name" name="name" type="text" autocomplete="name" required placeholder="Your full name"><small class="err" id="${id}-name-e"></small></div>
<div class="f"><label for="${id}-phone">Phone Number</label><input id="${id}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required placeholder="(305) 555-0123"><small class="err" id="${id}-phone-e"></small></div>
<div class="f"><label for="${id}-type">Appliance Type</label><select id="${id}-type" name="appliance_type" required><option value="">Select appliance…</option>${applianceOpts.map((o) => `<option>${o}</option>`).join('')}</select><small class="err" id="${id}-type-e"></small></div>
<div class="f"><label for="${id}-brand">Appliance Brand</label><input id="${id}-brand" name="appliance_brand" type="text" list="brandlist" autocomplete="off" placeholder="e.g. Sub-Zero, Wolf, LG"></div>
<div class="f f--wide"><label for="${id}-msg">Brief Description of the Problem</label><textarea id="${id}-msg" name="message" rows="3" placeholder="What is the appliance doing?"></textarea></div>
<input type="text" name="company_website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
<div class="f f--wide rf__act"><button class="btn btn--primary" type="submit"><span>REQUEST SERVICE</span>${icon.arrow}</button><p class="rf__note">Prefer to talk? <a href="${tel}" data-track="phone_click">Call ${cfg.phoneDisplay}</a></p></div>
<p class="rf__status" role="status" aria-live="polite" hidden></p></form>`;
}

export function quick(r) {
  const all = [...new Set([...luxury.flatMap((c) => c.brands), ...everyday.flatMap((c) => c.brands)])].sort();
  return `<section class="quick" id="request" aria-labelledby="qh"><div class="wrap"><div class="quick__card" data-reveal>
<div class="quick__head"><p class="eyebrow eyebrow--dk">Quick service request</p><h2 id="qh">Need Appliance Repair? Let's Get It Fixed.</h2><p>Tell us what's going on and we'll get back to you to schedule a visit. Same-day service may be available.</p></div>
<div class="quick__form">${form('q')}</div></div></div><datalist id="brandlist">${all.map((b) => `<option value="${esc(b)}">`).join('')}</datalist></section>`;
}

export function marqueeSec() {
  const row = marquee.map((b) => `<span>${b}</span><i aria-hidden="true">✦</i>`).join('');
  return `<section class="mq" aria-label="Brands we repair"><div class="mq__track" aria-hidden="true">${row}${row}${row}${row}</div><p class="sr">Brands we repair include ${marquee.join(', ')}.</p></section>`;
}

const media = (r, o, sizes) => (o.photo !== undefined ? photo(r, o.photo, { alt: o.alt, pos: o.pos, sizes }) : `<div class="art">${plate(o.art)}</div>`);

export function problemsSec(r) {
  return `<section class="prob dark" id="problems" aria-labelledby="ph"><div class="wrap prob__head"><div><p class="eyebrow">Common appliance problems</p><h2 id="ph" data-reveal>What's going wrong with <em>your appliance?</em></h2></div>
<div class="slider__ctl"><span class="slider__count" aria-live="off"><b data-cur>01</b> / 10</span><button class="round" data-prev aria-label="Previous problem">${icon.left}</button><button class="round" data-next aria-label="Next problem">${icon.right}</button></div></div>
<div class="slider" data-slider tabindex="0" role="region" aria-roledescription="carousel" aria-label="Common appliance problems"><div class="slider__track">
${problems.map((p, i) => `<article class="pcard" aria-roledescription="slide" aria-label="${i + 1} of 10"><div class="pcard__media">${media(r, p, '(min-width:900px) 28vw, 80vw')}<span class="pcard__n">${String(i + 1).padStart(2, '0')}</span><span class="pcard__tag">${p.tag}</span></div>
<div class="pcard__body"><h3>${esc(p.h)}</h3><p>${esc(p.p)}</p><a class="btn btn--light" href="#request" data-track="request_service_click" data-problem="${esc(p.h)}"><span>GET REPAIR SERVICE</span>${icon.arrow}</a></div></article>`).join('')}
</div></div><div class="wrap"><div class="slider__bar"><i data-bar></i></div></div></section>`;
}

export function servicesSec(r, h = '') {
  return `<section class="svc" id="services" aria-labelledby="sh"><div class="wrap"><div class="sec-head"><h2 id="sh" data-reveal>Our Appliance <em>Repair Services</em></h2><p>Eight specialties, one technical approach — from everyday household units to premium built-in appliances.</p></div>
<div class="svc__grid">${services.map((s, i) => `<a class="scard scard--${s.size || 'sm'}" href="${s.slug ? `${h || r}${s.slug}/` : '#request'}" ${s.slug ? '' : 'data-track="request_service_click"'} data-reveal>
<div class="scard__media">${media(r, s, '(min-width:900px) 30vw, 90vw')}</div><div class="scard__body"><span class="scard__n">${String(i + 1).padStart(2, '0')}</span><h3>${s.t}</h3><p>${s.d}</p><span class="scard__cta">${s.slug ? 'Learn more' : 'Request service'} ${icon.arrow}</span></div></a>`).join('')}</div></div></section>`;
}

export function luxurySec() {
  return `<section class="lux dark" id="brands" aria-labelledby="lh"><div class="wrap"><div class="sec-head"><div><p class="eyebrow">Luxury appliance brands</p><h2 id="lh" data-reveal>Trusted with <em>premium</em> appliances.</h2></div><p>Sophisticated built-in systems need a technician who understands them. Choose a category to see the luxury brands we repair.</p></div>
<div class="tabs" data-tabs><div class="tabs__list" role="tablist" aria-label="Appliance categories">${luxury.map((c, i) => `<button role="tab" id="t-${c.id}" aria-controls="p-${c.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"><span>${c.label}</span><em>${String(c.brands.length).padStart(2, '0')}</em></button>`).join('')}</div>
<div class="tabs__panels">${luxury.map((c, i) => `<div role="tabpanel" id="p-${c.id}" aria-labelledby="t-${c.id}" class="tabs__panel" ${i ? 'hidden' : ''} tabindex="0"><h3>${c.label}</h3><ul class="blist">${c.brands.map((b) => `<li>${esc(b)}</li>`).join('')}</ul><a class="btn btn--primary" href="#request" data-track="request_service_click"><span>REQUEST SERVICE</span>${icon.arrow}</a></div>`).join('')}</div></div></div></section>`;
}

export function everydaySec() {
  return `<section class="evd" aria-labelledby="eh"><div class="wrap"><div class="sec-head"><h2 id="eh" data-reveal>Everyday household <em>brands</em> too.</h2><p>We also repair the mainstream appliances most homes rely on — with the same technical care.</p></div>
<div class="evd__grid">${everyday.map((c) => `<div class="ecard" data-reveal><h3>${c.label}</h3><ul>${c.brands.map((b) => `<li>${esc(b)}</li>`).join('')}</ul></div>`).join('')}</div></div></section>`;
}

export function segmentsSec(r) {
  return `<section class="seg" id="residential" aria-labelledby="gh"><div class="wrap"><div class="sec-head"><h2 id="gh" data-reveal>Professional Appliance Repair for <em>Homes &amp; Businesses.</em></h2><p>TERMOCOOL brings the same technical expertise and convenient scheduling to every client — from a single residence to a managed property portfolio.</p></div>
<div class="seg__grid"><article class="seg__a" data-reveal>${photo(r, 2, { alt: 'Technician smiling beside a washer and dryer in a residence', pos: '30% 35%', sizes: '(min-width:900px) 40vw, 90vw' })}<div class="seg__ov"><span>01</span><h3>Private Residences &amp; Luxury Homes</h3><p>Premium built-in kitchens and everyday household appliances, serviced with care for your home.</p></div></article>
<article class="seg__b" data-reveal><span>02</span><h3>Condominiums &amp; Property Managers</h3><p>Reliable scheduling and clear technical diagnosis for the units and buildings you manage.</p><ul><li>Condominiums</li><li>Property managers</li></ul></article>
<article class="seg__c" data-reveal><span>03</span><h3>Commercial Clients &amp; Business Facilities</h3><p>Professional appliance repair for commercial clients and business facilities across South Florida.</p><ul><li>Commercial clients</li><li>Business facilities</li></ul></article></div></div></section>`;
}

export function yachtSec() {
  return `<section class="yacht dark" id="yacht" aria-labelledby="yh"><div class="yacht__art" aria-hidden="true">${plate('yacht')}</div>
<div class="wrap yacht__grid"><div><p class="eyebrow">Yacht appliance repair</p><h2 id="yh" data-reveal>Specialized Appliance Repair for <em>Luxury Yachts.</em></h2>
<p class="lede">Professional appliance repair for private yachts and luxury vessels throughout South Florida. Technical expertise for onboard kitchens and premium marine interiors.</p>
<p class="yacht__note">Every yacht service is performed personally by an experienced technician with a marine engineering background.</p>
<p class="yacht__aud"><b>For</b> Yacht owners · Yacht captains · Yacht managers · Marine industry professionals</p>
<div class="hero__cta">${btn('#request', 'REQUEST YACHT SERVICE', 'btn--primary', 'request_yacht_service_click', 'data-problem="Yacht appliance repair"')}${callBtn()}</div></div>
<ol class="ylist">${yachtServices.map((s, i) => `<li data-reveal><span>${String(i + 1).padStart(2, '0')}</span>${s}</li>`).join('')}</ol></div></section>`;
}

export function whySec() {
  return `<section class="why" aria-labelledby="wh"><div class="wrap"><div class="sec-head"><h2 id="wh" data-reveal>Why Choose <em>TERMOCOOL</em></h2><p>A technical approach built on real engineering experience.</p></div>
<div class="why__grid">${whyUs.map((w, i) => `<div class="wcard${w.big ? ' wcard--big' : ''}" data-reveal>${w.big ? `<b class="wcard__num">${w.n}</b>` : `<span class="wcard__i">${String(i + 1).padStart(2, '0')}</span>`}<h3>${w.t}</h3><p>${w.d}</p></div>`).join('')}</div></div></section>`;
}

export function techSec(r) {
  return `<section class="tech dark" id="about" aria-labelledby="th"><div class="wrap tech__grid"><figure class="tech__main" data-reveal>${photo(r, 8, { alt: 'Portrait of TERMOCOOL technician Vyacheslav smiling beside an open refrigerator', pos: '50% 25%', sizes: '(min-width:900px) 42vw, 92vw' })}<figcaption>Vyacheslav · TERMOCOOL</figcaption></figure>
<div class="tech__copy"><p class="eyebrow">Meet the technician</p><h2 id="th" data-reveal>Meet Vyacheslav — <em>The Engineer Behind TERMOCOOL.</em></h2>
<p class="lede">Before TERMOCOOL, Vyacheslav spent 10 years as an engineer working aboard ships. Keeping complex equipment running at sea builds a disciplined troubleshooting mindset: understand the system, test methodically, and find the real cause rather than guess.</p>
<p>He brings that same technical approach to every appliance — from premium built-in refrigeration to everyday household units — and personally handles each service call, including appliance repairs aboard yachts.</p>
<div class="tech__pics"><figure>${photo(r, 5, { alt: 'Vyacheslav diagnosing a refrigerator dispenser panel with a multimeter', pos: '50% 35%', sizes: '(min-width:900px) 14vw, 30vw' })}</figure><figure>${photo(r, 3, { alt: 'Vyacheslav measuring wiring at a wall control panel', pos: '55% 40%', sizes: '(min-width:900px) 14vw, 30vw' })}</figure><figure>${photo(r, 9, { alt: 'Vyacheslav working inside a refrigerator', pos: '55% 30%', sizes: '(min-width:900px) 14vw, 30vw' })}</figure></div>
<div class="hero__cta">${btn('#request', 'REQUEST SERVICE')}${callBtn()}</div></div></div></section>`;
}

export function stepsSec() {
  return `<section class="how" aria-labelledby="hh"><div class="wrap"><div class="sec-head"><h2 id="hh" data-reveal>How It <em>Works</em></h2><p>A simple, transparent process from first call to finished repair.</p></div>
<ol class="how__list">${steps.map((s) => `<li data-reveal><b>${s.n}</b><h3>${s.t}</h3><p>${s.d}</p></li>`).join('')}</ol></div></section>`;
}

export function workSec(r) {
  return `<section class="work dark" id="work" aria-labelledby="wkh"><div class="wrap"><div class="sec-head"><h2 id="wkh" data-reveal>Our <em>Work</em></h2><p>Real photographs of our technician on the job. Tap any photo to enlarge.</p></div>
<div class="work__grid">${gallery.map((g, i) => `<button class="wk wk--${i}" type="button" data-lb="${i}" aria-label="Open photo ${i + 1} of ${gallery.length}: ${esc(g.alt)}">${photo(r, g.i, { alt: g.alt, pos: g.pos, sizes: '(min-width:900px) 30vw, 48vw' })}</button>`).join('')}</div></div>
<dialog class="lb" aria-label="Photo viewer"><button class="lb__x round" data-close aria-label="Close">${icon.close}</button><button class="lb__p round" data-lbprev aria-label="Previous photo">${icon.left}</button><figure><img alt=""><figcaption></figcaption></figure><button class="lb__n round" data-lbnext aria-label="Next photo">${icon.right}</button></dialog>
<script type="application/json" id="lb-data">${JSON.stringify(gallery.map((g) => ({ src: `${r}img/photos/tc-${g.i}-960.webp`, alt: g.alt })))}</script></section>`;
}

export function reviewsSec() {
  const has = reviews.length > 0;
  return `<section class="rev" aria-labelledby="rh"><div class="wrap rev__grid"><div><p class="eyebrow eyebrow--dk">Customer reviews</p><h2 id="rh" data-reveal>What Customers <em>Say</em></h2><p class="lede">Read genuine reviews from TERMOCOOL customers on our Google Business Profile.</p>
<a class="btn btn--dark" href="${cfg.googleProfileUrl}" target="_blank" rel="noopener" data-track="google_profile_click"><span>READ REVIEWS ON GOOGLE</span>${icon.arrow}</a></div>
${has ? `<div class="rev__list">${reviews.map((v) => `<blockquote class="rcard"><p>${esc(v.text)}</p><footer>${esc(v.author)}${v.rating ? ` · ${esc(v.rating)}/5` : ''}${v.date ? ` · ${esc(v.date)}` : ''}</footer></blockquote>`).join('')}</div>` :
`<div class="rev__empty" data-reveal><div class="rev__g">${icon.pin}</div><h3>See TERMOCOOL on Google</h3><p>Ratings, photos and customer reviews are available on our Google Business Profile.</p><a class="link" href="${cfg.googleProfileUrl}" target="_blank" rel="noopener" data-track="google_profile_click">Open Google Business Profile ${icon.arrow}</a></div>`}</div></section>`;
}

export function areasSec() {
  return `<section class="area" id="areas" aria-labelledby="ah"><div class="wrap"><div class="sec-head"><h2 id="ah" data-reveal>Serving South Florida's <em>Leading Communities.</em></h2><p>We serve three counties along South Florida's Atlantic coast. We do not offer service outside them.</p></div>
<div class="area__grid">${areas.map((a, i) => `<div class="acard" data-reveal><span class="acard__n">0${i + 1}</span><h3>${a.county}</h3><ul>${a.cities.map((c) => `<li>${c}</li>`).join('')}</ul></div>`).join('')}</div>
<p class="area__note">Communities listed are examples within our three counties. Not sure if we cover your address? <a href="${tel}" data-track="phone_click">Call ${cfg.phoneDisplay}</a>.</p></div></section>`;
}

export function faqSec(list = faqs, id = 'faq') {
  return `<section class="faq" id="${id}" aria-labelledby="fh"><div class="wrap faq__grid"><div><p class="eyebrow eyebrow--dk">FAQ</p><h2 id="fh" data-reveal>Frequently Asked <em>Questions</em></h2><p class="lede">Can't find your answer? <a href="${tel}" data-track="phone_click">Call ${cfg.phoneDisplay}</a>.</p></div>
<div class="faq__list">${list.map((f) => `<details><summary><span>${esc(f.q)}</span>${icon.plus}</summary><div class="faq__a"><p>${f.a}</p></div></details>`).join('')}</div></div></section>`;
}

export function finalCta() {
  return `<section class="final dark" id="contact" aria-labelledby="fch"><div class="wrap final__grid"><div><p class="eyebrow">Contact TERMOCOOL</p><h2 id="fch" data-reveal>Your Appliance Deserves <em>Expert Care.</em></h2>
<p class="lede">From luxury residences to private yachts, TERMOCOOL is ready to help with your appliance repair needs.</p>
<a class="final__phone" href="${tel}" data-track="phone_click">${icon.phone}<span>${cfg.phoneDisplay}</span></a>
<p class="final__offer"><b>10% OFF</b> Your First Appliance Repair — combine it with a free diagnostic on approved repairs.</p></div>
<div class="final__form">${form('f', true)}</div></div></section>`;
}

export function footer(r, h = '') {
  const l = (t, u) => `<li><a href="${u}">${t}</a></li>`;
  return `<footer class="ftr"><div class="wrap ftr__grid"><div class="ftr__brand"><img src="${r}img/logo/logo-stacked-light.webp" width="700" height="523" alt="TERMOCOOL logo" loading="lazy"><p><strong>TERMOCOOL LLC</strong><br>Technical Service · Miami, Florida</p><a class="ftr__phone" href="${tel}" data-track="phone_click">${cfg.phoneFull}</a><a class="link" href="${cfg.googleProfileUrl}" target="_blank" rel="noopener">Google Business Profile ${icon.arrow}</a></div>
<div><h3>Services</h3><ul>${l('Residential Appliance Repair', h + '#residential')}${l('Yacht Appliance Repair', h + '#yacht')}${services.slice(0, 8).map((s) => l(s.t, `${h}#services`)).join('')}</ul></div>
<div><h3>Service Area</h3><ul>${areas.map((a) => `<li>${a.county}</li>`).join('')}</ul><h3 class="mt">Navigate</h3><ul>${l('Home', h || './')}${l('Brands', h + '#brands')}${l('About Us', h + '#about')}${l('FAQ', h + '#faq')}${l('Contact', h + '#contact')}</ul></div></div>
<div class="wrap ftr__bar"><span>© ${new Date().getFullYear()} TERMOCOOL LLC. All rights reserved.</span><span>Serving Miami-Dade, Broward &amp; Palm Beach Counties</span></div></footer>
<div class="mbar"><a class="btn btn--primary" href="${tel}" data-track="phone_click">${icon.phone}<span>CALL NOW</span></a><a class="btn btn--light" href="#request" data-track="request_service_click"><span>REQUEST SERVICE</span></a></div>`;
}
