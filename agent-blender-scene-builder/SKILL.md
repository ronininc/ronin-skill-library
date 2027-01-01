---
name: agent-blender-scene-builder
description: Build a full 3D scene in Blender by agent iteration — the model drives Blender piece by piece (primitives extruded/stacked layer by layer into a finished structure) instead of one-shot generation. Distilled from @simplifyinai reel Dgfb0S7xbTq (2026-12-14). Use when Robbie wants a 3D structure/scene built programmatically in Blender, a Seattle-style city massing render, or a screen-recordable build-up demo for a reel.
---

# Agent Blender Scene Builder

## Source

Distilled 2026-12-14 from @simplifyinai reel Dgfb0S7xbTq
(shortcode verified in returned permalink
`https://www.instagram.com/reel/Dgfb0S7xbTq/`; posted
2026-12-03, 69 likes / 36 comments at fetch;
media-understanding run under the dismas account).
Caption claim, unverified by us: a model named "Claude
Fable 5.2" builds full 3D scenes in Blender by itself,
piece by piece; the setup itself is gated behind a
comment-keyword DM funnel and was not shown. No spoken
transcript — licensed music only. What the frames show:
Blender with multiple viewports, a small stack of
multicolored rectangular prisms extruding upward layer
by layer into a tall slender skyscraper (Burj
Khalifa-like), screen-recorded as the demo.

## Technique

1. **Piece-by-piece construction, not one-shot.** The
   structure grows incrementally — primitive blocks
   stacked/extruded in sequence — so each step is
   inspectable and correctable, and the build itself is
   watchable content.
2. **Primitives as the unit of work.** Rectangular prisms
   with per-piece color: the model only needs placement,
   scale, and extrusion decisions, not mesh sculpting.
   Complexity comes from count and arrangement.
3. **Layered vertical growth.** Floor-by-floor stacking
   with tapering produces a convincing tower from trivial
   parts; the same pattern generalizes to city massing
   (blocks on a grid, varied heights).
4. **Viewport as proof.** Multi-viewport Blender UI on
   screen is the receipt — the audience sees the real
   tool, not a render claim. Screen-record the build,
   not just the result.
5. **Keyword funnel.** Comment one word, get the setup
   by DM. The reel withholds the wiring on purpose;
   treat the model name and autonomy claim as marketing
   until reproduced.

## Recipe (sovereign adaptation)

- Local Blender, headless or GUI, driven by `bpy` Python
  scripts the brain writes and runs in increments:
  plan the structure as a parts list (primitive, size,
  position, rotation, color/material) before touching
  Blender.
- Build in passes: massing first (all prisms placed),
  then taper/detail passes, then materials/lighting,
  then camera. Render a still after each pass and check
  it against the plan before continuing — iteration with
  visual receipts, never blind one-shot.
- Keep every pass script versioned beside the .blend so
  the scene is reproducible from code, not just saved
  state.
- For reel output: screen-record the GUI build (or
  render a frame sequence per pass and assemble) so the
  piece-by-piece growth is the shot.
- No cloud dependency: Blender is local, scripts are
  local, renders are local. Any model driving it runs
  through Kingmaker routing; nothing about the scene
  leaves the device.

## Walls / unverified

- "Claude Fable 5.2" identity and full-autonomy claim
  unverified; setup not disclosed in the reel.
- Shown result is primitive massing, not detailed
  modeling — do not promise sculpted/textured output
  from this pattern alone.
- Blender availability/version on the target machine
  must be checked before promising a build.
