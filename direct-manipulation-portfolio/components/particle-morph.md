# Particle Morph

Back to [SKILL.md](../SKILL.md).

## What the visitor sees and does

A sculpture — say a bust, a logo, a product silhouette — stands on the page, visibly made of thousands of fine particles holding a shape. As the visitor scrolls, the sculpture bursts apart: particles scatter outward into a loose cloud, drift, then regroup mid-scroll into a *different* shape (a second product, a word, the next section's emblem). Scrolling back reverses it. The scroll bar becomes a morph dial.

## Interaction mechanics

- Every particle owns two (or more) home positions: its place in shape A and its place in shape B, plus a personal scatter offset.
- Scroll progress maps to a morph parameter in three phases: hold A → burst (particles push outward along their scatter vectors, eased by scroll velocity) → converge on B.
- Per-particle stagger (a random or position-based delay) keeps the burst organic instead of lockstep.

## Implementation approach

- WebGL points with a custom shader is the practical route; tens of thousands of points are cheap as GPU buffers, impossible as DOM nodes.
- Bake the shapes into position buffers: sample points on a 3D model's surface, or sample a 2D image's bright pixels for a flat variant. Store A positions, B positions, and scatter vectors as vertex attributes.
- A single uniform (morph progress) drives the shader: position = mix(A, scatter, burstCurve) then mix toward B, computed per-particle with its stagger offset. The CPU only updates one uniform per scroll frame.
- Add slight idle drift (a sine wobble per particle) so the sculpture feels alive at rest.

## Performance and mobile cautions

- Particle count scales with device: query the GPU tier / device memory where available and pick a count (e.g. 30k desktop, 6k mobile) before creating buffers.
- Keep the canvas sized to its section, and pause rendering when the section is off-screen (IntersectionObserver).
- Fallback: a crossfade between two static images of the shapes for reduced-motion and low-power visitors — the story (A becomes B) survives without the particles.

## When to use it

Brand marks, product lines with two hero objects, and section bridges where one idea literally turns into another. Needs shapes that read at low resolution — silhouettes, not detailed faces. Avoid when the page must communicate quickly; the morph asks the visitor to spend scroll time on it.
