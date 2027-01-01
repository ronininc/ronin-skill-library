# Warped Grid

Back to [SKILL.md](../SKILL.md).

## What the visitor sees and does

Behind the hero content lies a calm wireframe grid — graph paper for the whole section. As the visitor moves the pointer, the grid bends toward it: lines curve down into a gravity well centered on the cursor, as if the page were a rubber sheet and the pointer a weight resting on it. The well pulses gently — a slow breathing in the depth — and follows the hand around the hero. Move fast and the sheet ripples; stop and it slowly flattens, never quite still.

## Interaction mechanics

- Every grid vertex is displaced by the pointer's gravity: displacement falls off with distance, pulling vertices toward (or pushing them away from) the cursor in the plane, with a simulated z-depth shown as line brightening.
- A global pulse term (a slow sine, optionally synced across the grid as a traveling wave) keeps the sheet alive at rest.
- Velocity matters: a fast-moving pointer stretches the well into a comet shape; a resting pointer makes a round, deep well.

## Implementation approach

- Canvas 2D is workable for coarse grids; WebGL line strips or a shader-displaced plane is better for fine ones.
- Practical approach: a plane geometry subdivided into a grid, vertex shader displaces each vertex by the gravity function of the pointer uniform plus the pulse term; draw as wireframe.
- Smooth the pointer position (lerp toward the real cursor each frame) so the well glides instead of snapping — the lag is the physics.
- Keep hero text and controls in the DOM above the canvas; the grid is atmosphere, never content.

## Performance and mobile cautions

- Grid resolution is the cost dial: ~40 × 25 vertices is plenty; more buys nothing visually.
- On touch devices, drive the well from scroll position or a slow autonomous path instead of a pointer that isn't there — or let the grid rest with only the pulse.
- Fallback: a static faint grid background image (or plain background) for reduced-motion and low-power visitors.

## When to use it

Tech, engineering, data, and systems brands — anywhere "we bend hard problems toward you" is the message and a subtle living background suits the hero. It is a backdrop, not a feature: if visitors notice the grid more than the headline, turn the depth and brightness down.
