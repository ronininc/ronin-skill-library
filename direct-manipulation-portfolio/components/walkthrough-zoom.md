# Walkthrough Zoom

Back to [SKILL.md](../SKILL.md).

## What the visitor sees and does

The section opens outside a house, facing a window. Scrolling (or pressing the first control) flies the camera *through* the window into the first room — no cut, one continuous move. Inside, the room is a section of content: the kitchen is the process, the studio is the work, the library is the story. Each room carries a button or doorway; activating it walks the camera through the doorway into the next room. The visitor doesn't navigate a menu — they walk through a place.

## Interaction mechanics

- A camera on a path: fixed waypoints (outside → window → room 1 → doorway → room 2 …) with smooth eased moves between them, driven by scroll progress or explicit next/back controls.
- Each room is a "stop" where the camera rests and the room's content is legible and interactive. Movement is only between stops.
- Looking around within a room can follow the pointer slightly (a few degrees of parallax lean), reinforcing that the visitor is *inside* a space.

## Implementation approach

- Two honest routes:
  - **3D route:** a lightweight WebGL scene (simple room geometry, textured planes for content panels), camera animated between waypoint positions/orientations with an easing curve. Content panels are textures or HTML overlays synced to stops.
  - **Layered 2.5D route:** nested scaled layers — each "room" is a full-screen layer; entering a room scales the current layer up past the camera (through a window/doorway-shaped mask) while the next layer scales up from inside it. Pure DOM/CSS transforms can do a convincing version with far less machinery.
- Drive progress from a pinned scroll section (scroll = walk) *and* provide explicit buttons — scroll-jacking alone strands visitors.
- Preload the next room's assets while the visitor sits in the current one.

## Performance and mobile cautions

- This is the heaviest component in the set. The 2.5D route is strongly preferred on the open web; reserve true 3D for pages where the audience and hardware justify it.
- Cap texture sizes, keep room geometry trivial, and never block first paint on the scene — the exterior view must appear fast.
- Fallback is mandatory, not optional: reduced-motion and low-power visitors get the rooms as a normal vertical page, room by room, same content, same order. If the content can't survive that flattening, the design is wrong.

## When to use it

Spatial work: architecture, interiors, real estate, studio tours, and any portfolio where the work *is* places. Also effective as a one-time brand experience (a launch, a flagship case study). Wrong as a general navigation pattern — visitors returning for one fact should never have to walk through the house to get it.
