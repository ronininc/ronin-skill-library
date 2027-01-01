# Floral Scramble

Back to [SKILL.md](../SKILL.md).

## What the visitor sees and does

A big headline sits on the page, and layered over and around the letters is a arrangement of flowers — petals, stems, blossoms tucked against the type like a magazine cover. As the visitor moves the pointer toward the headline, the flowers scatter: they push away from the cursor, tumble, and drift, clearing off the words. Move away and they slowly settle back toward their arranged positions. The headline is revealed by the visitor's own hand.

## Interaction mechanics

- Each flower is a free element with a home position (its place in the arrangement), a current position, and a velocity.
- The pointer is a repulsor: flowers within its radius get a push away from it, scaled by proximity and pointer speed — a fast sweep scatters widely, a slow approach nudges.
- Springs pull each flower back home with soft damping, so the arrangement re-forms when left alone. Flowers also rotate slightly as they move, like petals in a breeze.

## Implementation approach

- DOM elements with transforms are fine up to a few dozen flowers; beyond that, draw the flowers as sprites on a canvas.
- A tiny per-flower physics loop (position, velocity, spring-to-home, pointer repulsion, damping) in `requestAnimationFrame` — a few lines each, no library needed.
- Randomize each flower's spring stiffness and rotation response slightly so the arrangement feels grown, not stamped.
- Keep the headline as real text underneath (accessible, selectable); the flowers are a decorative layer with `pointer-events: none` so they never block reading or clicking.

## Performance and mobile cautions

- Prefer individual flower image assets (small, transparent PNG/WebP or inline SVG shapes) over one big layered image — they need to move independently.
- On touch devices there is no wandering cursor; trigger a gentle scatter on tap or on scroll-into-view instead, or skip straight to the settled arrangement.
- Fallback: the static arrangement as a single composed image over the headline for reduced-motion and low-power visitors.

## When to use it

Editorial, beauty, wedding, and lifestyle headlines — anywhere floral decoration is the brand and the reveal of the words is a small delight. The flowers must match the content; on a technical or industrial page the same mechanic wants different scatter objects (leaves, sparks, paper) or a different component entirely.
