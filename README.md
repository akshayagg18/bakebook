# BakeBook Bakery — website

A scroll-driven single-page site for BakeBook Bakery (Rishabh Vihar, Anand Vihar, Delhi).
The opening is a short film you scrub with your own scroll — a BakeBook box slides in,
opens, and two sauces pour over Dutch mini pancakes — followed by editorial sections
for everything else the bakery makes.

## Run it

```bash
npm install
npm run dev        # local dev server (http://localhost:5173)
npm run build      # production build → dist/
npm run preview    # preview the production build
```

## How the menu works (important)

**There is intentionally no menu page and there are no prices anywhere in the code.**
Prices, specials and availability change too often to live in a website. The site
sends visitors to the places the menu actually lives:

- **Zomato** — the "See the menu on Zomato" button links to the live listing
- **The counter / phone** — the site's "Call us" buttons

Keep the Zomato listing current and the website never needs a code change or
redeploy for menu updates. The Zomato URL lives in `src/data/business.js`.

Slow-changing business facts (address, phone, email, Instagram handle, category
descriptions, gallery captions) live in one file: `src/data/business.js`.

## The scroll film

- Source frames: `reference/frames/` (296 PNGs, 1920×1080, not shipped)
- Web frames: `public/film/` — 148 WebP frames (~4 MB total), built by
  `node tools/build-film.mjs` (uses sharp; adjust WIDTH/QUALITY/STEP there)
- Player: `src/sections/Film.jsx` — a pinned `<canvas>` scrubbed by scroll,
  with progressive frame loading (coarse pass first, then fills in)
- Users with `prefers-reduced-motion` get a static hero instead of the film

## Structure

```
src/
  data/business.js      stable business facts (no prices!)
  components/           Nav, Footer, BookmarkRibbon (scroll-progress ribbon)
  sections/             Film, World, Cakes, TheMenu, Visit
  styles/               tokens.css (design tokens), global.css, reset.css
```
