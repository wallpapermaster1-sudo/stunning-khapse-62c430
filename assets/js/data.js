/* ============================================================================
   Wallpaper Sydney — gallery & collection data
   ----------------------------------------------------------------------------
   Add a new item by dropping an optimised photo (~500KB) into
   assets/img/gallery/ and appending an object below. No prices are shown
   anywhere — this site is display-only.

   - "category" groups items on the Collections page.
   - "tags" are category slugs (see assets/js/categories.js) used by the
     generated /type/, /style/ and /colour/ pages. Tag an item with as many
     categories as apply.
   ============================================================================ */

const GALLERY_ITEMS = [
  { img: 'wallpaper-01.jpg', title: 'Feature Wall Statement', category: 'Feature Walls',
    blurb: 'A bold feature wall that anchors the room.',
    tags: ['best-sellers', 'trending', 'patterns', 'contemporary', 'geometric', 'modern', 'neutral', 'beige', 'rooms'] },
  { img: 'wallpaper-02.jpg', title: 'Living Space Transformation', category: 'Living Spaces',
    blurb: 'Warm tones that lift an everyday living area.',
    tags: ['best-sellers', 'new-designs', 'contemporary', 'modern', 'coastal', 'neutral', 'brown', 'rooms'] },
  { img: 'wallpaper-03.jpg', title: 'Textured Elegance', category: 'Textures',
    blurb: 'Subtle texture with a refined, tactile finish.',
    tags: ['paste-the-wall', 'texture', 'classic', 'marble', 'neutral', 'gray', 'white'] },
  { img: 'wallpaper-04.jpg', title: 'Modern Interior Accent', category: 'Living Spaces',
    blurb: 'A contemporary accent for a modern interior.',
    tags: ['trending', 'new-designs', 'modern', 'contemporary', 'scandi', 'japandi', 'neutral', 'beige', 'rooms'] },
  { img: 'wallpaper-05.jpg', title: 'Classic Pattern', category: 'Classic',
    blurb: 'Timeless patterning suited to any home.',
    tags: ['patterns', 'best-sellers', 'classic', 'damasks', 'toile', 'vintage', 'blue', 'multi-colour'] },
  { img: 'wallpaper-06.jpg', title: 'Botanical Feature', category: 'Botanical',
    blurb: 'Nature-inspired detail for a fresh look.',
    tags: ['trending', 'patterns', 'botanicals', 'florals', 'tropical', 'watercolours', 'green', 'multi-colour'] },
  { img: 'wallpaper-07.jpg', title: 'Bespoke Installation', category: 'Feature Walls',
    blurb: 'A crafted install finished to the edge.',
    tags: ['best-sellers', 'paste-the-wall', 'contemporary', 'geometric', 'abstract', 'dark', 'black'] },
  { img: 'wallpaper-08.jpg', title: 'Soft Neutral Tones', category: 'Textures',
    blurb: 'Calm neutrals that quietly warm a space.',
    tags: ['renters-wallpaper', 'peel-and-stick', 'texture', 'boho', 'cottage', 'neutral', 'beige', 'pastel'] },
  { img: 'wallpaper-09.jpg', title: 'Designer Selection', category: 'Classic',
    blurb: 'A designer pick from our showroom range.',
    tags: ['new-designs', 'trending', 'classic', 'chinoiserie', 'hampton', 'maximalism', 'gold', 'multi-colour'] },
  { img: 'wallpaper-10.jpg', title: 'Statement Mural Style', category: 'Murals',
    blurb: 'Mural-scale artwork for a true centrepiece.',
    tags: ['murals', 'panoramic-wall-designs', 'trending', 'abstract', 'watercolours', 'maps', 'cities', 'multi-colour'] },
  { img: 'wallpaper-11.jpg', title: 'Refined Detailing', category: 'Textures',
    blurb: 'Fine detailing across a full wall run.',
    tags: ['paste-the-wall', 'texture', 'stripes', 'checked', 'industrial', 'gray', 'dark', 'black'] },
  { img: 'wallpaper-12.jpg', title: 'Custom Print Feature', category: 'Murals',
    blurb: 'A custom print sized to the wall exactly.',
    tags: ['murals', 'panoramic-wall-designs', 'new-designs', 'animals', 'birds', 'kids', 'cultural', 'multi-colour'] },
];

/* Render into any element with [data-gallery]. Optional attributes:
     data-gallery-filter="Murals"     -> match the "category" field
     data-gallery-tag="best-sellers"  -> match a slug in "tags"
     data-gallery-limit="6"           -> cap the number of tiles
   If a tag/filter matches nothing, a friendly note plus a few featured
   pieces are shown instead of an empty page.                              */
window.renderGalleries = function renderGalleries() {
  document.querySelectorAll('[data-gallery]').forEach(function (host) {
    const filter = host.getAttribute('data-gallery-filter');
    const tag = host.getAttribute('data-gallery-tag');
    const limit = parseInt(host.getAttribute('data-gallery-limit') || '0', 10);

    let items = GALLERY_ITEMS.slice();
    if (filter) items = items.filter(function (i) { return i.category === filter; });
    if (tag) items = items.filter(function (i) { return (i.tags || []).indexOf(tag) !== -1; });

    let note = '';
    if ((tag || filter) && items.length === 0) {
      note = `<p class="empty-note">New pieces are being added to this collection.
              Meanwhile, here is a taste from our wider range &mdash;
              <a href="/gallery/">view the full gallery</a> or
              <a href="/contact/">ask Bruce</a> about this category.</p>`;
      items = GALLERY_ITEMS.slice(0, 3);
    }
    if (limit > 0) items = items.slice(0, limit);

    host.innerHTML = note + items.map(function (item, idx) {
      const delay = (idx % 3) + 1;
      return `
      <figure class="tile reveal reveal-delay-${delay}">
        <div class="tile-img">
          <img src="/assets/img/gallery/${item.img}" alt="${item.title} — wallpaper by Wallpaper Sydney" loading="lazy">
        </div>
        <figcaption>
          <span class="tile-cat">${item.category}</span>
          <span class="tile-title">${item.title}</span>
          <span class="tile-blurb">${item.blurb}</span>
        </figcaption>
      </figure>`;
    }).join('');
  });

  const obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('[data-gallery] .reveal').forEach(function (el) { obs.observe(el); });
};
