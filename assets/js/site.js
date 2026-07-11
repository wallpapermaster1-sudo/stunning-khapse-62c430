/* ============================================================================
   Wallpaper Sydney — site configuration (SINGLE SOURCE OF TRUTH)
   ----------------------------------------------------------------------------
   To update contact details, addresses, or the navigation menu across the
   WHOLE website, edit the SITE object below. Every page reads from it.
   Product photos live in assets/img/gallery/ and are listed in data.js.
   ============================================================================ */

const SITE = {
  name: 'Wallpaper Sydney',
  tagline: 'Sydney Wallpaper Showroom & Display Gallery',

  // Office / general enquiries line
  office: { label: '(+61) 02 7264 1208', tel: '+61272641208' },

  // All product, purchase & business-collaboration enquiries go to Bruce
  contact: {
    name: 'Bruce',
    phoneLabel: '(+61) 0413 547 040',
    tel: '+61413547040',
    email: 'wallpapermaster1@gmail.com',
  },

  // Head office / postal address
  officeAddress: {
    line1: '1503/1 Mahogany Avenue',
    line2: 'Macquarie Park, NSW 2113',
  },

  // Wallpaper display showroom
  showroomAddress: {
    line1: '1 Vinegar Hill Road',
    line2: 'Kellyville Ridge, NSW',
  },

  // Core pages (shown alongside the Wallpaper mega-menu, in the "Visit"
  // column, and in the footer). The big browse taxonomy lives in
  // assets/js/categories.js.
  coreNav: [
    { label: 'Gallery', href: '/gallery/' },
    { label: 'Collections', href: '/collections/' },
    { label: 'Murals', href: '/murals/' },
    { label: 'Showroom', href: '/showroom/' },
    { label: 'About', href: '/about/' },
    { label: 'FAQ', href: '/faq/' },
    { label: 'Contact', href: '/contact/' },
  ],
};

/* ---------------------------------------------------------------------------
   Logo — inline SVG wordmark so it inherits colour on light & dark backgrounds.
   Clicking it always returns to the home page.
   --------------------------------------------------------------------------- */
function logoMarkup(extraClass) {
  return `
  <a href="/" class="brand ${extraClass || ''}" aria-label="${SITE.name} — home">
    <span class="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="1.6"
           stroke-linecap="round" stroke-linejoin="round">
        <rect x="9" y="7" width="20" height="30" rx="2.5"/>
        <path d="M29 7c6 0 6 30 0 30"/>
        <path d="M14 15h9M14 21h9M14 27h6"/>
      </svg>
    </span>
    <span class="brand-text">
      <span class="brand-line1">Wallpaper</span>
      <span class="brand-line2">Sydney</span>
    </span>
  </a>`;
}

/* ---------------------------------------------------------------------------
   Header / navigation — a mega-menu built from the category taxonomy
   (assets/js/categories.js) plus the standalone top-level links.
   --------------------------------------------------------------------------- */
function megaColumnsMarkup() {
  const groups = (window.TAXONOMY ? TAXONOMY.groups : []).map(function (g) {
    const links = g.items.map(function (label) {
      return `<li><a href="/${g.prefix}/${slugify(label)}/">${label}</a></li>`;
    }).join('');
    return `
      <div class="mega-col">
        <h4>${g.title}</h4>
        <ul class="${g.prefix === 'style' ? 'mega-list-multi' : ''}">${links}</ul>
      </div>`;
  }).join('');

  const visit = SITE.coreNav.map(function (i) {
    return `<li><a href="${i.href}">${i.label}</a></li>`;
  }).join('');

  return groups + `
      <div class="mega-col">
        <h4>Visit</h4>
        <ul>${visit}</ul>
      </div>`;
}

function topLevelLinksMarkup() {
  return (window.TAXONOMY ? TAXONOMY.topLevel : []).map(function (label) {
    return `<li><a href="/${slugify(label)}/">${label}</a></li>`;
  }).join('');
}

function renderHeader() {
  return `
  <nav class="site-nav" aria-label="Main navigation">
    ${logoMarkup('nav-brand')}
    <ul class="nav-menu" role="list">
      <li class="has-mega">
        <button class="mega-trigger" aria-expanded="false" aria-haspopup="true">
          ${window.TAXONOMY ? TAXONOMY.megaLabel : 'Wallpaper'}
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 3.5 5 6.5 8 3.5"/></svg>
        </button>
        <div class="mega-panel" role="menu">
          <div class="mega-inner">${megaColumnsMarkup()}</div>
        </div>
      </li>
      ${topLevelLinksMarkup()}
    </ul>
    <a href="/contact/" class="nav-cta">Enquire</a>
    <button class="nav-hamburger" aria-label="Toggle menu" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </nav>
  <div class="mobile-overlay" id="mobileMenu" role="dialog" aria-label="Navigation menu">
    <div class="mobile-inner">
      ${(window.TAXONOMY ? TAXONOMY.groups : []).map(function (g) {
        return `<div class="mobile-group"><h4>${g.title}</h4>` +
          g.items.map(function (l) { return `<a href="/${g.prefix}/${slugify(l)}/">${l}</a>`; }).join('') +
          `</div>`;
      }).join('')}
      <div class="mobile-group"><h4>More</h4>` +
        topLevelLinksMarkup().replace(/<li>/g, '').replace(/<\/li>/g, '') +
        SITE.coreNav.map(function (i) { return `<a href="${i.href}">${i.label}</a>`; }).join('') +
      `<a href="/contact/">Enquire</a></div>
    </div>
  </div>`;
}

