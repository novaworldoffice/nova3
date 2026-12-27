# ROAST & ROOT — Approved Design Specification

Approved direction, clarified by Iliya on 26 December 2026.
This document overrides any earlier interpretation that made glassmorphism a major part of the design, including the 80/20 matte/glass ratio in `DESIGN_STRATEGY.md`. Where documents conflict, this spec wins.

## 1. Creative direction in one sentence
A warm, welcoming, clean, modern specialty-coffee website — simple at first glance, memorable through beautiful photography, elegant typography, natural texture, balanced spacing, and cohesive detail. Not through effects.

## 2. Personality
- Warm and inviting; comfortable and sophisticated.
- Minimal but not empty.
- Elegant but not overly luxurious.
- Modern but not futuristic.
- Clean and organized; visually rich through photography and composition.
- Like a beautiful specialty coffee shop: cream walls, warm wood, ceramic, soft daylight, the smell of fresh roast implied by imagery.

Simplicity is not a lack of creativity. Creativity lives in composition, typography, image choice, rhythm, and small coffee-related details.

## 3. Color palette
Harmonious, coffee-inspired, warm and natural:
- Cream — primary page canvas (`#f5efe5` family)
- Warm ivory — raised solid surfaces (`#fbf8f2` family)
- Beige — secondary sections, image grounds, borders
- Light caramel — accents, italic headline word, hover states
- Coffee brown — secondary text, mid surfaces
- Espresso brown — primary text, dark section, footer, primary buttons
- Muted gold — small touches only: hairlines, star ✳, tiny labels, focus accents

Rules: one warm family only; no second hue; seasonal color stays inside photography; muted text must still pass WCAG AA contrast (≥4.5:1 body text) — warmth never excuses unreadable text.

## 4. Surfaces and glassmorphism (clarified)
Main surfaces are **solid, warm, and clean**: cream, ivory, beige, espresso. Soft warm shadows and hairline borders create depth.

Glassmorphism is **only a small decorative detail**:
- Permitted: at most one or two small elements on the whole page — for example a subtle translucent label/card overlapping the hero photograph, or a lightly frosted sticky header if it stays warm and quiet.
- Not permitted: glass panels everywhere, transparent product/story cards, excessive background blur, futuristic glass interface, sections as floating transparent windows, glass as the identity.
- If a glass detail ever competes with photography or typography, remove the glass.
- Existing project glass elements (hero card, story card, ritual panel, frosted header) will be re-evaluated in implementation: keep at most the hero detail in softened form; convert the rest to solid warm surfaces.

## 5. Visual language
- **Photography first:** beautiful coffee photography carries richness — pour, steam, hands, beans, ceramic, warm interiors, golden natural light, shallow depth of field. Consistent warm grading and crops so images feel like one shoot.
- **Typography:** elegant serif display (Playfair Display, or Fraunces if testing proves warmer) + clean sans (DM Sans). One caramel italic accent word per headline. Eyebrow labels in small letterspaced uppercase. Generous line-height; no tiny functional text.
- **Texture:** subtle natural texture only — paper/plaster warmth, very light grain if used at all. Nothing glossy or futuristic.
- **Shadows:** soft, warm, diffuse. Depth from overlap and spacing, not blur effects.
- **Spacing:** carefully balanced whitespace; calm section rhythm alternating cream / ivory / beige with one espresso-dark section for contrast.
- **Details:** ✳ star punctuation, roast-level dots, tasting notes, chapter numbers (01 Root · 02 Roast · 03 Ritual) used quietly, thin caramel rules.

## 6. Components
- **Header:** solid warm ivory/cream (light frost only if invisible as an effect), brand left, visible links, bag with count. Mobile menu as a solid cream panel with large serif links.
- **Hero:** editorial headline, warm cinematic photograph, clear primary/secondary CTAs, at most one small translucent decorative card/label over the photo. Welcoming first, impressive second.
- **Product cards:** simple and attractive — solid ivory card or image on beige ground, badge, name, taste promise, tasting notes, roast dots, price, clear add button. Hover: gentle lift/image scale. No transparent cards.
- **Filters:** solid pill buttons; active state espresso fill. Counts visible.
- **Story:** editorial image + solid text panel; philosophy statement as typography, not a glass window.
- **Ritual/featured:** espresso-dark solid section, warm photography, brew method/time cards on solid surfaces.
- **Newsletter:** solid beige/ivory panel, clear validation and success message.
- **Bag drawer:** solid ivory drawer, soft shadow, quantity controls, subtotal, portfolio-demo note.
- **Footer:** espresso solid, complete links and brand.

## 7. Motion
Subtle and meaningful: gentle fade/rise reveals, hover transitions, smooth drawer, slow marquee. Transform/opacity only. `prefers-reduced-motion` respected. No effect exists to show off technology.

## 8. Responsive & accessibility
Thoughtful recomposition for desktop, laptop, tablet, mobile (not a shrunken desktop). No horizontal scroll at 320px. WCAG 2.2 AA: contrast, visible focus, keyboard operation, Escape closes overlays, targets ≥44px for primary touch controls, alt text, no color-only state.

## 9. What success looks like
A visitor's first impression: "warm, calm, beautiful coffee shop." Their second: "every detail is considered." The site is remembered for cohesion and beauty — photography, type, color, spacing — with glass, if noticed at all, as a whisper.

## 10. Relationship to other documents
- `RESEARCH.md` / `COMPETITIVE_ANALYSIS.md`: evidence base, unchanged.
- `DESIGN_STRATEGY.md`: concepts and system remain useful; its glass ratio and glass-forward component notes are superseded by §4 above. Concept 1 "Golden Hour Editorial" continues in this warmer, simpler form.
- `IMPLEMENTATION_ROADMAP.md`: phases unchanged; Phase 2/3 glass tasks become solid-surface tasks per this spec.
