---
name: brand-identity-animation
description: Brand-identity animation system for websites and advertisements — logo reveals, identity-system presentations, palette/type specimens, pattern and photography grids, and mockup cascades, distilled from the @salome.business "$480 vs $5,000 branding" reel (2026-12-13). Use when Robbie wants a logo/brand animated for a site hero, an ad, a reel, or a client identity presentation, or a price-tier comparison piece.
---

# Brand Identity Animation

Distilled 2026-12-14 from @salome.business reel Dg5nR5HIrUt
("$480 branding VS $5000 branding", Atlas identity). The reel's
power is not any single effect — it is a complete identity
system presented as motion, in a fixed order, at ad pace.
This skill is that system as callable components.

## The presentation order (the distilled sequence)

1. **Hook frame** — one line of contrast on screen before any
   logo ("$480 branding vs $5,000 branding"). For Ronin work:
   the contrast is the offer (template vs bespoke, rented vs
   sovereign). Two seconds maximum.
2. **Logo formation** — the mark builds itself from geometric
   construction lines into the final form, wordmark resolving
   last. This is the signature move; everything else supports it.
3. **Ground flip** — the finished lockup shown on dark, then
   light. Proves the mark survives both.
4. **Palette specimen** — three colors maximum, named, full-bleed
   swatches sweeping in sequence. Restraint reads as premium.
5. **Type specimen** — one typeface, display/headline/body
   hierarchy animating in scale order.
6. **Pattern system** — the mark abstracted into a repeating
   pattern, applied full-frame.
7. **Photography style grid** — imagery in a strict grid showing
   the art direction, not random stock.
8. **Mockup cascade** — app icon, business card, website, social
   post, product, apparel, stage/environment. Fast cuts, each
   mockup one beat, widest shot last.
9. **End card** — lockup, one line, contact/CTA. Hold long
   enough to screenshot.

## Components (each independently callable)

- `logo-formation` — construction-lines-to-mark reveal.
  Web: SVG stroke-draw (stroke-dashoffset) + fill fade, external
  .js only (ronininc.org CSP is script-src 'self'). Video:
  same geometry rendered frame-stepped. Duration 1.2–2s,
  ease-out, no bounce — premium is calm.
- `ground-flip` — dark/light lockup crossfade with palette
  inversion, 600ms.
- `palette-sweep` — full-bleed color bands, name + hex per band.
- `type-specimen` — hierarchy scale-in, one family only.
- `pattern-field` — tiled mark abstraction, slow drift or
  static; never competing with text.
- `photo-grid` — strict grid, images mask-reveal in reading
  order, 80ms stagger.
- `mockup-cascade` — one-beat cuts across surfaces, widest last.
- `tier-compare` — the price-tier frame: two columns, same
  brand, depth of deliverables made visible. The comparison is
  shown, never argued.

## Rules

- **Motion is restrained.** Ease-out, no elastic, no spin-ins.
  The $5,000 read comes from calm geometry and whitespace, not
  effects count. If a component needs a second effect to land,
  the design underneath is weak — fix the design.
- **One identity per piece.** Palette ≤3, typeface =1, mark =1.
  The system is the product.
- **Web delivery:** external .js + CSS transforms/SVG only;
  verify with a live-browser click/scroll test against the
  served page and its headers — source reads prove nothing
  under CSP. Reduced-motion fallback: final state, no animation.
  Low-power mobile: static lockup + palette, skip cascade.
- **Ad/reel delivery:** 9:16 master, hook frame in first 2s,
  captions burned, end card held ≥1.5s. Hoid pieces obey mask
  law (rigid mask, never mouths words; Robbie's footage is
  motion reference only, never on screen).
- **Client work:** the client's mark, palette, and type only.
  Never present a client's identity with Ronin branding inside
  the piece; Ronin credit lives on the end card if contracted.
- **Proof:** every component ships with a rendered example
  (web: live page; video: exported file, hashed). A component
  described but never rendered is fixture-grade.

## Registration

CRM skill-index registration is tracked separately; this file
is the distilled source of truth until the CRM entry lands and
points back here.
