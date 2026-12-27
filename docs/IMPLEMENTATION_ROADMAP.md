# ROAST & ROOT — Implementation Roadmap

Status: plan only. No source files modified during research. Implementation starts after Iliya approves the design direction (`DESIGN_STRATEGY.md`, Concept 1 recommended).

## Principles
- Evolve the existing React 19 + TypeScript + Vite codebase; do not restart.
- Iliya directs by prompt/feedback; Muse handles all coding, testing, and delivery. No manual coding or VS Code work for Iliya.
- No unnecessary dependencies. Current runtime deps: react, react-dom only — keep it that way unless a phase proves a need.
- Every interactive element works; no placeholder functionality; production build passes; no console errors.

## Proposed component structure
```
src/
  main.tsx
  App.tsx                  — composition only
  index.css                — reset, tokens import, base
  styles/
    tokens.css             — color/space/type/shadow/glass variables
    base.css               — typography, buttons, links, focus, utilities
  data/
    products.ts            — Product type + fictional catalog (6–8 items)
    content.ts             — chapters, brew cards, footer links
  hooks/
    useReveal.ts           — IntersectionObserver reveal (reduced-motion aware)
    useBag.ts              — bag reducer + context
  components/
    AnnouncementBar.tsx
    Header.tsx             — glass sticky nav, mobile menu
    Hero.tsx
    Marquee.tsx
    Collection.tsx         — filters + grid
    ProductCard.tsx
    Story.tsx              — 01 Root / 02 Roast
    Ritual.tsx             — dark section, brew cards
    Newsletter.tsx
    Footer.tsx
    BagDrawer.tsx
    icons.tsx              — Arrow, Bag, Star, Plus, Close (inline SVG)
```
Component CSS: co-located `.css` per component or one organized stylesheet with section banners — decide in Phase 1; either way tokens are the single source of truth. One component per file, typed props, named exports preferred.

## Data model
```ts
type Product = {
  id: string
  name: string
  category: 'Blends' | 'Single origin' | 'Decaf'
  promise: string        // two-word taste promise, e.g. "Floral & bright"
  notes: string[]        // tasting notes
  origin: string
  roast: 1 | 2 | 3 | 4 | 5
  price: number          // EUR, demonstration only
  tag?: string
  image: string          // sized Unsplash URL; srcset built from base
  alt: string
}
type BagItem = { id: string; quantity: number }
```
Bag actions: add, remove, setQuantity, clear. Subtotal derived. Drawer open state in App/Header context.

## Phases

### Phase 0 — Approval (this research)
Deliverables: RESEARCH.md, COMPETITIVE_ANALYSIS.md, DESIGN_STRATEGY.md, IMPLEMENTATION_ROADMAP.md. Decision needed: concept + display font direction (Playfair vs Fraunces test).

### Phase 1 — Foundation refactor (no visual regression goal)
- Split App.tsx/App.css into components/tokens/data/hooks above.
- Move fonts to index.html `<link>` + preconnect; fix title/meta description/theme-color.
- Remove template assets (react.svg, vite.svg, unused hero.png) or use deliberately.
- Bag reducer with quantities; Escape/focus/aria for menu + drawer.
- Verify: build, lint, typecheck; desktop + mobile screenshots vs current.

### Phase 2 — Design system & hero
- Tokens, type scale, buttons, glass recipe + fallbacks, grain/glow backgrounds.
- Hero recomposition: cinematic image (srcset, fetchpriority), glass card, floating label, reveal choreography.
- Header glass pill/bar treatment; announcement bar polish.

### Phase 3 — Collection & bag
- Expand catalog to 6–8 products with origin/roast/promise data.
- Card redesign (matte card, glass tag/quick-add, roast slider), filter pills with counts, animated filtering (CSS transition; layout animation only if needed).
- Bag drawer: quantity steppers, remove, subtotal, empty state, demo disclaimer, focus trap-lite + return focus.

### Phase 4 — Story, ritual, newsletter, footer
- Chaptered story (01 Root / 02 Roast) with editorial image + glass card.
- Dark ritual section (03 Ritual) with brew method/time cards.
- Newsletter inline validation + aria-live success/error.
- Complete footer with links/social placeholders.

### Phase 5 — Motion, responsive, accessibility polish
- Reveal system, marquee, hover states, optional `@supports` scroll-driven parallax.
- Responsive passes at 1440/1024/768/430/390/320; 320px reflow check.
- Contrast audit (incl. glass worst-case), keyboard walkthrough, reduced-motion check, target sizes.

### Phase 6 — Performance & delivery
- Image sizing/lazy/srcset audit; font weight audit; bundle check.
- Production build; preview link if supported; downloadable ZIP of complete project.
- Summary, limitations, non-coding run instructions for Iliya.

## Technical decisions
- **Animation:** CSS transitions + IntersectionObserver. Motion (`motion/react`, formerly Framer Motion, React 19-compatible) only if layout/shared-element animation becomes necessary. No GSAP.
- **State:** React context + useReducer for bag; local state elsewhere. No Redux/Zustand.
- **Styling:** plain CSS with tokens (existing approach). No Tailwind — would churn a working stylesheet for no portfolio benefit.
- **Images:** Unsplash with per-breakpoint `w/q/auto=format` parameters + srcset/sizes; hero eager/fetchpriority, rest lazy. Document image credits/licensing note in README.
- **Fonts:** Google Fonts via link; max 2 families, limited weights, swap. Self-hosting variable fonts is a later optimization, not a launch blocker.
- **TypeScript:** strict; no `any`; product/category types as unions; derive, don't duplicate state.

## Testing strategy
- Automated: `npm run build` (tsc + vite), `npm run lint` every phase.
- Manual rendered inspection each phase: desktop + mobile widths, screenshots.
- Interaction checklist: nav anchors, mobile menu open/close/Escape, filters (each category + counts), quick-add, bag open/quantity/remove/subtotal/empty, newsletter invalid/valid, back-to-top, hover states, keyboard-only walkthrough, reduced-motion emulation.
- Accessibility: contrast spot-checks (incl. glass), focus visibility/order, 200% zoom / 320px reflow, alt text review.
- Performance: Lighthouse or equivalent on production build; targets LCP ≤2.5s, CLS ≤0.1, INP ≤200ms on throttled mobile profile; report actual numbers, never invented ones.
- Console: zero errors/warnings in production preview.

## Risks & limitations
- Photography quality/consistency from stock sources is the biggest design risk; mitigate with strict crop/light rules and a small, coherent set.
- Glass contrast over photography must be verified per placement; fill opacity may need raising.
- Backdrop-filter cost on low-end mobile: cap simultaneous blurred surfaces; test scrolling smoothness.
- Scroll-driven animations are progressive enhancement only; core experience must not depend on them.
- Fictional products/prices and demo bag must stay clearly labelled as portfolio demonstration.
- Seasonal reference observations may date quickly; evergreen patterns were prioritized.

## Priorities (if scope must shrink)
1. Hero + header glass system
2. Collection cards/filters/bag correctness
3. Story + ritual sections
4. Newsletter/footer completeness
5. Parallax/scroll-driven extras (first to cut)
