# Dot-Matrix Reveal

Back to [SKILL.md](../SKILL.md).

## What the visitor sees and does

The hero opens as a field of glowing dots — a loose constellation with no picture in it. As the page loads (or as the visitor scrolls the hero into view), the dots brighten, dim, and resize until the field resolves into a photograph: in the reel's example, a crescent moon pendant emerging from the dot field. The visitor mostly watches; moving the pointer through the field can stir the dots locally, like passing a hand through fireflies, and the image re-settles behind it.

## Interaction mechanics

- Each dot maps to one sample point of the target image. Its brightness, size, and glow are driven by the luminance (and optionally hue) of the image at that point.
- A reveal progress value (0 → 1) sweeps the field: dots far from their target appearance shimmer randomly; as progress passes them they lock to their sampled values, so the picture "develops" out of noise.
- Pointer proximity adds a local disturbance — dots near the cursor brighten or drift a few pixels and relax back when the cursor leaves.

## Implementation approach

- Canvas 2D is enough for moderate dot counts (a few thousand); use WebGL points when the grid is dense.
- Precompute the sample grid once: draw the source image to an offscreen canvas at grid resolution, read the pixels, store per-dot target radius/alpha/color.
- Animate with `requestAnimationFrame`: ease the global reveal progress, add per-dot noise scaled by `(1 - progress)`, and lerp each dot's current radius toward its target.
- Pointer disturbance: keep the pointer position in the render loop, add a radial falloff boost to dots within a radius.

## Performance and mobile cautions

- Dot count is the whole cost. Cap the grid (e.g. ~120 × 80 on desktop, far fewer on mobile) and scale dot spacing to viewport width.
- Precompute samples once; never read pixels per frame.
- Fallback: render the finished image as a plain `<img>` — reduced-motion and low-power visitors should just see the photograph.

## When to use it

Hero images with strong luminance contrast (jewelry, product shots, portraits against dark backgrounds) where a slow "developing" reveal fits the brand mood. Wrong for text-heavy heroes or images whose detail lives in fine color differences the dot grid will throw away.