/* ---------------------------------------------------------------------------
   Footer — pulls every contact detail from SITE
   --------------------------------------------------------------------------- */
function renderFooter() {
  const c = SITE.contact, o = SITE.office;
  const oa = SITE.officeAddress, sa = SITE.showroomAddress;
  const navCols = SITE.coreNav
    .map(function (i) { return `<li><a href="${i.href}">${i.label}</a></li>`; })
    .join('') +
    (window.TAXONOMY ? TAXONOMY.topLevel.map(function (label) {
      return `<li><a href="/${slugify(label)}/">${label}</a></li>`;
    }).join('') : '');

  return `
  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-grid">
        <div class="footer-brand">
          ${logoMarkup('footer-brand-logo')}
          <p>${SITE.name} is a Sydney wallpaper display showroom and gallery.
             Browse our collections in person &mdash; we showcase, we don't sell online.
             For product, purchase or collaboration enquiries, speak with ${c.name}.</p>
        </div>
        <div class="footer-col">
          <h4>Explore</h4>
          <ul>${navCols}</ul>
        </div>
        <div class="footer-col footer-col--addr">
          <h4>Head Office</h4>
          <p>${oa.line1}<br>${oa.line2}</p>
          <h4 class="mt">Display Showroom</h4>
          <p>${sa.line1}<br>${sa.line2}</p>
        </div>
        <div class="footer-col footer-col--contact">
          <h4>Enquiries</h4>
          <p class="footer-office">
            <span class="footer-label">Office</span>
            <a href="tel:${o.tel}">${o.label}</a>
          </p>
          <p class="footer-bruce-name">${c.name} &mdash; Product &amp; Sales</p>
          <ul>
            <li><a href="tel:${c.tel}">${c.phoneLabel}</a></li>
            <li><a href="mailto:${c.email}">${c.email}</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; <span id="footer-year"></span> ${SITE.name}. Display &amp; showroom only.</span>
        <span>Enquiries: ${c.name} <a href="tel:${c.tel}">${c.phoneLabel}</a></span>
      </div>
    </div>
  </footer>`;
}

/* ---------------------------------------------------------------------------
   Wire everything up on load
   --------------------------------------------------------------------------- */
function initSite() {
  const headerHost = document.querySelector('[data-site-header]');
  const footerHost = document.querySelector('[data-site-footer]');
  if (headerHost) headerHost.innerHTML = renderHeader();
  if (footerHost) footerHost.innerHTML = renderFooter();

  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Fill any inline contact tokens, e.g. <span data-site="office.label"></span>
  document.querySelectorAll('[data-site]').forEach(function (el) {
    const path = el.getAttribute('data-site').split('.');
    let val = SITE;
    path.forEach(function (k) { val = val && val[k]; });
    if (typeof val === 'string') el.textContent = val;
  });

  // Mega-menu (click / keyboard toggle; hover handled by CSS on desktop)
  const megaTrigger = document.querySelector('.mega-trigger');
  const hasMega = document.querySelector('.has-mega');
  if (megaTrigger && hasMega) {
    megaTrigger.addEventListener('click', function (e) {
      e.preventDefault();
      const open = hasMega.classList.toggle('open');
      megaTrigger.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', function (e) {
      if (!hasMega.contains(e.target)) {
        hasMega.classList.remove('open');
        megaTrigger.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { hasMega.classList.remove('open'); megaTrigger.setAttribute('aria-expanded', 'false'); }
    });
  }

  // Mobile menu
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      const isOpen = mobileMenu.classList.contains('open');
      mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('active');
      hamburger.setAttribute('aria-expanded', String(!isOpen));
      document.body.style.overflow = isOpen ? '' : 'hidden';
    });
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // Nav shadow on scroll
  const nav = document.querySelector('.site-nav');
  if (nav) {
    window.addEventListener('scroll', function () {
      nav.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  // Reveal-on-scroll animations
  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(function (el) { revealObserver.observe(el); });

  // Render galleries if a host + data are present
  if (window.renderGalleries) window.renderGalleries();
}

document.addEventListener('DOMContentLoaded', initSite);
