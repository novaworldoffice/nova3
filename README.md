# ROAST & ROOT — Specialty Coffee Website

A warm, welcoming single-page website for **ROAST & ROOT**, a fictional premium
specialty-coffee brand. This is a **portfolio / design-showcase project**: the
products, prices, and shopping bag are demonstrations only. There is no real
checkout, payment, inventory, or email service behind it.

## What it includes

- Editorial hero with layered warm photography and one small translucent label
  (the only glass detail on the page — everything else is solid, warm surfaces)
- Fully bilingual English / Persian experience: language switcher in the
  header, natural Persian copywriting (not literal translation), full RTL
  layout with the Vazirmatn typeface, Persian number/price formatting, and
  the chosen language remembered between visits
- Coffee collection: 12 fictional coffees (blends, single origins, filter,
  decaf), category filters with counts, descriptions, tasting notes,
  roast/bitterness/body indicators, prices, add-to-bag
- Product search (header icon): live results in English or Persian, matching
  names, flavours, origins, categories and characteristics; selecting a
  result scrolls to and highlights the product
- Smart Coffee Finder: choose your preferred bitterness (Very Mild → Very
  Bold) and get the three closest-matching coffees, explained in both
  languages — based on each coffee's measured bitterness, not its roast
- Optional Christmas mode (tree toggle in the header, off by default,
  remembered between visits): gentle snowfall, string lights under the
  header, and muted green/red accents that keep the warm cream identity;
  respects reduced-motion settings
- Working demonstration shopping bag: quantities, remove, subtotal,
  free-shipping hint, empty state, keyboard support (Escape, focus trap)
- Brand story of founder Elias in chapters (01 The Root · 02 The Roast)
  and a dark
  "03 The Ritual" brew-guide section
- Newsletter form with inline validation and success message (demo only)
- Contact section (English/Persian) addressed to
  **novaworld.office@gmail.com**: the form validates inline, then opens the
  visitor's own mail app with the message prefilled (a `mailto:` hand-off —
  there is no backend, so nothing is sent or stored by the website itself);
  a direct email link and a "write via Gmail" link are also provided
- Responsive layout for desktop, tablet, and mobile; reduced-motion support;
  WCAG AA contrast; visible focus states

## How to view it (no coding needed)

If someone sent you this folder as a ZIP, the easiest way to see the site is to
ask whoever built it for a preview link. To run it on your own computer you
need [Node.js](https://nodejs.org) installed once, then:

1. Unzip the folder.
2. Open a terminal inside the unzipped folder.
3. Run `npm install` (first time only).
4. Run `npm run dev` and open the address it prints (usually
   http://localhost:5173).

To create the final production files, run `npm run build`; to preview that
production build, run `npm run preview`.

## Tech

React 19 + TypeScript + Vite, plain CSS with design tokens
(`src/styles/tokens.css`). No animation or state libraries — reveals use
IntersectionObserver, the bag uses React context + reducer.

## Images & fonts

Photography is loaded from [Unsplash](https://images.unsplash.com) (free to
use under the Unsplash License; credit to the respective photographers via
Unsplash). Fonts: Playfair Display + DM Sans (English) and Vazirmatn (Persian) via Google Fonts. An internet
connection is needed for images and fonts to load.

## Design documents

The research and approved design specification that guided this build are in
the `docs/` folder included with the delivery ZIP.
