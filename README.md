# Wallpaper Sydney — website

A static wallpaper **display & showroom gallery**. No online sales, no prices, no cart —
every enquiry is routed to **Bruce**. Built as plain HTML/CSS/JS so it deploys instantly on
Netlify and is easy to change later.

## How the site is organised

```
/                      Home                    index.html
/collections/          Designs grouped by style
/gallery/              Full gallery grid
/murals/               Custom murals
/showroom/             Showroom + both addresses
/about/                About Wallpaper Sydney
/faq/                  FAQ (answered as Wallpaper Sydney)
/contact/              Contact + enquiry form (routes to Bruce)

/assets/css/style.css  All styling (one file)
/assets/js/site.js     >>> SITE CONFIG <<< header, footer, logo, contact details
/assets/js/data.js     >>> GALLERY ITEMS <<< the photos shown on the site
/assets/img/gallery/   The optimised photos (~500KB each)
/scripts/optimize-images.cjs   Re-usable photo optimiser
```

## The two files you'll edit most

### 1. Change contact details, addresses or the menu → `assets/js/site.js`

Everything below lives in one `SITE` object and updates **every page** at once:

- Company name
- Office phone: `(+61) 02 7264 1208`
- Bruce's phone / email
- Head office address: `1503/1 Mahogany Avenue, Macquarie Park NSW 2113`
- Showroom address: `1 Vinegar Hill Road, Kellyville Ridge NSW`
- The navigation menu (add/remove/reorder links)

### 2. Add or change photos → `assets/js/data.js`

Each photo is one line in the `GALLERY_ITEMS` list with a title, a `category`, and a short blurb.
**No price fields exist** — the site is display-only by design.

To add a new photo:

1. Drop your image into `assets/img/gallery/` (keep it around 500KB — see below).
2. Add an entry to `GALLERY_ITEMS`, e.g.
   ```js
   { img: 'wallpaper-13.jpg', title: 'New Design', category: 'Feature Walls', blurb: 'Short description.' },
   ```

Categories currently in use: `Feature Walls`, `Living Spaces`, `Textures`, `Classic`,
`Botanical`, `Murals`. Add new categories freely — to give a category its own section on the
Collections page, copy one of the `<section>` blocks in `collections/index.html` and change the
`data-gallery-filter` value.

## Optimising photos to ~500KB

Large photos are compressed with the included script (uses `sharp`):

```bash
# put originals somewhere, adjust the MAP in the script, then:
node scripts/optimize-images.cjs
```

It resizes to max 1800px wide and tunes JPEG quality so each file lands near 500KB.

## The logo

The logo is an inline SVG wordmark defined in `assets/js/site.js` (`logoMarkup`). It appears
top-left on every page and always links back to the home page. Because it's inline SVG it
recolours automatically for the light header and the dark footer.

## Enquiry form

`/contact/` uses a **Netlify Form** named `enquiry`. Submissions appear in the Netlify dashboard
under *Forms*. It is an enquiry form only — it never processes payments or orders.

## Deploying

No build command is needed. Push the repo / let Netlify deploy; it serves the static files and
detects the form automatically.
