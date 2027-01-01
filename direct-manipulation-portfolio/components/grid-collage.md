# Grid Collage

Back to [SKILL.md](../SKILL.md).

## What the visitor sees and does

A portrait — a face, a product, a cover — is cut into a grid of square tiles, like a mosaic. The tiles don't sit still: every so often one flips over, playing-card style, and its back shows a *different* design — another work, a pattern, a color field. Flips ripple across the grid in loose waves; over time the portrait becomes a shifting collage of the whole portfolio, then flips back toward the original image. The visitor can also click a tile to flip it on demand.

## Interaction mechanics

- Each tile is two-faced: front = its slice of the portrait, back = one of a pool of alternate designs.
- An ambient scheduler flips tiles in small clusters with staggered timing — never all at once, never on a rigid metronome. Randomness with taste: bursts, pauses, the occasional single flip.
- A flipped tile stays flipped for a while, then flips back. At any moment most tiles show the portrait, so the image stays recognizable while the collage breathes.
- Pointer hover can tilt the tile under the cursor slightly, inviting the click-flip.

## Implementation approach

- DOM grid of tile elements, each with a 3D flip structure (inner element rotating on Y, two faces with `backface-visibility: hidden`).
- The portrait faces use one image with per-tile `background-position` offsets — one asset, N windows into it. Backs draw from a small set of alternate images, also background-positioned or full-tile.
- The scheduler is a timer that picks clusters (random tile + a few neighbors) and toggles their flip class with per-tile transition delays for the wave feel.
- Keep tile count modest (e.g. 6 × 6 to 10 × 10): enough to read as a mosaic, few enough that each flip is an event.

## Performance and mobile cautions

- 3D transforms on dozens of tiles are cheap; the cost is image weight. Use one sprite-style image per face set, right-sized.
- Pause the scheduler when the grid is off-screen (IntersectionObserver) and when the tab is hidden.
- Fallback: a static grid showing the portrait, or the portrait whole, for reduced-motion visitors — the flip is garnish, the image is the content.

## When to use it

Portraits of people with many sides to show — artists, designers, founders — where the flip-backs are genuinely other works, not filler. Also strong for product grids where each tile's back is a sibling product. Wrong when the portrait must stay pristine (formal corporate headshots) or when the alternate designs are weak; every back face is on stage eventually.
