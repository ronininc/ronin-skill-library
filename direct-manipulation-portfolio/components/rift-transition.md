# Rift Transition

Back to [SKILL.md](../SKILL.md).

## What the visitor sees and does

The visitor scrolls to the end of a section and the page doesn't simply slide — the current section collapses: its content squeezes and fractures into thin vertical cracks of pixels, which tear wider like a rift opening, and through the widening cracks the *next* section is already visible. The rift swallows the old page and the visitor lands inside the new one. Scrolling is the only control; the tearing is driven by scroll progress.

## Interaction mechanics

- A transition zone is pinned while scroll progress runs 0 → 1 across it.
- The outgoing section is sliced into vertical strips. As progress increases, strips compress toward crack lines, skew, and drop away — the section appears to collapse into the cracks.
- The incoming section sits underneath, revealed as the cracks widen; near the end the strips vanish and the new section takes the full frame.

## Implementation approach

- The robust route is a WebGL shader over two textures: render (or screenshot-equivalent) the outgoing and incoming sections as textures, then in the fragment shader, slice the frame into columns and displace/sample according to a crack pattern driven by the progress uniform.
- Cheaper DOM variant: duplicate the outgoing section into N vertical strip elements, each with `background-position` offset (for image content) or `clip-path` slices, and transform the strips with scroll progress. Works for hero sections; gets heavy with complex live DOM.
- A noise texture generates the crack pattern so tears look organic, not like a venetian blind; threshold the noise by progress so cracks grow as the visitor scrolls.
- Pin the zone with `position: sticky` and a tall scroll parent so progress maps cleanly to scroll position.

## Performance and mobile cautions

- The WebGL route needs both sections as textures — capturing live DOM to texture is the fragile part; prefer it for designed hero-to-hero transitions where both frames are known images or simple layouts.
- Limit strip counts and texture sizes; a full-viewport shader at devicePixelRatio 2+ is a real GPU load on phones.
- Fallback: a plain crossfade or standard scroll for reduced-motion and low-power visitors — the rift is decoration on a navigation that must still work without it.

## When to use it

Chapter breaks in a story-driven page — portfolio case studies, product narratives — where two worlds meet and the tear itself means something (before/after, old/new, outside/inside). Never between sections the visitor needs to move between quickly or repeatedly; a transition you must sit through on every pass becomes a toll.
