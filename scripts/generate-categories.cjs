/**
 * Generate a real folder + index.html for every category in the taxonomy
 * (assets/js/categories.js). Re-run any time the taxonomy changes:
 *
 *   node scripts/generate-categories.cjs
 *
 * Every generated page is display-only (no prices, no cart) and pulls its
 * tiles from assets/js/data.js by tag. Pages are safe to regenerate — the
 * script only writes into the category folders it owns.
 */
const fs = require('fs');
const path = require('path');
const { TAXONOMY, slugify, taxonomyPages } = require('../assets/js/categories.js');

const ROOT = path.resolve(__dirname, '..');

const HEAD = function (title, desc, canonical) {
  return `<!DOCTYPE html>
<html lang="en-AU">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title} | Wallpaper Sydney</title>
  <meta name="description" content="${desc}" />
  <link rel="canonical" href="https://wallpapersydney.com${canonical}" />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Outfit:wght@300;400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/css/style.css" />
</head>
<body>

<div data-site-header></div>`;
};

const SCRIPTS = `
<div data-site-footer></div>

<script src="/assets/js/categories.js"></script>
<script src="/assets/js/data.js"></script>
<script src="/assets/js/site.js"></script>
</body>
</html>
`;

const NOTICE = `
<div class="notice">
  Display gallery only &mdash; no prices, no online ordering. Product &amp; purchase enquiries:
  <a href="tel:+61413547040">Bruce (+61) 0413&nbsp;547&nbsp;040</a> &middot;
  <a href="mailto:wallpapermaster1@gmail.com">wallpapermaster1@gmail.com</a>.
</div>`;

const CTA = `
<div class="cta">
  <div class="cta-inner reveal">
    <h2>Like What You See?</h2>
    <p>Bruce can help with product details, custom murals and collaborations.</p>
    <div class="cta-buttons">
      <a href="/contact/" class="btn-dark">Enquire with Bruce</a>
      <a href="/gallery/" class="btn-dark btn-dark--outline">Full Gallery</a>
    </div>
  </div>
</div>`;

/* A standard display/gallery category page. tag='' shows the whole gallery. */
function galleryPage(opts) {
  const gridAttr = opts.tag ? ` data-gallery-tag="${opts.tag}"` : '';
  return HEAD(opts.title, opts.desc, opts.canonical) + `

<section class="page-hero">
  <p class="section-label">${opts.section}</p>
  <h1>${opts.heading}</h1>
  <p>${opts.intro}</p>
</section>
${NOTICE}

<div class="tile-grid" data-gallery${gridAttr}></div>
${CTA}
${SCRIPTS}`;
}

/* Special content page for Trade (enquiry-oriented, routes to Bruce). */
function tradePage(canonical) {
  return HEAD('Trade', 'Trade enquiries for Wallpaper Sydney — designers, builders and decorators. Speak with Bruce about working together.', canonical) + `

<section class="page-hero">
  <p class="section-label">Trade</p>
  <h1>Working <em>Together</em></h1>
  <p>Designers, decorators, builders and stylists &mdash; we welcome trade and collaboration
     enquiries. Everything is handled personally so you deal with one point of contact.</p>
</section>
${NOTICE}

<section class="section">
  <div class="wrap prose reveal">
    <p><strong>Wallpaper Sydney</strong> partners with interior designers, architects, builders and
       decorators across Sydney. As a display-focused studio, we don't publish trade pricing online &mdash;
       instead, our specialist Bruce works with you directly on selections, custom murals, lead times
       and project needs.</p>
    <p>To open a trade conversation or propose a collaboration, get in touch and Bruce will take it
       from there.</p>
  </div>
</section>

<section class="section" style="padding-top:0;">
  <div class="wrap" style="max-width:900px;">
    <div class="contact-grid">
      <div class="contact-card highlight reveal">
        <h3>Bruce</h3>
        <div class="role">Trade &amp; Collaboration</div>
        <div class="contact-line"><span class="clabel">Phone</span><a href="tel:+61413547040">(+61) 0413 547 040</a></div>
        <div class="contact-line"><span class="clabel">Email</span><a href="mailto:wallpapermaster1@gmail.com">wallpapermaster1@gmail.com</a></div>
      </div>
      <div class="contact-card reveal reveal-delay-1">
        <h3>Office</h3>
        <div class="role">General Enquiries</div>
        <div class="contact-line"><span class="clabel">Phone</span><a href="tel:+61272641208">(+61) 02 7264 1208</a></div>
      </div>
    </div>
  </div>
</section>
${CTA}
${SCRIPTS}`;
}

function write(rel, html) {
  const dir = path.join(ROOT, rel);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

const SECTION_LABEL = { type: 'Shop By Type', style: 'Design / Style', colour: 'Shop By Colour' };

let count = 0;

// Mega-menu grouped pages: /type/<slug>/, /style/<slug>/, /colour/<slug>/
TAXONOMY.groups.forEach(function (g) {
  g.items.forEach(function (label) {
    const slug = slugify(label);
    const rel = g.prefix + '/' + slug;
    const canonical = '/' + rel + '/';
    write(rel, galleryPage({
      title: label,
      section: SECTION_LABEL[g.prefix] || g.title,
      heading: label,
      desc: `${label} wallpaper on display at Wallpaper Sydney. Viewing only — enquiries to Bruce (+61) 0413 547 040.`,
      intro: `Browse our ${label} wallpaper, shown at full scale in the gallery. This is a display collection &mdash; when a design speaks to you, Bruce is here to help.`,
      canonical: canonical,
      tag: slug,
    }));
    count++;
  });
});

// Top-level pages
const TOP = {
  'rooms': { tag: 'rooms', intro: 'Wallpaper ideas organised by room &mdash; living spaces, bedrooms, kids’ rooms and more, all on display.' },
  'kids': { tag: 'kids', intro: 'Playful, characterful designs for children’s rooms and nurseries, shown at full scale.' },
  'designer-wallpapers': { tag: '', intro: 'A curated selection of designer pieces from across our collection.' },
  'inspiration': { tag: '', intro: 'A gallery to spark ideas &mdash; browse the full range and picture it in your own space.' },
};
Object.keys(TOP).forEach(function (slug) {
  const label = slug.split('-').map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); }).join(' ');
  write(slug, galleryPage({
    title: label,
    section: label,
    heading: label,
    desc: `${label} — wallpaper on display at Wallpaper Sydney. Viewing only, enquiries to Bruce.`,
    intro: TOP[slug].intro,
    canonical: '/' + slug + '/',
    tag: TOP[slug].tag,
  }));
  count++;
});

// Trade (special)
write('trade', tradePage('/trade/'));
count++;

console.log('Generated ' + count + ' category pages.');
