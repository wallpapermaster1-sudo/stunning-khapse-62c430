/* ============================================================================
   Wallpaper Sydney — site configuration (SINGLE SOURCE OF TRUTH)
   ----------------------------------------------------------------------------
   Edit the SITE object to update the company name, office contact, and
   addresses everywhere at once. The header (with logo) and footer are injected
   into every page, so the logo always sits top-left and links to the home page.
   ============================================================================ */

const SITE = {
  name: 'Wallpaper Sydney',
  tagline: 'Sydney Wallpaper Display Showroom',

  // Office / general enquiries
  office: { label: '(+61) 02 7264 1208', tel: '+61272641208' },

  // Product-inquiry representative — all product questions go to Bruce
  contact: {
    name: 'Bruce',
    role: 'Product Inquiries',
    phoneLabel: '(+61) 0413 547 040',
    tel: '+61413547040',
    email: 'wallpapermaster1@gmail.com',
  },

  // Head office / postal address (shown in the footer)
  officeAddress: {
    line1: '1503/1 Mahogany Avenue',
    line2: 'Macquarie Park, NSW 2113',
  },

  // Wallpaper display showroom
  showroomAddress: {
    line1: '1 Vinegar Hill Road',
    line2: 'Kellyville Ridge, NSW 2155',
  },

  // Top navigation (single main page uses in-page anchors)
  nav: [
    { label: 'Collections', href: '#collections' },
    { label: 'Showroom', href: '#showroom' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Inquiries', href: '#inquiries' },
    { label: 'Contact', href: '#contact' },
  ],
};

/* ---------------------------------------------------------------------------
   Logo — inline SVG wordmark so it inherits colour on light & dark backgrounds.
   Always links to the home page.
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

function renderHeader() {
  const links = SITE.nav.map(function (i) {
    return `<li><a href="${i.href}">${i.label}</a></li>`;
  }).join('');
  return `
  <div class="topbar">
    Display &amp; showroom only &mdash; we do not sell online.
    Enquiries: <a href="tel:${SITE.office.tel}">${SITE.office.label}</a>
  </div>
  <nav class="site-nav" aria-label="Main navigation">
    ${logoMarkup('nav-brand')}
    <ul class="nav-menu" role="list">${links}</ul>
    <a href="tel:${SITE.office.tel}" class="nav-cta">${SITE.office.label}</a>
    <button class="nav-hamburger" aria-label="Toggle menu" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </nav>
  <div class="mobile-overlay" id="mobileMenu" role="dialog" aria-label="Navigation menu">
    ${SITE.nav.map(function (i) { return `<a href="${i.href}">${i.label}</a>`; }).join('')}
    <a href="tel:${SITE.office.tel}">${SITE.office.label}</a>
  </div>`;
}

function renderFooter() {
  const o = SITE.office, c = SITE.contact, oa = SITE.officeAddress, sa = SITE.showroomAddress;
  return `
  <footer class="site-footer" id="contact">
    <div class="footer-inner">
      <div class="footer-grid">
        <div class="footer-brand">
          ${logoMarkup('footer-brand-logo')}
          <p>A Sydney wallpaper display showroom and gallery. We showcase our designs in person &mdash;
             we do not sell online. Come and see the collection.</p>
        </div>
        <div class="footer-col footer-col--addr">
          <h4>Head Office</h4>
          <p>${oa.line1}<br>${oa.line2}</p>
        </div>
        <div class="footer-col footer-col--addr">
          <h4>Display Showroom</h4>
          <p>${sa.line1}<br>${sa.line2}</p>
        </div>
        <div class="footer-col footer-col--contact">
          <h4>Enquiries</h4>
          <p class="footer-label">Office</p>
          <p class="footer-office"><a href="tel:${o.tel}">${o.label}</a></p>
          <p class="footer-label" style="margin-top:16px;">${c.role} &mdash; ${c.name}</p>
          <p class="footer-office"><a href="tel:${c.tel}">${c.phoneLabel}</a></p>
          <p class="footer-office"><a href="mailto:${c.email}">${c.email}</a></p>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; <span id="footer-year"></span> ${SITE.name}. Display &amp; showroom only &mdash; no online sales.</span>
        <span>${c.name}: <a href="tel:${c.tel}">${c.phoneLabel}</a> &middot; <a href="mailto:${c.email}">${c.email}</a></span>
      </div>
    </div>
  </footer>`;
}

/* --------------------------------------------------------------------------- */
function initSite() {
  const h = document.querySelector('[data-site-header]');
  const f = document.querySelector('[data-site-footer]');
  if (h) h.innerHTML = renderHeader();
  if (f) f.innerHTML = renderFooter();

  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Inline tokens, e.g. <span data-site="office.label"></span>
  document.querySelectorAll('[data-site]').forEach(function (el) {
    const parts = el.getAttribute('data-site').split('.');
    let val = SITE;
    parts.forEach(function (k) { val = val && val[k]; });
    if (typeof val === 'string') el.textContent = val;
  });

  // Address tokens
  document.querySelectorAll('[data-addr="showroom"]').forEach(function (el) {
    el.innerHTML = SITE.showroomAddress.line1 + '<br>' + SITE.showroomAddress.line2;
  });
  document.querySelectorAll('[data-addr="office"]').forEach(function (el) {
    el.innerHTML = SITE.officeAddress.line1 + '<br>' + SITE.officeAddress.line2;
  });

  // Mobile menu
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      const open = mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('active');
      hamburger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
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
  if (nav) window.addEventListener('scroll', function () {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  // Reveal animations
  const obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(function (el) { obs.observe(el); });

  // FAQ accordion
  document.querySelectorAll('.faq-trigger').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const item = btn.closest('.faq-item');
      const open = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (el) { el.classList.remove('open'); });
      if (!open) item.classList.add('open');
      btn.setAttribute('aria-expanded', String(!open));
    });
  });
}

document.addEventListener('DOMContentLoaded', initSite);
