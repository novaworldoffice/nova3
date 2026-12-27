# ROAST & ROOT — Design Strategy

Status: recommended direction, awaiting Iliya's approval before implementation. Evidence base: `RESEARCH.md`, `COMPETITIVE_ANALYSIS.md`.

> **Clarification 2026-12-26:** Iliya clarified glassmorphism is only a small decorative detail (at most one or two small elements), never the main style. The 80/20 matte/glass ratio and glass-forward component notes below are superseded by `APPROVED_DESIGN_SPEC.md`, which is authoritative where documents conflict. Main surfaces are solid, warm, and clean.

## Brand personality
Warm, calm, confident, quietly luxurious. A slow morning, art-directed. Not austere (Blue Bottle/Stereoscope), not loud (Stumptown), not rebellious (Onyx). Voice: short declarative lines, serif italic accent word, ✳ as punctuation. Example register: "Find your perfect cup *of coffee.*" / "Less rush. More ritual."

## Three visual concepts

### Concept 1 — "Golden Hour Editorial" (recommended)
- **Identity:** cream editorial canvas, espresso ink, caramel/gold accents, cinematic warm photography, one oversized Playfair/Fraunces serif moment per section, hairline rules, rationed frosted-glass floating layers (nav, hero card, drawer).
- **Strengths:** directly matches Iliya's brief; open competitive lane (warm + calm); builds on existing project tokens; glass differentiates without dominating; responsive-friendly.
- **Weaknesses:** requires excellent photography choices; cream-on-cream needs disciplined contrast checks.
- **Imagery:** golden-hour pour shots, beans/hands/steam close-ups, café interiors with warm wood; square product crops on pale warm grounds.
- **Glass:** floating layers only (~20% of surfaces), warm-tinted frost.
- **First impression:** a magazine cover that happens to sell coffee.

### Concept 2 — "Dark Roast Cinema"
- **Identity:** near-black espresso backgrounds throughout, glowing caramel/gold type and light leaks, full-bleed moody photography, dark glass panels.
- **Strengths:** dramatic, memorable, glass reads beautifully on dark.
- **Weaknesses:** product discovery and long reading suffer; warmth can turn heavy; harder contrast/typography balance; further from existing project; risks nightclub rather than morning ritual.
- **Imagery:** chiaroscuro brew shots, steam against black.
- **Glass:** dark frost panels, gold hairlines.
- **First impression:** a film poster — striking, but tiring over a full page.

