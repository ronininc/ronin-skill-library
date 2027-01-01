---
name: browser-3d-physics-systems
description: Interactive browser 3D physics systems — a Three.js + WebGPU city with three coupled custom systems (third-person flight controller, Rapier rigid-body destruction, water wake/skim interaction), code written by frontier coding models, geometry authored in Blender. Use when Robbie wants a playable/interactive 3D web experience — flyable city, destructible set, water interaction — rather than a rendered scene or a static diorama.
---

# Browser 3D Physics Systems — Flight, Destruction, Water

Distilled 2027-01-01 from @jordan.gizmos (Jordan Builds
Gizmos, "Founder of Gizmo Labs") reel DhgiWYnIo13
(permalink verified: returned url is exactly
`https://www.instagram.com/reel/DhgiWYnIo13/`; posted
2026-12-28 14:16:45; 58.1 s; 105,769 plays / 2,542 likes /
92 comments at fetch). Access: post record + stored
media-understanding (narrative + on-screen text) read in
full. Stored transcript is null — no spoken content was
returned, and none is claimed here. The local yt-dlp
wrapper is broken on this VM (`ModuleNotFoundError:
yt_dlp`), so no video file was downloaded and no frames
were inspected directly; everything visual below rests on
the stored narrative, stated as such.

## What the reel actually shows (stored narrative)

A laptop screen recording of a real-time 3D simulation of
a New York-like city (street labels on screen: West
Broadway, SoHo, Lower Manhattan, Hudson River, Spring
St). A purple-hoodie avatar flies third-person: rises over
rooftops, dives between buildings, speeds down avenues
past yellow taxis, skims the river leaving a wake, loops
back over the city. On-screen text: "AI x Blender x
Three.js", "gizmo.labs", and later "GPT-6.3 Astra +
Opus 5.6". Caption: "Flight, destruction and water
physics… All three systems were custom-built with code
written by GPT and Claude Opus. Built with Three.js,
WebGPU, Rapier and Blender. Still in development, no
public link yet…"

## Claim grades

- **Flight system demonstrated — verified (as a demo).**
  The stored narrative shows sustained third-person flight
  through detailed urban geometry in a browser-presented
  simulation. That is the reel's core, and it is on screen.
- **Water interaction demonstrated — verified (as a
  demo).** The avatar skims across the water creating a
  wake. Wake/skim only; no buoyancy, swimming or fluid
  simulation is shown, and none should be inferred.
- **Destruction — unverified / not shown.** It is named
  first in the caption's list of three systems, but the
  stored narrative describes no destruction event at all:
  no breaking, collapsing or debris. Caption claim only
  until a clip or build shows it. This is the reel's
  internal inconsistency: 2 of its 3 headline systems are
  visible, the third is asserted.
- **"All three systems custom-built, code written by GPT
  and Claude Opus" — unverified creator claim.** No repo,
  no public link ("still in development"), no code shown.
  Plausible in kind — frontier coding models writing
  Three.js/Rapier code is a known working pattern (see
  small-model-3d-scene-gen, scene-as-code-vfx) — but the
  authorship and the "custom-built" scope for THIS project
  rest entirely on the caption.
- **Stack named (Three.js, WebGPU, Rapier, Blender) —
  partly true.** Three.js and Blender are corroborated on
  screen ("AI x Blender x Three.js"). WebGPU as the
  renderer and Rapier as the physics engine are caption
  only — but both are real, standard, mutually compatible
  parts: Rapier is a Rust physics engine shipped as WASM
  with first-class Three.js rigid-body/collider demos, and
  Three.js ships a WebGPU renderer; a flight + rigid-body
  + water-wake build on that stack is technically coherent
  with no exotic claims.
- **On-screen "GPT-6.3 Astra + Opus 5.6" — model names
  verified, use unverified.** Contrary to the stored
  media-understanding, which calls them fictional: web
  check 2027-01-01 finds both are real current flagships —
  GPT-6.3 Astra released 2026-12-11 and Claude Opus 5.6
  released 2026-12-21 (multiple independent comparisons,
  Artificial Analysis index scores, vendor pricing pages).
  So the names are not invented; whether those exact
  versions wrote this project's code is still the
  creator's unverified claim (the caption itself only says
  "GPT and Claude Opus").
- **Ad / funnel flag: soft self-promotion, no hard
  funnel.** No comment keyword, no link, no product for
  sale; the author's bio offers "3D and AI solutions,
  built for you" (Gizmo Labs services). Treat the reel as
  a portfolio piece for a services business — numbers and
  authorship claims are vendor claims accordingly.

