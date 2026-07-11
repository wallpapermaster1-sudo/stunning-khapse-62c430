/* ============================================================================
   Wallpaper Sydney — gallery & collection data
   ----------------------------------------------------------------------------
   Add a new item by dropping an optimised photo (~500KB) into
   assets/img/gallery/ and appending an object below. No prices are shown
   anywhere — this site is display-only. "category" groups items on the
   Collections page; every item also appears in the full Gallery.
   ============================================================================ */

const GALLERY_ITEMS = [
  { img: 'wallpaper-01.jpg', title: 'Feature Wall Statement',   category: 'Feature Walls',  blurb: 'A bold feature wall that anchors the room.' },
  { img: 'wallpaper-02.jpg', title: 'Living Space Transformation', category: 'Living Spaces', blurb: 'Warm tones that lift an everyday living area.' },
  { img: 'wallpaper-03.jpg', title: 'Textured Elegance',        category: 'Textures',       blurb: 'Subtle texture with a refined, tactile finish.' },
  { img: 'wallpaper-04.jpg', title: 'Modern Interior Accent',   category: 'Living Spaces',  blurb: 'A contemporary accent for a modern interior.' },
  { img: 'wallpaper-05.jpg', title: 'Classic Pattern',          category: 'Classic',        blurb: 'Timeless patterning suited to any home.' },
  { img: 'wallpaper-06.jpg', title: 'Botanical Feature',        category: 'Botanical',      blurb: 'Nature-inspired detail for a fresh look.' },
  { img: 'wallpaper-07.jpg', title: 'Bespoke Installation',     category: 'Feature Walls',  blurb: 'A crafted install finished to the edge.' },
  { img: 'wallpaper-08.jpg', title: 'Soft Neutral Tones',       category: 'Textures',       blurb: 'Calm neutrals that quietly warm a space.' },
  { img: 'wallpaper-09.jpg', title: 'Designer Selection',       category: 'Classic',        blurb: 'A designer pick from our showroom range.' },
  { img: 'wallpaper-10.jpg', title: 'Statement Mural Style',    category: 'Murals',         blurb: 'Mural-scale artwork for a true centrepiece.' },
  { img: 'wallpaper-11.jpg', title: 'Refined Detailing',        category: 'Textures',       blurb: 'Fine detailing across a full wall run.' },
  { img: 'wallpaper-12.jpg', title: 'Custom Print Feature',     category: 'Murals',         blurb: 'A custom print sized to the wall exactly.' },
];

/* Render into any element with [data-gallery]. Optional attributes:
     data-gallery-filter="Murals"   -> only that category
     data-gallery-limit="6"         -> cap the number of tiles            */
window.renderGalleries = function renderGalleries() {
  document.querySelectorAll('[data-gallery]').forEach(function (host) {
    const filter = host.getAttribute('data-gallery-filter');
    const limit = parseInt(host.getAttribute('data-gallery-limit') || '0', 10);
    let items = GALLERY_ITEMS.slice();
    if (filter) items = items.filter(function (i) { return i.category === filter; });
    if (limit > 0) items = items.slice(0, limit);

    host.innerHTML = items.map(function (item, idx) {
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

  // Re-observe freshly-added reveal elements
  const obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('[data-gallery] .reveal').forEach(function (el) { obs.observe(el); });
};