### Concept 3 — "Botanical Root Lab"
- **Identity:** Stereoscope-like monochrome restraint plus botanical diagrams (root systems, altitude charts), numbered coffees, laboratory labels, minimal color.
- **Strengths:** conceptually distinctive; strong portfolio story; cheap to keep performant.
- **Weaknesses:** emotionally cool, conflicts with warm cinematic brief; CTA clarity risk (Stereoscope's weakness); discards existing warm direction.
- **Imagery:** halftone/diagram treatments, specimen-style product renders.
- **Glass:** minimal, clear lab-glass panels.
- **First impression:** a design museum exhibit — admired, not craved.

### Selection
**Concept 1, Golden Hour Editorial**, with one dark cinematic section borrowed from Concept 2 (ritual/featured) for rhythm, and numbered chapters borrowed from Concept 3/Delta/Jazean (01 Root, 02 Roast, 03 Ritual). Rationale: strongest overall design quality for the brief — warmth, readability, product clarity, differentiation via glass, and continuity with the existing codebase. Not chosen for effect count; it uses the fewest effects of the three.

## Design system

### Color palette (tokens)
- `--cream: #f5efe5` page canvas; `--cream-light: #fbf8f2` raised matte surface
- `--espresso: #35251c` primary ink/dark surface; `--espresso-deep: #241811` dark section
- `--coffee: #624632` secondary ink; `--caramel: #b88960` accent; `--gold: #c9a15a` sparing highlight
- `--muted: #7d6a58` (darkened from current `#988575` for ≥4.5:1 on cream — verify in implementation)
- `--line: rgba(81,57,40,0.14)` hairlines
- Glass light: `rgba(255,250,242,0.62)`; glass dark: `rgba(36,24,17,0.52)`; glass border `rgba(255,255,255,0.65)` / gold hairline variant
- Rule: one accent family (caramel→gold). No second hue. Seasonal color, if ever, stays inside photography.

### Typography
- Display: Playfair Display (existing) *or* Fraunces variable (warmer, optical sizing, wonk axis) — decision at implementation start; either pairs with DM Sans. Recommendation: test Fraunces for headlines, keep DM Sans for UI/body to limit change.
- Scale (fluid `clamp`): display 56–92px, H2 40–64px, H3 20–28px, body 15–17px, label/eyebrow 10–11px uppercase letterspaced, caption 12–13px. Minimum body/UI text 12px; no 9px functional text.
- Serif italic accent word in caramel per headline (existing device — keep, ration to one per headline).
- Load via `<link>` + preconnect, `font-display: swap`, only used weights.

### Spacing & layout
- 8px spacing scale; section padding 96–140px desktop, 64–80px mobile.
- Max content width ~1280px; editorial asymmetry via offset grid spans, left-rail headings (Verve), hairline dividers (Stereoscope).
- Alternating rhythm: cream → cream-light → dark espresso (ritual) → cream → espresso footer.
- Breakpoints: design at 1440 / 1024 / 768 / 390 / 320; container queries for product cards where useful.

### Image direction
- Warm, shallow depth of field, golden-hour light; hands, steam, pour, beans, wood, ceramic. No generic latte-art-on-white stock clichés without art direction.
- Hero: one cinematic image, eager + fetchpriority high, responsive srcset.
- Products: square crops, pale warm grounds, consistent angle/light so the grid reads as a system; badge + tag on image.
- Story: one full-bleed or large offset editorial image + glass philosophy card.
- All images: aspect-ratio frames, alt text that describes content, lazy below fold.

### Glassmorphism strategy
- Glass only for floating layers: sticky nav, hero card, story card, bag drawer, sticky filter bar, quick-add bar.
- Recipe: fill above + `backdrop-filter: blur(16px) saturate(1.3)` (+ `-webkit-` prefix), 1px light border, inner top highlight, warm soft shadow, radius 18–28px.
- Max 2–3 blurred surfaces per viewport; never animate blur; `@supports` solid fallback; contrast tested at backdrop extremes.
- Matte solid surfaces carry ~80% of the design.

### Animation principles
- Motion explains hierarchy: fade+rise reveals (IntersectionObserver, once), hover lift/image scale, drawer slide, marquee slow loop, subtle hero float.
- Transform/opacity only; 200–600ms; ease-out cubic; stagger ≤80ms.
- Optional `@supports` scroll-driven parallax on hero/story images (progressive enhancement only).
- `prefers-reduced-motion`: no marquee movement, no parallax, instant state changes.
- No animation library initially (CSS + IntersectionObserver suffice; Motion remains a documented fallback option).

### Buttons & interactions
- Primary: espresso pill/rectangle, cream text, arrow icon, hover caramel shift + 2px lift.
- Secondary: text link with underline-grow + ↗.
- Quick-add: circular glass/espresso "+" on image, expands to "Add" on hover (desktop), always tappable ≥44px on touch.
- Filters: pill group, active = espresso fill + weight change (not color alone), counts shown.
- Focus: 2px caramel/espresso outline, offset 3px, visible on cream and dark.

### Product card direction
Badge/tag → image (square, hover scale + quick-add) → category label → name (serif) → two-word taste promise → tasting notes → roast slider (5 dots/segment) → price + add. 6–8 fictional products across Blends / Single Origin / Decaf (+ Seasonal if data supports). Card itself matte; glass only on tag/quick-add overlays.

### Navigation direction
Announcement bar (espresso, one line, dismissible not required) → sticky frosted-glass header: brand left, visible links center (Collection, Story, Ritual, Journal/Newsletter), bag right with count. Mobile: hamburger → cream panel, large serif links, Escape/close, focus management. `scroll-padding-top` for anchors.

### Page structure (single page)
1. Announcement + glass header
2. Hero — editorial headline, cinematic image, glass ritual card, floating label, CTAs
3. Marquee (slow, pausable under reduced-motion)
4. Collection — filters, product grid, discovery note
5. Story — 01 Root / 02 Roast chapters, editorial image + glass card
6. Ritual — dark cinematic section, 03 Ritual, brew method/time cards
7. Newsletter — validation, inline error, aria-live success
8. Footer — brand, links, social placeholders, copyright, back-to-top
9. Bag drawer — quantities, remove, subtotal, portfolio disclaimer

### Responsive principles
- Mobile is a recomposition, not a shrink: hero stacks with glass card overlapping image bottom; product grid 2-col → 1-col at 320–390 if card data needs room; left rails become top headings; nav collapses; tap targets ≥44px; no horizontal scroll at 320px.
- Test widths: 1440, 1024, 768, 430, 390, 320.

### Accessibility commitments
WCAG 2.2 AA: contrast ≥4.5:1 body / ≥3:1 large & UI, visible unobscured focus, semantic landmarks, labelled controls, aria-expanded/controls, Escape closes overlays, focus return, reduced-motion support, alt text, no color-only state.