## Stack-first check (Ronin record, checked before grading)

- **small-model-3d-scene-gen** — text → self-contained
  Three.js scene from a small local coder. Static/diorama
  scenes, orbit interactivity only. No physics loop.
- **scene-as-code-vfx** — agent writes scene code, local
  GPU renders frames, iterate on the frame. Deterministic
  rendering, not a playable simulation.
- **agent-blender-scene-builder / blender-anything /
  hearthwick-detailed-greybox** — building the city itself:
  geometry, greybox, texturing. Asset side, already filed.
- **humanoid-3d-character** — Three.js browser character
  editor. Character side, already filed.
- **Gap this drop fills:** none of the above covers an
  interactive physics loop — a controllable avatar, a
  fixed-step physics world, breakable bodies, water
  interaction — running live in the browser. That loop,
  as three separately callable systems, is the absorb.

## The distilled system (clean-room, from demonstrated behavior + the named public stack)

Three independent systems over one scene, each buildable
and testable alone before they are coupled:

1. **Flight controller (kinematic, not simulated).**
   Third-person avatar on a kinematic body: velocity from
   input heading + pitch, banking on turn, speed tiers
   (cruise / dive gain), camera trailing with look-ahead.
   Flight feel comes from the camera and the bank, not
   from aerodynamic simulation. City collision is simple
   collider push-out, not full rigid-body response — the
   avatar must never snag.
2. **Destruction (Rapier rigid bodies, pre-fractured).**
   Destructible props/structures are pre-fractured into
   chunks held as one compound or jointed body; an impulse
   threshold (impact speed × mass) releases chunks as
   independent dynamic bodies with a debris lifetime and a
   body-count cap. Rapier steps on a fixed timestep,
   rendering interpolates. The cap is the discipline: an
   uncapped destruction scene eats the frame budget.
3. **Water (surface interaction, not fluid sim).** A
   water plane with a shader surface; interaction is a
   height/wake query — an avatar or body skimming within a
   band above the surface spawns a wake trail (expanding,
   fading ripple sprites / a ribbon mesh) and gets drag +
   lift toward skim height. What the reel shows is exactly
   this tier: a wake, not waves solving against geometry.
4. **City asset lane stays Blender.** Buildings, streets
   and props are authored/blocked in Blender and exported
   (glTF) into the Three.js scene — the same asset lane
   Ronin already runs (agent-blender-scene-builder,
   hearthwick greybox for the blockout pass). Street-name
   signage is texture work, not geometry.
5. **Renderer: Three.js WebGPURenderer**, falling back to
   WebGL where WebGPU is absent; physics (Rapier WASM)
   runs on CPU and writes transforms only, so the physics
   layer is renderer-agnostic.

## Sovereign local recipe

- Whole runtime is local/browser: Three.js + Rapier WASM +
  glTF assets, no server, no per-play cost, no egress at
  runtime. Serve from a local file/server or the Launcher;
  personal data never enters the loop.
- Code authorship split stays explicit (scene-as-code law):
  a cloud coding model writing the code sends the brief to
  the cloud; a local coder (Kingmaker pin) keeps the whole
  loop home. Either way the shipped artifact is plain
  JS/WASM that can be read and audited before it runs.
- First real proof: one flyable Phoenix/Studio block —
  Blender greybox block, flight controller + water plane
  only, flown end to end in the browser with frame rate
  recorded. Destruction joins only after its own
  impulse-threshold demo passes alone.

## Refused

- The project itself: no repo, no link, nothing to vendor
  or fork — method only, and the author's services funnel
  is not a Ronin route.
- Claiming the destruction system from this reel: it is
  absorbed as a recipe from the public Rapier pattern,
  graded unverified as his, never cited as demonstrated.

## Proof checklist

- [ ] Flight controller flown end to end on a local block;
      frame rate + hardware recorded from the actual run
- [ ] Water skim produces a wake and skim-height lift;
      no interaction claimed beyond the band
- [ ] Destruction demo alone: impulse threshold releases
      chunks, body cap holds frame budget
- [ ] WebGPU run and WebGL fallback both verified
- [ ] Generated/written code audited before first run
      (no surprise external calls; vendored libraries)
- [ ] Nothing published without Robbie's yes

## Honest limits

- No code, repo or playable build was available — every
  implementation detail above is the clean-room recipe,
  not a report of his code.
- Visual evidence is the stored media-understanding
  narrative, not frame inspection (yt-dlp broken on this
  VM; no transcript exists to quote).
- WebGPU support and Rapier WASM performance vary by
  browser/machine; no frame-rate number is claimed until
  Ronin's own proof run measures one.
